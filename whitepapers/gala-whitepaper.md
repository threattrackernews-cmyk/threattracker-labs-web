# ThreatTracker GALA גְּלָא v2.1 / v3.0 — Technical Whitepaper & Buyer Guide

**Product Category:** Air-Gapped Full-Stack 7-Layer OSI Defensive Platform, Offline Cloud Identity Auditor & Sovereign AI Appliance  
**Release:** v2.1 GA (`linux-amd64` static Go agent + Python/Cython core + Faraday Sentinel) | v3.0 Defensive Upgrades (Offline Cloud Identity Audit + ARTEX Hunt)  
**Vendor:** ThreatTracker Labs — United States  
**Storefront:** https://threat-tracker.org  |  **R&D Studio:** https://threattrackerlabs.com  
**Core Ethos:** *100% Air-Gapped by Default, Zero Cloud Telemetry, Defense-First Architecture*

---

## 1. Plain-English Overview

Imagine a locked bank vault sitting in a basement with **no internet cables** attached — because what lives inside is too sensitive to ever touch a public cloud.

Most modern EDR and antivirus tools go blind inside that vault, or force you to upload suspicious binaries, RAM dumps, and identity logs to a third-party cloud just to ask *"Is this malicious?"* — alerting attackers watching public feeds and risking HIPAA, CMMC, PCI-DSS, attorney-client privilege, or NDA violations.

**ThreatTracker GALA גְּלָא** is a **self-contained defensive platform that lives completely inside your enclave**. The GA v2.1 package ships as a verified **1.37 MB** Linux `amd64` release (`ThreatTracker-GALA-Enterprise-v2.1-linux-amd64.tar.gz`) with a zero-dependency compiled **Go static binary (`bin/gala-agent`)**, requires zero cloud egress (`GALA_AIRGAPPED=1` by default), and covers all **7 layers of the OSI stack** — while our frozen **v2.0** commercial release (`1.65 MB`, SHA-256 verified) remains preserved on `threat-tracker.org`.

1. **Catches invisible memory spies (`CCE-BGT`):** Detects fileless RAM-only implants via `RWX` page Shannon entropy and live executable-to-socket correlation.
2. **Catches hidden hacker heartbeats (`Beacon-Sieve`):** Wired to live Suricata `eve.json` telemetry, using uniform-grid FFT spectral math to expose jittered Command-and-Control (C2) beacons while filtering benign NTP/DNS chatter.
3. **Catches swapped binaries & leaked secrets (`Drift-Guard`):** Enforces SHA-256 binary integrity baselines, AST/redacted-secret code audits, and ARTEX sequential probe/ephemeral webshell artifact detection without ever logging plaintext credentials.
4. **Audits exported cloud identity logs offline (`gala_cloud_identity.py`, v3.0):** Drag-and-drop Entra ID / M365 JSON/CSV, Okta System Logs, and AWS CloudTrail exports directly into the air-gapped GALA UI with zero cloud tokens or outbound network calls.
5. **Hunts autonomous scanners & log-poisoning chains (`gala_artex_hunt.py`, v3.0):** Flags `*-probe-[0-9]{5}` artifacts, ephemeral `.jsp`/`.jspx`/`.php` webshells, MySQL `general_log_file` log-poisoning, and web-service `curl`/`nc`/`netcat` spawns correlated with `memfd` or high-entropy `/proc` RWX allocations.

---

## 2. Why Security Teams & Regulated Enclaves Choose GALA

| Security Challenge | Why Cloud EDRs & Point Tools Fail | How ThreatTracker GALA גְּלָא Solves It |
| :--- | :--- | :--- |
| **Air-Gapped & Regulated Networks (Defense, Legal, Healthcare, OT, Finance)** | Cloud agents break offline or leak regulated artifacts across borders. | Runs **100% offline by default** (`GALA_AIRGAPPED=1`) with static Go sensors, local YARA/ClamAV, Volatility 3 RAM triage, and local Ollama AI. |
| **Cloud Identity & OAuth Token Abuse Without Giving Tokens to Vendors** | SaaS identity monitors demand live Graph/API read tokens and continuous cloud egress. | **Offline Cloud Identity Engine (`gala_cloud_identity.py`)** audits exported Entra ID/M365, Okta, and AWS CloudTrail files 100% locally — AST-verified zero network imports. |
| **AI-Speed Scanners, Webshells & DB Log Poisoning** | Static signature rules miss short random/date-stamped ephemeral webshells and rapid multi-stage chains. | **ARTEX Hunt Engine (`gala_artex_hunt.py` + `gala_drift_guard.py`)** correlates sequential 5-digit probes, ephemeral webroot drops, MySQL `general_log_file` poisoning, and `CCE-BGT` memory anomalies. |
| **Full-Stack Blind Spots (L1–L7)** | Endpoint tools miss network/link anomalies; network tools miss RAM-only implants. | Unified **7-layer OSI sensor suite** in compiled Go (`gala-agent` v0.4.0-go) + live Suricata `eve.json` + kernel `nftables` Faraday Sentinel. |
| **Fear of Automated Containment Breaking Production** | Hair-trigger auto-kills crash databases and mission-critical services. | **4-Stage Graduated Rollout:** `audit` → `surgical block` → `human-gated` (`SIGSTOP` freeze + critical-PID denylist) → `Faraday` isolation. |

