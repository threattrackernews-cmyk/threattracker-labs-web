# ThreatTracker Faraday Sentinel v1.0.0 — Technical Whitepaper & Plain-English Buyer Guide

**Product Category:** Headless Linux Intrusion Detection & Instant "Software Faraday Mode" Lockdown  
**Vendor:** ThreatTracker Labs — United States  
**Website:** https://threattrackerlabs.com/faraday-ids  
**Pricing Model:** `$49` One-Time License — Zero Monthly Subscriptions, Zero Cloud Spyware

---

## 1. Plain-English Overview (Simple Enough for a 6-Year-Old)

Think of your computer's internet connection like the **front drawbridge of a castle**.

Most home antivirus apps and intrusion alerts are like a doorbell camera: if a burglar sneaks onto your bridge at 3:00 AM while you are asleep, they send you an email — and by breakfast, your files are already encrypted or stolen.

**ThreatTracker Faraday Sentinel** is an **automatic steel drawbridge controller** built for Linux home labs, desktops, Raspberry Pis, and cloud servers.

It runs silently in the background (`<20 MB` RAM, zero cloud telemetry, zero Python third-party packages) watching **Suricata** network alerts. When it detects a *confirmed* real breach or machine-speed autonomous scanner — never a harmless Zoom call or routine port scan — it does two things in under **0.1 seconds**:
1. **Snaps a Tamper-Sealed Photo:** Saves every active connection, running program, route, and alert into a SHA-256 sealed forensic snapshot so you know *exactly* what happened.
2. **Slams the Drawbridge Shut (Surgical Block or "Software Faraday Mode"):** Uses an isolated Linux kernel `nftables` drop set for hostile IPs/autonomous scanners, or a full isolated drop-all table (plus optional `rfkill` Wi-Fi/Bluetooth shutoff) for confirmed breaches until *you* unlock it with `sudo faraday-sentinel unlock --armed`.

---

## 2. Why Home Labs, Developers & Small Businesses Need Faraday Sentinel

| Real-World Problem | Why Ordinary Tools Fail | How Faraday Sentinel Solves It |
| :--- | :--- | :--- |
| **Enterprise EDR Subscriptions Cost `$15–$30/mo` Forever** | Home-lab owners, devs, and small offices refuse perpetual cloud subscriptions and spyware telemetry. | **`$49` one-time license**, 100% local Linux execution, zero cloud accounts, zero data egress. |
| **AI-Speed Autonomous Scanners Chain Exploits in Seconds** | Slow log-review workflows miss bursts of hundreds of URI/port probes + credential sprays occurring in under 10 seconds. | **Autonomous-Scanner Velocity Rule** tracks `>300` distinct `(dest_port, http_uri)` probes + `>=3` credential-spray hits in a rolling `10s` window → immediate `SURGICAL_BLOCK`. |
| **Naive Auto-Blockers Kill Your Zoom Calls** | Single signature alerts fire false positives constantly on normal browsing, updates, and DNS/NTP chatter. | **Anti-False-Positive Multi-Signal Correlator** suppresses Sev-3 noise, port 53/123 chatter, and non-spray crawls; skips protected/trusted IPs. |
| **Sloppy Firewall Scripts Break `ufw` or Docker** | Running `iptables -F` destroys existing server firewalls and container networking. | Isolates every rule inside dedicated `table inet threattracker_faraday` (priority `-10`); `unlock` deletes ONLY our table cleanly. |
| **Locking Yourself Out of a Remote VPS** | A blind drop-all firewall on a headless cloud server kills your own SSH access forever. | Built-in `--keep-ssh-from <ADMIN_IP>` lifeline + safe `--dry-run` default lets server admins test risk-free before arming. |

---

## 3. Real-World Use-Case Scenarios

