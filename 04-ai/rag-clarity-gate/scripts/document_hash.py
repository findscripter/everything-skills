#!/usr/bin/env python3
"""Read-only CGD document hashing under everything-skills-cgd-sha256-v1.

Copyright 2026 Everything Skills contributors. SPDX-License-Identifier: CC-BY-4.0
This validates hash boundaries, not claims, HITL approval, or ingestion safety.
"""

import argparse
import hashlib
import re
import sys
import unicodedata
from pathlib import Path


def canonical_document(raw):
    text = raw.decode("utf-8-sig").replace("\r\n", "\n").replace("\r", "\n")
    text = unicodedata.normalize("NFC", text)
    lines = [line.rstrip() for line in text.split("\n")]
    if not lines or lines[0] != "---":
        raise ValueError("CGD must start with YAML frontmatter")
    try:
        end = lines.index("---", 1)
    except ValueError as exc:
        raise ValueError("unclosed frontmatter") from exc
    fields = [line for line in lines[1:end] if re.match(r"^document-sha256\s*:", line)]
    if len(fields) > 1:
        raise ValueError("duplicate document-sha256 fields")
    stored = fields[0].split(":", 1)[1].strip().strip("\"'") if fields else None
    body = "\n".join(lines[end + 1:])
    marker = "<!-- CLARITY_GATE_END -->"
    if body.count(marker) != 1:
        raise ValueError("expected exactly one CLARITY_GATE_END marker")
    content, trailer = body.split(marker)
    if not content.endswith("\n"):
        raise ValueError("end marker must be on its own line")
    if not re.fullmatch(
        r"\nClarity Gate: (CLEAR|UNCLEAR) \| (PENDING|REVIEWED|REVIEWED_WITH_EXCEPTIONS)\n*",
        trailer,
    ):
        raise ValueError("invalid or extra content after end marker")
    header = [line for line in lines[:end + 1] if not re.match(r"^document-sha256\s*:", line)]
    canonical = "\n".join(header + lines[end + 1:]).rstrip("\n") + "\n"
    canonical = re.sub(r"\n{3,}", "\n\n", canonical)
    return canonical.encode("utf-8"), stored


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    parser.add_argument("--verify", action="store_true")
    args = parser.parse_args()
    try:
        canonical, stored = canonical_document(args.path.read_bytes())
        digest = hashlib.sha256(canonical).hexdigest()
        if args.verify:
            if stored is None or not re.fullmatch(r"[a-f0-9]{64}", stored):
                raise ValueError("verification requires one lowercase 64-hex document-sha256")
            if stored != digest:
                print("document hash mismatch", file=sys.stderr)
                return 1
            print("document hash verified (not an ingestion approval)")
        else:
            print(digest)
    except (OSError, UnicodeError, ValueError) as exc:
        print(f"document hash error: {exc}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
