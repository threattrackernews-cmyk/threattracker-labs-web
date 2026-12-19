# ThreatTracker BAZA (בְּזַע) — Technical Whitepaper & Plain-English Buyer Guide

**Version:** 0.1.0  
**Vendor:** ThreatTracker Labs LLC — Oberlin, Kansas, USA  
**Website:** https://threattrackerlabs.com  
**Product Category:** Authorized Offensive Security & Red-Team Validation Suite (B2B Only)  
**Core Ethos:** *Trust AND Verify — Zero Secret Backdoors, Defense-First Supremacy*

---

## 1. Plain-English Overview (Simple Enough for Anyone to Understand)

Imagine you own a bank vault, a hospital network, or a small business website. You want to hire a **trusted locksmith** to test your doors and windows *before* a real burglar tries to break in.

That legal safety check is called **penetration testing** (or **authorized security validation**).

The problem with ordinary hacking tools on the internet today is simple:
- Anyone can download them — good guys *and* bad guys alike.
- They have **no built-in fence**: one typo in an IP address and a tester can accidentally scan the wrong company, a hospital, or a government server.
- They have **no tamper-proof receipt**: if something goes wrong, nobody can mathematically prove *what* ran, *when* it ran, or *who* ran it.
- Many commercial suites phone home to cloud servers — which breaks air-gapped and high-security environments.

**ThreatTracker BAZA (`בְּזַע` — Aramaic for *"to pierce, cleave, or bore through"*)** fixes every single one of those problems from the concrete slab up.

Think of BAZA as a **locked, fenced, black-box-recorded security testing kit**:
1. **The Unpickable Padlock (`.baza-lic`):** Only vetted, legal companies get a signed offline key minted by ThreatTracker Labs. No internet connection required, and changing even 1 letter breaks the lock.
2. **The Property-Line Fence (`.baza-scope`):** Before any tool can touch a target, BAZA checks a signed digital permission slip listing the *exact* approved IPs, websites, do-not-touch exclusions, and job dates. Aim outside the fence and **BAZA refuses to run**.
3. **The Serial Number & Airplane Black Box (`.baza-audit.jsonl`):** Every action (and every blocked attempt!) is wax-sealed into a tamper-proof logbook, and every report carries both a visible and hidden buyer watermark.
4. **Trust AND Verify — Zero Secret Backdoors:** ThreatTracker Labs NEVER hides secret backdoors in customer software. Instead, under our **Defense-First Supremacy** rule, every testing module in BAZA ships with a paired **ThreatTracker GALA** defensive detection signature *first*, so defenders always hold the architectural upper hand.

---

## 2. Why Organizations Need ThreatTracker BAZA

| Real-World Pain Point | How Generic Tools Fail | How ThreatTracker BAZA Solves It |
| :--- | :--- | :--- |
| **Accidental Out-of-Scope Scanning** | A single fat-fingered IP hits a live production firewall or an unrelated neighbor company. | Cryptographically signed `.baza-scope` fence hard-blocks out-of-scope targets, enforces **Exclusion-Always-Beats-Inclusion**, and re-checks DNS-resolved IPs to stop redirects. |
| **Compliance & Legal Proof (SOC 2, HIPAA, PCI-DSS, Cyber Insurance)** | Plain text terminal logs can be edited or forged after the fact. | Hash-chained SHA-256 **Black-Box Audit Logbook** (`.baza-audit.jsonl`) proves mathematically that not one single line was altered, deleted, or reordered. |
| **Leaked Reports & Tool Piracy** | Anonymous PDFs leak online with zero accountability. | Every report embeds a visible provenance header **plus** a hidden forensic buyer watermark that survives header stripping. |
| **Air-Gapped & Laptop/VM Realities** | Cloud-tethered tools fail offline; brittle DRM breaks on pentester laptops and Kali VMs. | 100% offline asymmetric **Ed25519** verification; zero phone-home tracking; installs in 60 seconds on Ubuntu, Debian, or Kali laptops and VMs. |
| **Vendor Supply-Chain Risk** | Open public download mirrors let anyone grab tools without vetting. | B2B KYB/OFAC screening, non-Stripe ACH/wire billing, leak-audited shipping crates, and **Mutual TLS (mTLS)** client badges for private updates. |

---

## 3. Real-World Use-Case Scenarios

