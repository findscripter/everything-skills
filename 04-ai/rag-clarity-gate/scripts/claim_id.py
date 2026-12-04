#!/usr/bin/env python3
"""Local claim ID profile: NFC JSON [text, location], SHA-256, 12 hex digits.

Copyright 2026 Everything Skills contributors. SPDX-License-Identifier: CC-BY-4.0
This is a repository-native implementation, not a restored upstream helper.
"""

import argparse
import hashlib
import json
import unicodedata


def claim_id(text, location):
    if not text.strip() or not location.strip():
        raise ValueError("claim text and location must both be nonempty")
    values = [unicodedata.normalize("NFC", v) for v in (text, location)]
    payload = json.dumps(values, ensure_ascii=False, separators=(",", ":"))
    return "claim-" + hashlib.sha256(payload.encode("utf-8")).hexdigest()[:12]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("text", nargs="?")
    parser.add_argument("location", nargs="?")
    parser.add_argument("--test", action="store_true", help="Run deterministic self-checks")
    args = parser.parse_args()
    if args.test:
        assert claim_id("caf\u00e9", "p/1") == claim_id("cafe\u0301", "p/1")
        assert claim_id("ab", "c") != claim_id("a", "bc")
        print("claim-id self-checks passed")
        return 0
    if args.text is None or args.location is None:
        parser.error("text and location are required")
    try:
        print(claim_id(args.text, args.location))
    except ValueError as exc:
        parser.error(str(exc))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
