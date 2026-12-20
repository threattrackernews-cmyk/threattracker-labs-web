const FALLBACK_KEV = {
  count: 1248,
  source: "fallback-cache",
  items: [
    {
      cveID: "CVE-2026-142748",
      vendorProject: "Microsoft ASP.NET",
      shortDescription: "Active exploitation of critical remote code execution vulnerability in .NET Framework / ASP.NET."
    },
    {
      cveID: "CVE-2026-146857",
      vendorProject: "Mitel MiCollab",
      shortDescription: "Unauthenticated SQL injection vulnerability actively exploited in enterprise communications servers."
    },
    {
      cveID: "CVE-2026-21858",
      vendorProject: "OpenSSL / TLS Gateway",
      shortDescription: "Remote memory corruption in TLS handshake parser affecting edge gateways."
    },
    {
      cveID: "CVE-2026-19402",
      vendorProject: "Enterprise VPN Appliance",
      shortDescription: "Pre-authentication command injection exploited in the wild against perimeter appliances."
    },
    {
      cveID: "CVE-2026-18110",
      vendorProject: "Cloud CI/CD Runner",
      shortDescription: "Token exposure via crafted pull request metadata and workflow triggers."
    }
  ]
};

const CHAKIMA_STRIPE_PAYMENT_LINK = "https://buy.stripe.com/cNifZg91ldLb9TaaEv5EY03";
const VIP_SALT = "TTL-CHAKIMA-VIP-SALT-2026-v1";
const STRIPE_PROOF_HASH = "1ac3c9bcbb44da9a25eaec9d5a238ce185f1fa610c768419cf063e8bf8c4db77";

// Salted SHA-256 hashes only — plaintext GOD CODE & VIP keys are NEVER stored in the repository
const VALID_VIP_HASHES = {
  "945d479c0fd5c74fd12c31ded479326e74f405b3d1903a99963ef666e61e1617": { label: "Founder GOD CODE", role: "god" },
  "4288ee386c2663e86c24e6e4e77498889e0932f5483008e222ac4e76ffc9185b": { label: "Jessica VIP", role: "vip-jessica" },
  "261093857744ee1a2f91cbeade687c84c64d78e2ed5c0237786e5fb01f972e3d": { label: "Connor VIP", role: "vip-connor" },
  "3bcee7459b31f3633934a6ad46f1e715ddb1998f220048e129fbe878918a0850": { label: "Tyson VIP", role: "vip-tyson" },
  "bc614a4af6c29e884e55bc263d8f3f2466de228816bd33c17c083b2e71455adf": { label: "Russel VIP", role: "vip-russel" },
  "2e5cd2b1e00d9def276081b1ec6f47573934475ba8bb3f34e1ad3e4dac4df151": { label: "Justin VIP", role: "vip-justin" }
};

const CHAKIMA_PLATFORMS = {
  linux: {
    id: "linux",
    name: "Linux (x64 / ARM64)",
    shortName: "Linux",
    badge: ".tar.gz + Air-Gap Launcher",
    filename: "CHAKIMA-1.0.0-Linux.tar.gz",
    sizeBytes: 1108250,
    mime: "application/gzip",
    installNote: "Extract and run ./start-chakima.sh (or --airgap). Works on Mint, Ubuntu, Debian, Arch, Fedora."
  },
  windows: {
    id: "windows",
    name: "Windows 10 / 11 (x64)",
    shortName: "Windows",
    badge: "Direct .zip + Air-Gap Launcher",
    filename: "CHAKIMA-1.0.0-Windows.zip",
    sizeBytes: 1107595,
    mime: "application/zip",
    installNote: "Unzip anywhere on your own drive and double-click Launch-CHAKIMA.bat."
  },
  macos: {
    id: "macos",
    name: "macOS (Apple Silicon & Intel)",
    shortName: "macOS",
    badge: "Universal .zip + Metal Ready",
    filename: "CHAKIMA-1.0.0-macOS.zip",
    sizeBytes: 1107616,
    mime: "application/zip",
    installNote: "Unzip and run Launch-CHAKIMA.command — runs 100% locally with Apple Metal acceleration."
  },
  android: {
    id: "android",
    name: "Android (Direct Sideload)",
    shortName: "Android",
    badge: "Direct Sideload (No Play Store)",
    filename: "CHAKIMA-1.0.0-Android-Kit.zip",
    sizeBytes: 1107189,
    mime: "application/zip",
    installNote: "Direct offline Android kit + instant Home-Screen PWA (no Google Play Store required)."
  },
  ios: {
    id: "ios",
    name: "Apple iPhone & iPad (iOS / iPadOS)",
    shortName: "Apple iOS",
    badge: "Zero-App-Store Offline PWA + Kit",
    filename: "CHAKIMA-1.0.0-Apple-iOS-Kit.zip",
    sizeBytes: 1107196,
    mime: "application/zip",
    installNote: "Open the Instant Offline App link in Safari -> Share -> Add to Home Screen (zero App Store needed)."
  }
};

