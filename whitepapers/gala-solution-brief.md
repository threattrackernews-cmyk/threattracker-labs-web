# ThreatTracker GALA גְּלָא v2.1 / v3.0 — Executive Solution Brief

**Air-Gapped 7-Layer OSI Defensive Platform, Offline Cloud Identity Auditor & Sovereign AI Appliance**  
**ThreatTracker Labs** | United States | Storefront: https://threat-tracker.org | R&D: https://threattrackerlabs.com

---

## What Is ThreatTracker GALA גְּלָא?
Most security tools go blind the moment you unplug the internet — or force you to upload sensitive breach artifacts and identity tokens to third-party clouds. **ThreatTracker GALA גְּלָא** is a **100% air-gapped-by-default defensive platform** (`GALA_AIRGAPPED=1`) combining a compiled **Go static agent (`gala-agent`)**, three proprietary detection engines, and **v3.0 offline Cloud Identity & ARTEX autonomous-scanner defenses** — with **zero bytes of cloud egress**.

---

## Verified Capabilities (v2.1 GA + v3.0 Upgrades)

- **True Zero-Cloud Sovereignty (`GALA_AIRGAPPED=1`):** Built for SCIFs, defense contractors, Am Law firms, healthcare, OT/industrial networks, and offline forensic labs. Zero phone-home telemetry; frozen v2.0 release (`1.65 MB`) preserved on `threat-tracker.org`.
- **v3.0 Offline Cloud Identity & OAuth Auditor (`gala_cloud_identity.py`):** AST-verified zero network imports. Drag-and-drop Entra ID / M365 (JSON/CSV), Okta, and AWS CloudTrail exports into the air-gapped UI to detect high-privilege OAuth consent abuse (`Mail.Read`, `Files.ReadWrite.All`, `Directory.ReadWrite.All`, `Application.ReadWrite.All`), impossible travel, post-spray token pivots, and rogue Conditional Access / MFA tampering.
- **v3.0 ARTEX & Autonomous Scanner Hunt (`gala_artex_hunt.py` + `gala_drift_guard.py`):** Detects `*-probe-[0-9]{5}` artifacts, ephemeral `.jsp`/`.jspx`/`.php` webshells, MySQL `SET GLOBAL general_log_file` log-poisoning, and `www-data`/`tomcat`/`node`/`java` `curl`/`nc`/`netcat` spawns correlated with `memfd` / high-entropy `/proc` RWX (`CCE-BGT`).
- **Three Proprietary Engines + Static Go Agent (`bin/gala-agent` v0.4.0-go):**
  - **CCE-BGT:** Fileless RAM-only implant radar (`RWX` entropy + socket correlation).
  - **Beacon-Sieve:** Uniform-grid FFT spectral C2 beacon detection on live Suricata `eve.json`.
  - **Drift-Guard:** SHA-256 binary integrity baselines, AST secret-leak audits, and ARTEX artifact checks.
- **Graduated 4-Stage Containment & 3-Tier Sovereign AI:** `audit` → `surgical block` → `human-gated` (`SIGSTOP` + critical-PID denylist) → `Faraday` `nftables` isolation, paired with local Ollama (`127.0.0.1:11434`), offline templates, or opt-in private BYOK enclaves.
- **Proof-Tested:** `test_gala_v3_cloud_and_artex.py` **10/10 PASSED** (`0` false positives on benign Entra/M365 JSON/CSV, SQL, web, and process logs).

---

## Software Licensing Tiers

| Plan | Price | Seats | Key Capabilities |
| :--- | :---: | :---: | :--- |
| **Solo Responder** | `$249/mo` | 1 | Local DFIR & AppSec engines, static Go `gala-agent`, local offline Ollama AI triage |
| **IR Team** | `$799/mo` | 5 | Unlocks **CCE-BGT**, **Beacon-Sieve**, **Drift-Guard**, enclave provisioning & BYOK AI routing |
| **MSSP Fleet** | `$1,499/mo` | 15 | Multi-client white-label reporting, custom YARA packs, signed enclave sync (`gala_sync.py`) |
| **Enterprise Enclave** | `$3,500+/mo` | Unlimited | Full Faraday egress-allowlist architecture, dedicated BYOK sovereign AI, custom rules & SLA |

## Fixed-Scope White-Glove Deployment & Onboarding

| Deployment Package | Flat Fee | Scope & Deliverables |
| :--- | :---: | :--- |
| **SMB / Single-Site Launch** | `$3,500` | Pre-flight OS hardening, audit-mode install, SHA-256 & OSI baseline, local Ollama check, 30-day runbook handoff |
| **Multi-Node / Enclave Launch** | `$9,500` | Up to 15 nodes, live Suricata + Beacon-Sieve wiring, Faraday dry-run & egress-allowlist design, BYOK AI & compliance audit |

---

## Get Started Today
- **Instant Self-Serve Licensing:** **https://threat-tracker.org**
- **Enterprise Enclave & Deployment Scoping:** `support@threattrackerlabs.com` | **https://threattrackerlabs.com**