---

## 3. Verified Platform Architecture (v2.1 GA + v3.0 Upgrades)

### A. Static Go Hot-Path Agent (`bin/gala-agent` v0.4.0-go)
- Compiled with `CGO_ENABLED=0 GOOS=linux GOARCH=amd64` — zero runtime library dependencies, minimal memory footprint, tamper-verifiable SHA-256.
- Executes hot-path subcommands (`drift`, `osi`, `beacon`, `contain`) invoked directly by `travel_defense_watchdog.py` with automatic Python fallback.

### B. v3.0 Offline Cloud Identity & OAuth Audit Engine (`gala_cloud_identity.py`)
- **Zero-Egress Guarantee:** Pure Python stdlib; static AST import check confirms zero network libraries (`urllib`, `requests`, `socket`, `http`, `ssl`, etc.).
- **Supported Exports:** Microsoft Entra ID / M365 Sign-In & Audit logs (JSON, JSONL/NDJSON, CSV), Okta System Logs (JSON/JSONL), and AWS CloudTrail logs (JSON/JSONL).
- **Verified Detections:**
  - `OAUTH_HIGH_PRIV_CONSENT`: High-privilege Microsoft Graph / IdP grants (`Mail.Read`, `Files.ReadWrite.All`, `Directory.ReadWrite.All`, `Application.ReadWrite.All`, `AdministratorAccess`, `*:*`) outside baseline UTC windows or by non-standard actors.
  - `IMPOSSIBLE_TRAVEL`: Cross-country token replay exceeding plausible travel speed or occurring within `60` minutes.
  - `MACHINE_SPEED_TOKEN_PIVOT`: Successful sign-in or service-principal authentication within `15` minutes of an external password-spray/recon burst, or rapid cross-ASN token replay within `5` minutes.
  - `CA_MFA_TAMPERING`: Disabled/deleted/downgraded Conditional Access policies, deactivated MFA factors, or unauthorized fallback security-info registration.
  - `ROGUE_APP_CREDENTIAL`: Newly minted application client secrets, certificates, or AWS IAM access keys.
- **Air-Gapped UI Integration:** Wired directly into `bin/cyberbox_ui.py` (`POST /api/cloud-identity-audit` + `action == "cloud_identity"`) and `bin/orb.html` drag-and-drop `#cloud-dropzone`.

### C. v3.0 ARTEX & Autonomous Scanner Behavioral Hunt (`gala_drift_guard.py` + `gala_artex_hunt.py`)
- **Sequential Probe & Ephemeral Webshell Detection:** Flags `*-probe-[0-9]{5}` artifacts and short random/date-stamped webshells (`[a-z]{1,2}[0-9]{4}[a-z]?\.(?:jsp|jspx|php)`) created or deleted inside webroots or temp directories.
- **MySQL Log-Poisoning Detection:** Flags `SET GLOBAL general_log_file` statements paired within a rolling line window with `<%`, `Runtime.getRuntime`, `ProcessBuilder`, `eval(`, or `<?php` payloads.
- **Web-Service Child-Spawn + `CCE-BGT` Correlation:** Correlates rapid `curl`/`nc`/`ncat`/`netcat`/`wget` child spawns from `www-data`, `tomcat`, `node`, `java`, `nginx`, or `apache` accounts with `memfd` ephemeral executables or high-entropy `/proc` RWX allocations (`>7.2` bits).