### Scenario A: The Regional Bank Preparing for Its Annual Audit
**Who:** A Midwest community bank hiring a vetted security consulting firm for a 14-day external posture check.  
**The Fear:** The bank's Board of Directors worries that an automated scan might touch their live wire-transfer payment subdomain (`payments.staging.bank.com`) or production gateway (`198.51.100.1`), or that testing might run past the approved weekend window.  
**How BAZA Solves It:**
1. The bank signs a standard **Letter of Authorization (LOA)** listing approved ranges (`198.51.100.0/24`, `*.staging.bank.com`), explicit exclusions (`198.51.100.1/32`, `payments.staging.bank.com`), and exact UTC start/end dates.
2. ThreatTracker Labs mints a signed `.baza-scope` file tied cryptographically to the consulting firm's active `.baza-lic` license.
3. The consultants run `tls_audit`, `http_surface_audit`, and `tcp_service_audit`. BAZA catches an expiring TLS certificate, missing `Content-Security-Policy` headers, and an exposed admin banner — while **physically blocking** any packet aimed at `198.51.100.1` or `payments.staging.bank.com`.
4. On Day 15, the scope automatically expires. The bank receives watermarked Markdown/JSON reports AND a verified `.baza-audit.jsonl` Black-Box logbook proving every single action stayed inside the law.

### Scenario B: An Internal DevSecOps Team Validating Cloud Hardening Before Launch
**Who:** A SaaS engineering team launching a new customer portal.  
**The Fear:** Misconfigured reverse proxies (missing HSTS/CSP, `Access-Control-Allow-Origin: *` with credentials, insecure session cookies, or forgotten open Redis/MongoDB ports) routinely cause major breaches on launch day.  
**How BAZA Solves It:**
- The team runs `baza run http_surface_audit`, `baza run tls_audit`, and `baza run tcp_service_audit` strictly against their signed staging scope.
- Even if a misconfigured DNS record tries to bounce a probe toward cloud instance metadata (`169.254.169.254`) or `localhost`, BAZA's **post-DNS Gatekeeper check** blocks the connection before a single socket opens.
- Every finding includes plain-English evidence and exact remediation steps developers can fix in minutes.

### Scenario C: Purple-Team Validation Alongside ThreatTracker GALA
**Who:** An enterprise SOC running **ThreatTracker GALA** (defensive) alongside **ThreatTracker BAZA** (authorized validation).  
**The Goal:** Prove the SOC's sensors and alert pipelines actually detect perimeter probing without causing panic or false incident-response escalations.  
**How BAZA Solves It:**
- Under ThreatTracker Labs' **Rule #9 (Defense-First Supremacy)**, BAZA embeds transparent, non-evasive telemetry markers (`User-Agent: ThreatTracker-BAZA/0.1 ... Trace=TTB-...` and `X-ThreatTracker-BAZA-Trace`) and registers paired GALA rule IDs (`GALA-BAZA-TLS-001`, `GALA-BAZA-HTTP-002`, `GALA-BAZA-TCP-003`).
- GALA defenders immediately verify that their detection pipeline fired, correlate the exact `Trace` token to the active LOA window, and confirm zero blind spots — with **zero secret backdoors**.

### Scenario D: Protecting the Vendor & Enterprise Ecosystem from Tool Misuse
**Who:** Security directors and cyber-insurers evaluating whether a red-team vendor takes anti-abuse seriously.  
**How BAZA Solves It:**
- Free webmail (`gmail.com`, `proton.me`), disposable addresses, unverified entities, and OFAC/EAR embargoed countries are automatically rejected by BAZA's Front Office vetting engine (`legal_ops/vetting.py`).
- If a buyer's report ever leaks on a public forum — even with the top header manually erased — `baza inspect-watermark` extracts the hidden forensic `watermark_id` and `license_id`, enabling immediate mTLS update-badge revocation and offline license revocation in subsequent builds.

---

## 4. Verified Capabilities & Security Architecture (v0.1.0)

Every capability listed below is implemented in code and verified by **automated proof tests** (zero vaporware):

### Layer 1 — Offline Ed25519 License Padlock (`baza/licensing/`)
- **Asymmetric Cryptography:** Vendor private key stays offline in an owner-only (`chmod 600`), git-ignored `vault/`; customer builds ship ONLY the public verification key (`master_public.pem`).
- **Domain-Separated Canonical Signing:** Prefix `THREATTRACKER-BAZA-LICENSE-V1\n` prevents cross-file signature replay attacks.
- **Time-Bounded Offline Leases:** Enforces `not_before`, `expires_at`, `allowed_modules`, offline revocation lists, and optional hardware binding (laptop/VM portable by default).

