# ThreatTracker GALA (גְּלָא) v2.0 / v3.0 — Technical Whitepaper & Plain-English Buyer Guide

**Product Category:** Air-Gapped Defensive DFIR, Memory Radar & AppSec Appliance  
**Vendor:** ThreatTracker Labs LLC — Oberlin, Kansas, USA  
**Storefront:** https://threat-tracker.org  |  **R&D Studio:** https://threattrackerlabs.com  
**Core Ethos:** *100% Offline, Zero Cloud Telemetry, Zero Secret Backdoors*

---

## 1. Plain-English Overview (Simple Enough for a 6-Year-Old)

Imagine you have a locked bank vault sitting in a basement with **no internet cables** attached to it — because what's inside is too important to ever touch the cloud.

Most modern antivirus tools are **useless** in that vault because they have to upload your secret files to somebody else's cloud server just to ask, *"Hey, is this a virus?"*

**ThreatTracker GALA (`גְּלָא` — Aramaic for *"to uncover or reveal what is hidden"*)** is a **night-vision guard dog that lives completely inside your vault**. It never needs the internet. It never sends a single byte of your company's secrets to the cloud.

Inside one tiny, self-contained **1.65 MB** Linux package, GALA watches for the sneakiest modern cyberattacks in three ways:
1. **Catches invisible memory spies (`CCE-BGT`):** Even if a hacker deletes their virus file off the hard drive and tries to hide purely in RAM memory, GALA measures memory randomness and live network sockets to spot the hidden intruder.
2. **Catches secret hacker heartbeats (`Beacon-Sieve`):** Malware loves to quietly "check in" with a hacker every few minutes. GALA uses advanced frequency math (FFT) to hear that robotic heartbeat — even when hackers try to disguise the rhythm with random jitter.
3. **Catches swapped files and leaked secrets (`Drift-Guard`):** GALA locks down SHA-256 fingerprints of your real programs and scans your code for leaked passwords or dangerous hidden commands — without ever printing your actual secrets in plaintext logs!

---

## 2. Why Companies & Security Teams Need GALA

| Everyday Security Problem | Why Ordinary Cloud EDRs Fail | How ThreatTracker GALA Solves It |
| :--- | :--- | :--- |
| **Air-Gapped & Regulated Networks (Defense, Healthcare, Utilities, Finance)** | Cloud agents break completely offline or violate strict data-residency rules. | Runs **100% offline** with local YARA/ClamAV, Volatility 3 RAM triage, compiled Cython engines, and local Ollama AI reporting. |
| **Fileless RAM-Only Malware & Stealth C2 Beacons** | Signature scanners miss brand-new zero-day implants running only in memory. | Proprietary compiled Cython `.so` engines (**CCE-BGT v0.2** & **Beacon-Sieve v0.2**) detect mathematical anomalies with zero cloud lookups. |
| **Slow, Jargon-Heavy Incident Reports** | Responders waste hours translating raw logs for executives and lawyers. | Local offline AI Copilot drafts clean, plain-English Markdown executive reports right on the analyst's machine. |
| **Fear of Automated Containment Breaking Production** | Hair-trigger auto-kills can crash critical databases or servers. | GALA v3.0 foundations introduce **two-phase human-gated containment** (`SIGSTOP` freeze + quarantine with critical-PID protection & audit log). |

---

## 3. Real-World Use-Case Scenarios

### Scenario A: The Defense Contractor With an Air-Gapped Lab
**Who:** A DoD subcontractor running classified Linux engineering workstations that can never legally touch the public internet.  
**What Happens:** An engineer plugs in a vendor firmware USB drive and notices strange CPU spikes.  
**How GALA Helps:** The responder runs GALA locally (zero network cables connected). **Drift-Guard** immediately flags a modified binary whose SHA-256 no longer matches the baseline, **CCE-BGT** flags an anonymous RWX memory allocation tied to a suspicious process, and **GALA's offline Ollama Copilot** writes a board-ready incident summary in 60 seconds — with **0 bytes** leaving the facility.

### Scenario B: The Incident Response Team Hunting a Quiet Ransomware Precursor
**Who:** A 5-person Incident Response team called into a mid-size hospital after an employee clicked a phishing link.  
**What Happens:** Attackers planted a slow, jittered Command-and-Control (C2) beacon checking in once every ~7 minutes to avoid raising alarms.  
**How GALA Helps:** Analysts feed connection timestamps into **Beacon-Sieve v0.2**. Its uniform-grid FFT resampling cuts straight through the jitter (while automatically ignoring harmless NTP and DNS background chatter), revealing the exact hidden C2 heartbeat so responders isolate the machine *before* ransomware encrypts a single server.

### Scenario C: Purple-Team Defense Against ThreatTracker BAZA
**Who:** An enterprise SOC validating its own defenses using ThreatTracker Labs' offensive twin (**BAZA**).  
**How GALA Helps:** Under ThreatTracker Labs' **Rule #9 (Defense-First Supremacy)**, every testing technique in BAZA ships with a paired GALA detection signature *first* (`GALA-BAZA-TLS-001`, `GALA-BAZA-HTTP-002`, `GALA-BAZA-TCP-003`). GALA defenders immediately distinguish authorized BAZA validation tests from real external attackers.

---

## 4. Verified Architecture & Capabilities (v2.0 Live + v3.0 Foundations)

- **Compiled Cython x86_64 Proprietary Engines (`.so` priority loaded):**
  - **`CCE-BGT v0.2` (Causal-Chain Entropy & Behavioral Graph Triage):** Scans `/proc` memory maps (`RWX` prioritized pages), calculates byte-level Shannon entropy, filters true IPv6/IPv4 loopbacks, and correlates live sockets against real executable paths (not spoofable process names).
  - **`Beacon-Sieve v0.2` (Spectral C2 Detector):** Sanitizes malformed timestamps, resamples irregular intervals onto a uniform FFT grid to uncover periodic C2 heartbeats hidden by jitter, filters benign NTP/DNS ports, and uses bounded memory windows for long-running air-gapped stability.
  - **`Drift-Guard v0.2` (Binary Integrity + AppSec AST Guard):** Enforces real SHA-256 binary baselines alongside Python AST dangerous-sink scanning and redacted secret detection (never exposes plaintext secrets in UI responses).
- **3D Command Orb Local UI & Air-Gap Enforcement:** Multi-threaded local server (`allow_net=False` air-gap lock, strict `nmap` flag allowlist, zero external CDN dependencies required).
- **GALA v3.0 Foundations Included:**
  - `gala_sync.py` — HMAC-SHA256 cryptographically signed air-gapped enclave intel bundles with replay protection.
  - `gala_containment.py` — Two-phase human-gated `SIGSTOP` process freezer & quarantine controller with critical-PID denylist and JSONL audit trail.
- **Clean Distribution:** Spotless **1.65 MB** Linux tarball verified by an automated 8/8 test suite.

---

## 5. Licensing & Instant Self-Serve Deployment

- **Solo Responder:** `$249/mo` (1 air-gapped Linux workstation seat, all 6 local DFIR & AppSec engines, offline AI triage).
- **IR Team (Most Popular):** `$799/mo` (5 seats, unlocks compiled **CCE-BGT**, **Beacon-Sieve**, and **Drift-Guard** engines).
- **MSSP Fleet:** `$1,499/mo` (15 seats, multi-client reports, custom YARA packs, v3.0 enclave sync ready).
- **Deploy Today:** Instant secure checkout at **https://threat-tracker.org**