### D. Automated Proof Verification
- **v3.0 Suite (`test_gala_v3_cloud_and_artex.py`):** **10/10 PASSED** (`0.030s`), **0 false positives** across benign Entra/M365 JSON & CSV logs, benign web assets, benign SQL queries, and normal worker processes.
- **Frozen v2.0 Integrity Lock:** `ThreatTracker-GALA-Enterprise-v2.0.tar.gz` verified untouched (SHA-256 `ee8fb24e7f547ed43e274fcff29b600de170da7b62c652d970e23f3744dcead0`).

### E. 7-Layer OSI Coverage, Graduated Containment & Sovereign AI
- **L1–L7 Telemetry:** Interface/promiscuous/ARP checks (L1–L2), live socket-to-PID + Suricata + `nftables` Faraday Sentinel (L3–L4), TLS/SNI `Beacon-Sieve` FFT analysis (L5–L6), and `CCE-BGT` / `Drift-Guard` / ARTEX Hunt / YARA / Volatility 3 (L7).
- **4-Stage Containment:** `audit` (default) → `dry-run` / `surgical block` → `human-gated` (`SIGSTOP` + critical-PID denylist + JSONL audit) → `Faraday` kernel isolation.
- **3-Tier Sovereign AI Router (`gala_llm_router.py`):** Tier 0 offline templates, Tier 1 local Ollama (`127.0.0.1:11434`, default), or opt-in Tier 2 enterprise BYOK enclave when explicitly enabled.
- **Defense-First Supremacy (Rule #9):** Zero secret backdoors; every offensive validation technique in ThreatTracker BAZA בְּזַע ships with a paired GALA detection rule *first*.

---

## 4. Real-World Deployment Scenarios

### Scenario A: Am Law / Regulated Air-Gapped Enclave Offline M365 Audit
A law firm or defense contractor exports Entra ID Sign-In and Audit logs as JSON/CSV from their tenant without granting any third-party API token. An analyst drops the export into GALA's offline UI (`#cloud-dropzone`). Within milliseconds, `gala_cloud_identity.py` flags a rogue `Mail.Read` + `Application.ReadWrite.All` OAuth grant, an admin MFA fallback registration, and an impossible-travel replay — with **0 bytes** leaving the enclave.

### Scenario B: Stopping an Autonomous Web Scanner Before Lateral Pivot
An automated scanner sweeps a public-facing Tomcat/PHP server, leaving `*-probe-00042` artifacts, attempting `SET GLOBAL general_log_file` poisoning, and spawning `curl` from `tomcat`. **Faraday Sentinel** triggers `SURGICAL_BLOCK` at `>300` distinct probes + spray burst inside 10s, while **GALA ARTEX Hunt** correlates the child spawns with `memfd` RWX memory allocations for immediate human-gated `SIGSTOP` freeze.

---

## 5. Licensing & White-Glove Deployment Packages

### Software Licensing (Self-Serve or Invoice)
- **Solo Responder:** `$249/mo` — 1 workstation seat, local DFIR & AppSec engines, compiled Go `gala-agent`, offline AI triage.
- **IR Team (Most Popular):** `$799/mo` — Up to 5 seats, unlocks **CCE-BGT**, **Beacon-Sieve**, **Drift-Guard**, enclave key provisioning, and private BYOK LLM routing.
- **MSSP Fleet:** `$1,499/mo` — Up to 15 seats, multi-client white-label reporting, custom YARA packs, signed enclave sync (`gala_sync.py`).
- **Enterprise Enclave:** `Starting at $3,500/mo` — Unlimited enclave seats, Faraday Sentinel egress-allowlist architecture, dedicated BYOK sovereign AI integration, custom Suricata/YARA rule packs, and SLA.

### Fixed-Scope White-Glove Deployment & Onboarding
- **SMB / Single-Site Launch (`$3,500` flat):** Pre-flight OS & hardware hardening, audit-mode deployment, SHA-256 & OSI baseline calibration, local Ollama validation, and 30-day `OPERATOR_RUNBOOK.md` handoff.
- **Multi-Node / Enterprise Enclave Launch (`$9,500` flat):** Up to 15 nodes, live Suricata + Beacon-Sieve wiring, Faraday Sentinel dry-run & egress-allowlist policy design, private BYOK LLM enclave integration, and compliance audit verification.

**Get Started:** Instant self-serve checkout at **https://threat-tracker.org** or contact **`support@threattrackerlabs.com`** for Enterprise Enclave & White-Glove Deployment scoping.
