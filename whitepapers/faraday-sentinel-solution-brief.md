# ThreatTracker Faraday Sentinel v1.0.0 — Executive Solution Brief (1-Page Datasheet)

**Headless Linux Intrusion Detection & Instant "Software Faraday Mode" Lockdown**  
**ThreatTracker Labs** | United States | https://threattrackerlabs.com/faraday-ids | `$49` One-Time License

---

## What Is ThreatTracker Faraday Sentinel? (In Plain English)
Think of your Linux machine's network connection like a castle drawbridge. Ordinary intrusion alerts only email you *after* the burglar is already inside. **ThreatTracker Faraday Sentinel** watches **Suricata** alerts silently in the background (`<20 MB` RAM, zero cloud spyware) and — the instant a *confirmed* breach or machine-speed autonomous scanner hits — snaps a tamper-sealed forensic photo of every active connection and **locks down the threat in under 0.1 seconds** using isolated Linux kernel `nftables` rules.

---

## Why Home Labs, Developers & Small Businesses Love Faraday Sentinel

- **Zero Monthly Fees (`$49` Once):** Own it outright with zero cloud accounts, zero telemetry, and zero Python third-party dependency bloat.
- **Stops Autonomous Scanners Before Exploit Chaining:** New velocity correlator parses `http.url` from Suricata EVE alerts and triggers **Tier 1 `SURGICAL_BLOCK`** when `>300` distinct URI/port probes + `>=3` credential-spray hits fire inside a rolling `10s` window — with **0 false positives** on non-spray crawls, low-volume probes, or trusted IPs.
- **Never Cuts Your Zoom Call Over False Alarms:** Built-in **Multi-Signal Correlator** suppresses noisy Severity-3 alerts and benign DNS/NTP chatter, reserving **Tier 2 Full Software Faraday Mode** for confirmed outbound C2/Malware or multi-signature Severity-1 breach bursts.
- **Zero Collateral Damage to Existing Firewalls:** Isolates all lockdown rules inside `table inet threattracker_faraday` (`priority -10`) and surgical drop sets inside `table inet threattracker_faraday_surgical`. Running `sudo faraday-sentinel unlock --armed` leaves `ufw`, Docker, and host firewall rules untouched.
- **Pre-Cut Tamper-Sealed Forensics & Safe Defaults:** Captures sockets, `/proc` processes, routes, and alerts milliseconds *before* cutting the wire (`.sha256` sealed), supports `--keep-ssh-from <ADMIN_IP>` and `--rfkill`, and ships in safe `--dry-run` mode by default.

---

## Verified Specifications (`v1.0.0` — 21/21 Proof Tests Passing)

| Feature | Verified Specification |
| :--- | :--- |
| **Runtime Footprint** | Pure Python 3.10+ stdlib (`0` pip dependencies), `<20 MB` RAM, native `systemd` service |
| **Detection Engine** | Bounded 1 MB/poll Suricata `eve.json` tailer (log-rotation safe, `http.url` extraction) + sliding-window & scanner-velocity correlator |
| **Lockdown Engine** | Atomic `nftables` drop-all table (`priority -10`), surgical IPv4/IPv6 drop sets, default-deny `egress-allowlist` mode & optional `rfkill` |
| **Recovery** | 1-command local unlock (`sudo faraday-sentinel unlock --armed`), zero collateral firewall damage |

---

## Get Started
- **Product Page & Full Whitepaper:** **https://threattrackerlabs.com/faraday-ids**
- **Inquiries & Direct Licensing:** `support@threattrackerlabs.com`