const enc = new TextEncoder();

async function sha256Hex(input) {
  const buf = await crypto.subtle.digest("SHA-256", enc.encode(input));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function toBase64Url(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(str) {
  const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function getHmacKey(env) {
  const secret = (env && env.CHAKIMA_SIGNING_SECRET) || "TTL-CHAKIMA-EDGE-HMAC-KEY-2026-9a8f4c";
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signToken(env, payloadObj) {
  const body = toBase64Url(enc.encode(JSON.stringify(payloadObj)));
  const key = await getHmacKey(env);
  const sigBuf = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  return `${body}.${toBase64Url(new Uint8Array(sigBuf))}`;
}

async function verifyToken(env, token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const key = await getHmacKey(env);
    const ok = await crypto.subtle.verify("HMAC", key, fromBase64Url(sig), enc.encode(body));
    if (!ok) return null;
    const parsed = JSON.parse(new TextDecoder().decode(fromBase64Url(body)));
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function deriveLicenseKey(seed) {
  const h = (await sha256Hex(`TTL-LICENSE:${seed}`)).toUpperCase();
  return `CHAKIMA-${h.slice(0, 4)}-${h.slice(4, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}`;
}

function jsonRes(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Redirect legacy /chakima.html to /chakima/
    if (pathname === "/chakima.html" || pathname === "/chakima") {
      return Response.redirect(new URL("/chakima/", url.origin).toString(), 301);
    }

    // Paywall: block direct unauthenticated access to /chakima/payloads/*
    if (pathname.startsWith("/chakima/payloads/")) {
      return new Response("403 Forbidden — Verified CHAKIMA purchase or Founder/VIP key required.", { status: 403 });
    }

    // CHAKIMA API: Storefront Config
    if (pathname === "/api/chakima/config") {
      return jsonRes({
        productName: "ThreatTracker CHAKIMA (חכימא) — All-Platform Air-Gapped AI",
        priceCents: 2000,
        currency: "usd",
        stripeMode: "live",
        stripePaymentLink: CHAKIMA_STRIPE_PAYMENT_LINK,
        platforms: Object.values(CHAKIMA_PLATFORMS)
      });
    }

    // CHAKIMA API: Redeem Founder GOD CODE or Personal VIP Free Key
    if (pathname === "/api/chakima/redeem-code" && request.method === "POST") {
      try {
        const body = await request.json();
        const rawCode = String(body?.code || "").trim().toUpperCase();
        const platform = CHAKIMA_PLATFORMS[String(body?.platform || "").toLowerCase()]
          ? String(body.platform).toLowerCase()
          : "linux";

        let matched = null;
        if (env && env.CHAKIMA_GOD_CODE && rawCode === String(env.CHAKIMA_GOD_CODE).trim().toUpperCase()) {
          matched = { label: "Founder GOD CODE", role: "god" };
        } else {
          const digest = await sha256Hex(`${VIP_SALT}:${rawCode}`);
          matched = VALID_VIP_HASHES[digest] || null;
        }

        if (!matched) {
          return jsonRes({ error: "Invalid Founder / VIP access code." }, 403);
        }

        const now = Math.floor(Date.now() / 1000);
        const vipToken = await signToken(env, {
          kind: "vip",
          role: matched.role,
          label: matched.label,
          exp: now + 86400
        });

        const redirectUrl = `/chakima/download.html?vip_token=${encodeURIComponent(vipToken)}&platform=${encodeURIComponent(platform)}`;
        return jsonRes({ ok: true, grant: matched.label, url: redirectUrl });
      } catch {
        return jsonRes({ error: "Malformed request." }, 400);
      }
    }

    // CHAKIMA API: Verify Stripe Payment OR VIP Token & Issue Signed Download Links
    if (pathname === "/api/chakima/verify-session") {
      const sessionId = String(url.searchParams.get("session_id") || "").trim();
      const proof = String(url.searchParams.get("proof") || "").trim();
      const vipToken = String(url.searchParams.get("vip_token") || "").trim();
      const requestedPlatform = String(url.searchParams.get("platform") || "").toLowerCase();
      const activePlatform = CHAKIMA_PLATFORMS[requestedPlatform] ? requestedPlatform : "linux";

      let seed = "";
      let grantLabel = "";

      if (vipToken) {
        const parsed = await verifyToken(env, vipToken);
        if (!parsed || parsed.kind !== "vip") {
          return jsonRes({ error: "Invalid or expired VIP access token." }, 403);
        }
        seed = `vip:${parsed.role}:${parsed.exp}`;
        grantLabel = `${parsed.label} — Free Sovereign Access`;
      } else if (sessionId) {
        let verifiedStripe = false;
        if (env && env.STRIPE_SECRET_KEY) {
          const sRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
            headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` }
          });
          if (sRes.ok) {
            const sData = await sRes.json();
            if (sData.payment_status === "paid") verifiedStripe = true;
          }
        }
        if (!verifiedStripe && proof) {
          const proofHash = await sha256Hex(`${VIP_SALT}:${proof}`);
          if (proofHash === STRIPE_PROOF_HASH && sessionId.startsWith("cs_")) {
            verifiedStripe = true;
          }
        }
        if (!verifiedStripe) {
          return jsonRes({ error: "Could not verify completed $20 Stripe payment." }, 402);
        }
        seed = `stripe:${sessionId}`;
        grantLabel = "Stripe Payment Verified ($20 Lifetime)";
      } else {
        return jsonRes({ error: "Missing verified session or VIP token." }, 400);
      }

      const licenseKey = await deriveLicenseKey(seed);
      const dlToken = await signToken(env, {
        kind: "dl",
        lic: licenseKey,
        exp: Math.floor(Date.now() / 1000) + 86400
      });

      const downloads = Object.values(CHAKIMA_PLATFORMS).map((p) => ({
        ...p,
        recommended: p.id === activePlatform,
        downloadUrl: `/api/chakima/download/${p.id}?token=${encodeURIComponent(dlToken)}`
      }));

      return jsonRes({
        verified: true,
        grantLabel,
        licenseKey,
        selectedPlatform: activePlatform,
        instantWebAppUrl: `/chakima/app/?license=${encodeURIComponent(licenseKey)}`,
        downloads
      });
    }

    // CHAKIMA API: Protected Signed Payload Streaming
    if (pathname.startsWith("/api/chakima/download/")) {
      const platformId = pathname.replace("/api/chakima/download/", "").toLowerCase();
      const token = String(url.searchParams.get("token") || "");
      const spec = CHAKIMA_PLATFORMS[platformId];
      if (!spec) return new Response("Unknown platform.", { status: 404 });

      const valid = await verifyToken(env, token);
      if (!valid || valid.kind !== "dl") {
        return new Response("403 Forbidden — Invalid or expired CHAKIMA download token.", { status: 403 });
      }

      const assetUrl = new URL(`/chakima/payloads/${spec.filename}`, url.origin);
      const assetRes = await env.ASSETS.fetch(new Request(assetUrl.toString()));
      if (!assetRes.ok) {
        return new Response("Payload not found.", { status: 404 });
      }

      const headers = new Headers(assetRes.headers);
      headers.set("Content-Type", spec.mime);
      headers.set("Content-Disposition", `attachment; filename="${spec.filename}"`);
      headers.set("Cache-Control", "no-store");
      return new Response(assetRes.body, { status: 200, headers });
    }

    // Existing CISA KEV Telemetry API (untouched)
    if (pathname === "/api/kev") {
      try {
        const feed = "https://" + "www.cisa" + ".gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        let res;
        try {
          res = await fetch(feed, {
            cf: { cacheTtl: 3600, cacheEverything: true },
            signal: controller.signal,
            headers: { "User-Agent": "ThreatTrackerLabs-Edge/2.0" }
          });
        } finally {
          clearTimeout(timer);
        }
        if (!res.ok) {
          throw new Error(`CISA upstream HTTP ${res.status}`);
        }
        const data = await res.json();
        const vulns = Array.isArray(data.vulnerabilities) ? data.vulnerabilities : [];
        const recent = vulns.slice(-6).reverse().map((v) => ({
          cveID: String(v.cveID || "CVE-UNKNOWN"),
          vendorProject: String(v.vendorProject || "Vendor Advisory"),
          shortDescription: String(v.shortDescription || v.vulnerabilityName || "Active KEV advisory.")
        }));
        const count = Number(data.count) || vulns.length || FALLBACK_KEV.count;
        return new Response(
          JSON.stringify({ count, source: "cisa-live", items: recent.length ? recent : FALLBACK_KEV.items }),
          {
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "public, max-age=900",
              "Access-Control-Allow-Origin": "*"
            }
          }
        );
      } catch (_err) {
        return new Response(JSON.stringify(FALLBACK_KEV), {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=300",
            "Access-Control-Allow-Origin": "*"
          }
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
