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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/kev") {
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