### Scenario A: Stopping an Autonomous Scanner Burst Before Exploit Chaining
**Who:** A small business or developer hosting a Linux web server.  
**What Happens:** An automated scanner fires `305` distinct URI/port probes plus credential-spray login attempts across ports `443` and `8080` inside `6.1` seconds (even as Severity-3 alerts).  
**How Faraday Sentinel Responds:** The EVE parser captures `http.url` per alert and the velocity window triggers **Tier 1 (`SURGICAL_BLOCK`, `AMBER`)** inside `table inet threattracker_faraday_surgical`, blocking only the hostile IP before exploit chaining completes.

### Scenario B: The 3:00 AM Ransomware / C2 Outbound Beacon on a Home Server
**Who:** A software engineer running a self-hosted Linux ThinkCentre or home NAS overnight.  
**What Happens:** A compromised container tries to open an outbound Command-and-Control beacon (`ET MALWARE ... Outbound C2`, Severity 1).  
**How Faraday Sentinel Responds:** Within milliseconds, Faraday Sentinel's correlator triggers **Rule A (Confirmed Outbound Breach)** — snaps a SHA-256 sealed forensic snapshot of all active sockets and PIDs, then drops 100% of inbound/outbound packets via `table inet threattracker_faraday` (`policy drop`).

### Scenario C: Keeping Your Video Call Alive & Testing Safely First
**Who:** A remote architect or VPS sysadmin.  
**How Faraday Sentinel Responds:** A single Severity-2 port scan or normal web crawl without credential spraying stays `GREEN`. The systemd service ships in safe **`--dry-run`** mode by default so admins verify zero false positives and test `--keep-ssh-from <ADMIN_IP>` before arming.

---

## 4. Verified Architecture & Capabilities (`v1.0.0` — 21/21 Proof Tests Passing)

- **Zero External Python Dependencies:** Runs on stock Python 3.10+ + native Linux `suricata` + `nftables` (`<20 MB` RSS).
- **Bounded, Rotation-Resilient Sensor (`sentinel/sensor/suricata_reader.py`):** Tails `/var/log/suricata/eve.json` with a 1 MB per-poll memory cap, extracts `http.url` / `uri` for scanner tracking, and automatically recovers from `logrotate` inode changes and truncations.
- **Anti-False-Positive Multi-Tier Correlator (`sentinel/sensor/correlator.py`):**
  - **Autonomous-Scanner Velocity Containment (`SURGICAL_BLOCK`):** Fires when `>300` distinct `(dest_port, http_uri)` probes **and** `>=3` credential-spray signals occur within a rolling `10s` window (covers Sev 1–3 alerts while ignoring benign DNS/NTP noise and protected/trusted IPs).
  - **Tier 1 (`SURGICAL_BLOCK`):** Drops only confirmed hostile external IPs (strict IPv4/IPv6 validation prevents command injection; protected/trusted IPs can never be blocked).
  - **Tier 2 (`FARADAY_LOCKDOWN`):** Fires on confirmed outbound Severity-1 Malware/C2/Trojan/Privilege-Gain alerts OR a multi-signal Severity-1 burst (`>=3` alerts across `>=2` distinct signatures in `30s`) OR manual operator panic (`faraday-sentinel lock --armed`).
- **Pre-Cut Tamper-Sealed Forensics (`sentinel/forensics/snapshot.py`):** Captures sockets, `/proc` processes, routes, and triggering alerts right before network cut, sealed with `.sha256` (`faraday-sentinel verify-snapshot`).
- **Isolated Kernel Lockdown & Egress Allowlist (`sentinel/lockdown/`):** Atomic `nftables` `table inet threattracker_faraday` (`priority -10`), optional default-deny `egress-allowlist` mode (`--audit` / armed), optional `rfkill block all` radio shutoff, and clean zero-collateral `faraday-sentinel unlock --armed`.

---

## 5. Acquisition & Deployment
- **Price:** `$49` One-Time License (100% Defensive — Eligible for Self-Serve Checkout)
- **Platforms:** Ubuntu, Debian, Linux Mint, Kali Linux, Raspberry Pi OS, and standard Linux VPS distributions.
- **Product Page & Updates:** **https://threattrackerlabs.com/faraday-ids** | `support@threattrackerlabs.com`
