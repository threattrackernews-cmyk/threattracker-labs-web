# CipherWatch v2.3.0 — Technical Whitepaper & Plain-English Buyer Guide

**Product Category:** Zero-Egress Atlassian Forge DevSecOps & Secret/CVE Guard for Jira  
**Vendor:** ThreatTracker Labs LLC — Oberlin, Kansas, USA  
**Website:** https://threattrackerlabs.com  
**Compliance Badge:** *Runs on Atlassian Eligible — 0 Bytes External Data Egress*

---

## 1. Plain-English Overview (Simple Enough for a 6-Year-Old)

Every single day inside software companies, busy programmers paste error logs, code snippets, and troubleshooting notes into **Jira tickets**.

By accident, those tickets constantly end up containing **live house keys** — AWS cloud keys, Stripe payment keys, database passwords, GitHub tokens, or private encryption certificates. It is like writing your bank vault combination on a sticky note and taping it to the break-room fridge!

Even worse, many security scanners try to fix this by **copying your Jira tickets out to a third-party cloud server** to scan them — which creates a brand-new privacy and compliance headache!

**CipherWatch** fixes that completely. It lives **100% inside Atlassian's own Forge cloud** (`Runs on Atlassian`). Not one single letter of your Jira tickets EVER leaves Atlassian's servers. The moment a ticket contains an exposed secret, a private key header, or a known critical vulnerability (`CVE`), CipherWatch flags it in the Jira Issue Panel, posts a clear warning comment, and tells the developer the exact steps to rotate the key and lock the door.

---

## 2. Why Software & IT Teams Need CipherWatch

| Everyday Engineering Risk | What Happens Without CipherWatch | How CipherWatch Protects You |
| :--- | :--- | :--- |
| **Accidental Secret Leaks in Jira Tickets** | Developers paste `.env` files, AWS keys, or PEM private keys into bug reports that dozens of contractors can read. | Real-time pattern + entropy scanning flags `P1 CRITICAL` exposures immediately inside the Jira Issue Panel. |
| **Third-Party SaaS Data-Privacy Objections** | Legal and InfoSec block external Jira security apps because they ship ticket data to outside AWS servers. | **Zero external egress (`0 bytes`):** Runs natively on Atlassian Forge compute — passes enterprise security reviews fast. |
| **Missed Critical CVEs in Backlog Tickets** | Engineers mention a vulnerable library (`CVE-...`) in a ticket comment and nobody notices for weeks. | Automatically extracts and highlights known CVE references alongside actionable remediation guidance. |
| **Noisy or Broken Developer Tools** | Fragile scripts crash on empty tickets or silently fail when Jira permissions block a comment. | Hardened fail-safe engine (`v2.3.0`) handles empty payloads cleanly, verifies Jira API responses (`res.ok`), and renders clear status feedback. |

---

## 3. Real-World Use-Case Scenarios

### Scenario A: The Friday Afternoon Production Outage
**Who:** A fast-moving SaaS startup debugging a broken Stripe checkout flow.  
**What Happens:** Under pressure, a junior developer copies a stack trace containing a live `sk_live_...` payment key and an AWS `AKIA...` access key into Jira ticket `PAY-418`.  
**How CipherWatch Helps:** Within seconds of opening `PAY-418`, CipherWatch's Jira panel lights up **`P1 CRITICAL`**, identifies the exact leaked credential types, posts an automated remediation checklist directly on the ticket (revoke key -> scrub attachment -> rotate secret), and stops a catastrophic cloud breach before the weekend begins.

### Scenario B: Passing Strict Enterprise InfoSec Procurement
**Who:** A healthcare or fintech company using Jira Cloud under HIPAA / SOC 2 rules.  
**The Blocker:** Their CISO forbids any Jira Marketplace plugin that sends ticket text to external vendor servers.  
**How CipherWatch Helps:** CipherWatch's `manifest.yml` declares **zero external fetch egress** (`Runs on Atlassian` eligible). InfoSec verifies the manifest in 2 minutes and approves deployment across the entire engineering organization.

### Scenario C: Triaging Security Backlog Bugs Faster
**Who:** A DevSecOps lead managing 400+ Jira tickets across 6 microservices.  
**How CipherWatch Helps:** Every time a ticket mentions a critical `CVE` identifier or dangerous hardcoded token, CipherWatch scores the ticket's risk level cleanly (`CRITICAL` / `HIGH` / `MEDIUM` / `CLEAN`), helping the team fix real breach risks before cosmetic UI bugs.

---

## 4. Verified Architecture & Capabilities (`v2.3.0` Live on Atlassian Forge Production)

- **100% Native Atlassian Forge Compute (`Runs on Atlassian` Eligible):** Zero external HTTP calls, zero third-party databases, zero external data egress.
- **Hardened JavaScript Security Engine (`src/security-engine.js`):**
  - Detects cloud API keys (AWS, GitHub, Stripe, OpenAI/LLM tokens), PEM private key blocks, database connection strings, and critical `CVE` references.
  - Strictly validates null/empty Jira payloads and verifies Jira REST comment POST responses (`res.ok`) before reporting comment delivery.
- **Resilient Jira Issue Panel UI (`src/frontend/issue-panel.jsx`):**
  - Clean risk-level severity badges, itemized findings, remediation guidance, and safe error-boundary handling so a missing permission never renders `undefined` or crashes the panel.
- **Verified Quality:** `forge lint` **0 issues**, automated Node test suite (`npm test`) **4/4 passing**, deployed live on Forge `production` `v2.3.0`.

---

## 5. Planned v3.0 Enterprise Roadmap
- **Bitbucket Cloud PR Merge-Check Gate (`bitbucket:mergeCheck`):** Automatically block pull requests containing unredacted secrets or critical CVEs before code merges.
- **Per-Project Custom Rules (`@forge/kvs`):** Allow enterprise teams to add custom internal token formats via Forge Storage.
- **Instant P1 Escalation:** Automatic Jira Service Management (JSM) incident ticket creation on `P1 CRITICAL` leaks.

---

## 6. Deployment & Contact
- **Platform:** Atlassian Jira Cloud (Forge `v2.3.0`)
- **Learn More & Enterprise Demos:** **https://threattrackerlabs.com/cipherwatch.html** | `support@threattrackerlabs.com`
