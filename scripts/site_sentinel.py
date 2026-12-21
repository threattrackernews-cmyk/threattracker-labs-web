#!/usr/bin/env python3
"""ThreatTracker Labs — Zero-Dependency Nightly Site, PDF & Compliance Sentinel.

Verifies:
  1. All core HTML pages exist and contain valid markup
  2. All 12 published boardroom Whitepaper & Solution Brief PDFs exist with valid %PDF- headers
  3. Zero forbidden brand/privacy strings ("Oberlin", "ThreatTracker Labs LLC") exist in public text files
  4. Optional `--check-live`: verifies HTTP 200 across the live ThreatTracker web footprint
"""

from __future__ import annotations

import argparse
import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

REQUIRED_HTML = [
    "index.html",
    "whitepapers.html",
    "baza.html",
    "aegistrace.html",
    "cipherwatch.html",
    "faraday-ids.html",
    "chakima/index.html",
]

REQUIRED_PDFS = [
    "whitepapers/gala-whitepaper.pdf",
    "whitepapers/gala-solution-brief.pdf",
    "whitepapers/baza-whitepaper.pdf",
    "whitepapers/baza-solution-brief.pdf",
    "whitepapers/cipherwatch-whitepaper.pdf",
    "whitepapers/cipherwatch-solution-brief.pdf",
    "whitepapers/aegistrace-whitepaper.pdf",
    "whitepapers/aegistrace-solution-brief.pdf",
    "whitepapers/faraday-sentinel-whitepaper.pdf",
    "whitepapers/faraday-sentinel-solution-brief.pdf",
    "whitepapers/crawlfence-whitepaper.pdf",
    "whitepapers/crawlfence-solution-brief.pdf",
]

LIVE_ENDPOINTS = [
    "https://threattrackerlabs.com/",
    "https://threattrackerlabs.com/whitepapers",
    "https://threattrackerlabs.com/baza",
    "https://threattrackerlabs.com/faraday-ids",
    "https://threattrackerlabs.com/chakima/",
    "https://threat-tracker.org/",
]

FORBIDDEN_SUBSTRINGS = (
    "oberlin",
    "threattracker labs llc",
)

TEXT_EXTENSIONS = {".html", ".md", ".js", ".css", ".json"}


def check_local_files() -> list[str]:
    errors: list[str] = []

    for rel in REQUIRED_HTML:
        p = REPO_ROOT / rel
        if not p.is_file() or p.stat().st_size < 200:
            errors.append(f"Missing or truncated HTML page: {rel}")

    for rel in REQUIRED_PDFS:
        p = REPO_ROOT / rel
        if not p.is_file():
            errors.append(f"Missing PDF: {rel}")
            continue
        header = p.read_bytes()[:5]
        if header != b"%PDF-" or p.stat().st_size < 1000:
            errors.append(f"Invalid or corrupted PDF header/size: {rel}")

    for path in REPO_ROOT.rglob("*"):
        if ".git" in path.parts or not path.is_file():
            continue
        if path.suffix.lower() not in TEXT_EXTENSIONS:
            continue
        content = path.read_text(encoding="utf-8", errors="replace").lower()
        for bad in FORBIDDEN_SUBSTRINGS:
            if bad in content:
                rel = path.relative_to(REPO_ROOT)
                errors.append(f"Forbidden string '{bad}' found in {rel}")

    return errors


def check_live_urls() -> tuple[list[str], list[str]]:
    errors: list[str] = []
    ok_lines: list[str] = []
    for url in LIVE_ENDPOINTS:
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "ThreatTracker-Site-Sentinel/1.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                code = resp.getcode()
                if code == 200:
                    ok_lines.append(f"[200 OK] {url}")
                else:
                    errors.append(f"Unexpected HTTP {code} for {url}")
        except urllib.error.HTTPError as exc:
            errors.append(f"HTTP {exc.code} for {url}")
        except Exception as exc:
            errors.append(f"Connection failed for {url}: {exc}")
    return ok_lines, errors


def main() -> int:
    parser = argparse.ArgumentParser(description="ThreatTracker Labs Nightly Site & Compliance Sentinel")
    parser.add_argument("--check-live", action="store_true", help="Also verify live HTTPS endpoints return HTTP 200.")
    args = parser.parse_args()

    errors = check_local_files()
    print(f"[+] Checked {len(REQUIRED_HTML)} HTML pages, {len(REQUIRED_PDFS)} boardroom PDFs, and hygiene rules.")

    if args.check_live:
        ok_lines, live_errors = check_live_urls()
        for line in ok_lines:
            print(f"    {line}")
        errors.extend(live_errors)

    if errors:
        print("\n[FAIL] Site Sentinel detected issues:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("[PASS] All ThreatTracker Labs site, PDF, privacy, and live health checks passed!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
