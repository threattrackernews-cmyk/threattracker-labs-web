# ThreatTracker Faraday Sentinel v1.0.0 — Executive Solution Brief (1-Page Datasheet)

**Headless Linux Intrusion Detection & Instant "Software Faraday Mode" Lockdown**  
**ThreatTracker Labs LLC** | United States | https://threattrackerlabs.com/faraday-ids | `$49` One-Time License

---

## What Is ThreatTracker Faraday Sentinel? (In Plain English)
Think of your Linux machine's network connection like a castle drawbridge. Ordinary intrusion alerts only email you *after* the burglar is already inside. **ThreatTracker Faraday Sentinel** watches **Suricata** alerts silently in the background (`<20 MB` RAM, zero cloud spyware) and — the instant a *confirmed* breach hits — snaps a tamper-sealed forensic photo of every active connection and **slams the drawbridge shut in under 0.1 seconds** using an isolated Linux kernel `nftables` drop-all lockdown.

---

## Why Home Labs, Developers & Small Businesses Love Faraday Sentinel

- **Zero Monthly Fees (`$49` Once):** Own it outright with zero cloud accounts, zero telemetry, and zero Python third-party dependency bloat.
- **Never Cuts Your Zoom Call Over False Alarms:** Built-in **Multi-Signal Correlator** suppresses noisy Severity-3 alerts and benign DNS/NTP chatter. Uses **Tier 1 Surgical IP Blocking** first (dropping *only* the attacker), reserving **Tier 2 Full Software Faraday Mode** for confirmed outbound C2/Malware or multi-signature Severity-1 breach bursts.
- **Zero Collateral Damage to Existing Firewalls:** Isolates all lockdown rules inside `table inet threattracker_faraday` (`priority -10`). Running `sudo faraday-sentinel unlock --armed` removes *only* our table — leaving `ufw`, Docker, and host firewall rules untouched.
- **Pre-Cut Tamper-Sealed Forensics:** Captures open sockets, active `/proc` processes, routes, and Suricata alerts milliseconds *before* cutting the wire, sealed with SHA-256 (`faraday-sentinel verify-snapshot`).
- **Safe for Both Desktops & Headless Cloud Servers:** Optional `--rfkill` radio shutoff for laptops/desktops, optional `--keep-ssh-from <ADMIN_IP>` lifeline for VPS servers, and safe `--dry-run` testing mode out of the box.

---

## Verified Specifications (`v1.0.0` — 16/16 Proof Tests Passing)

| Feature | Verified Specification |
| :--- | :--- |
| **Runtime Footprint** | Pure Python 3.10+ stdlib (`0` pip dependencies), `<20 MB` RAM, native `systemd` service |
| **Detection Engine** | Bounded 1 MB/poll Suricata `eve.json` tailer (log-rotation safe) + sliding-window correlator |
| **Lockdown Engine** | Atomic `nftables` drop-all table (`priority -10`) + surgical IPv4/IPv6 drop sets + optional `rfkill` |
| **Recovery** | 1-command local unlock (`sudo faraday-sentinel unlock --armed`), zero collateral firewall damage |

---

## Get Started
- **Product Page & Full Whitepaper:** **https://threattrackerlabs.com/faraday-ids**
- **Inquiries & Direct Licensing:** `support@threattrackerlabs.com`