### Layer 2 — Signed Property-Line Fence (`baza/scope/`)
- **Domain-Separated Signing:** Prefix `THREATTRACKER-BAZA-SCOPE-V1\n`, bound cryptographically to a specific buyer `license_id`.
- **Exclusion Always Beats Inclusion:** Excluded IPs/CIDRs and subdomains override wider allowed ranges and wildcards.
- **Anti-Bypass Hardening:** Unwraps IPv4-mapped IPv6 (`::ffff:x.x.x.x`), blocks URL `@` userinfo spoofing, blocks cloud IMDS (`169.254.169.254`), blocks broad internet wildcards (`0.0.0.0/0`, `*.com`), blocks restricted TLDs (`.gov`/`.mil`) by default, and re-validates DNS-resolved IPs before opening sockets.

### Layer 3 — Buyer Watermarking & Black-Box Audit (`baza/audit/`)
- **Dual-Layer Watermarking:** Visible provenance header + zero-width Unicode forensic watermark inside text/Markdown reports + structured `_baza_provenance` JSON block.
- **Tamper-Proof Hash Chain:** Append-only, `fsync`-flushed `.baza-audit.jsonl` where every entry links via SHA-256 to `prev_hash`. Editing 1 character, deleting a line, swapping lines, or appending forged entries breaks verification (`baza verify-audit`) at the exact tampered line number.

### Layer 4 — Mandatory Gatekeeper & Authorized Modules (`baza/modules/`)
No module can physically execute without passing **Rule #9 GALA Registry -> Step 2 Padlock -> Step 3 Pre/Post-DNS Scope Fence -> Step 4 Black Box**:
1. **`tls_audit` (`GALA-BAZA-TLS-001`):** Audits TLS protocol version, weak cipher suites, X.509 certificate expiration/expiry-soon windows, and self-signed posture.
2. **`http_surface_audit` (`GALA-BAZA-HTTP-002`):** Audits HSTS, CSP, `X-Content-Type-Options`, clickjacking protection, server/technology version leaks, dangerous CORS (`*` + credentials), and cookie flags (`HttpOnly`, `Secure`, `SameSite`).
3. **`tcp_service_audit` (`GALA-BAZA-TCP-003`):** Rate-limited, bounded (`<=64` ports/run) TCP service exposure and sanitized passive banner inventory flagging high-risk exposed services (FTP, Telnet, SMB, RDP, VNC, Redis, Elasticsearch, MongoDB).

### Layer 5 — Leak-Proof Shipping Crate & mTLS Update Gate (`packaging/`)
- **Self-Auditing Releases:** `build_release.py` packs a clean `.tar.gz` + `.sha256` + `RELEASE_MANIFEST.json`, then opens and audits the archive to prove zero `vault/` keys, zero `.git` history, and zero duplicates ever ship.
- **60-Second Linux Install:** `install.sh` / `uninstall.sh` for Ubuntu, Debian, and Kali laptops/VMs (supports `--offline-wheels` for air-gapped environments).
- **Private mTLS Update Depot:** Offline ECDSA P-256 Root CA mints per-buyer `ClientAuth` certificates bound to each buyer's license expiration date, paired with an `ssl_verify_client on;` Nginx depot template.

### Layer 6 — B2B Front Office Compliance (`legal_ops/`)
- Automated KYB, free/disposable webmail blocking, domain-match verification, OFAC/EAR sanctions screening, local watchlist filtering, draft EULA/AUP & LOA templates, and fail-closed B2B ACH/wire invoicing (**strictly separated from ThreatTracker GALA's self-serve Stripe billing**).

---

## 5. Trust AND Verify — Our Public Commitment

ThreatTracker Labs LLC operates on two non-negotiable engineering vows:
1. **Zero Secret Backdoors:** We will never plant hidden remote access, covert kill-switches, or undocumented "side doors" in any customer build.
2. **Defense-First Supremacy:** Every offensive validation module in **ThreatTracker BAZA** is engineered alongside — and *after* — its corresponding detection signature in **ThreatTracker GALA**, ensuring defenders always hold the architectural advantage transparently and ethically.

---

## 6. Licensing, Deployment & How to Acquire BAZA

- **Availability:** Authorized B2B Organizations Only (Security Consultancies, Enterprise Internal Red/Purple Teams, MSPs/MSSPs, Government/Critical Infrastructure Contractors with verified LOA).
- **Billing Rail:** Traceable B2B ACH, Wire, or Business Check Invoice (never self-serve credit card / Stripe).
- **Supported Platforms:** Ubuntu, Debian, Kali Linux (physical laptops, workstations, and virtual machines; full offline/air-gap operation supported).
- **Request B2B Vetting & Evaluation:** Visit **https://threattrackerlabs.com** or contact **ThreatTracker Labs LLC** (Oberlin, KS) from your verified corporate email domain.
