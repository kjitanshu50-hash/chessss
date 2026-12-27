#!/usr/bin/env python3
"""
BLOCKVERSE Phase 3 - one-command validation gate.

What this does
--------------
1. Runs the semantic test suite (tests/): witness replay, star integrity,
   fairness invariants, anti-repetition, capability safety.
2. If the optional `jsonschema` package is installed, validates all 401 data
   files against schemas/. Without it, the suite still runs - the schema layer
   is a cross-check, not a dependency.
3. Prints one verdict and exits non-zero on failure, so CI can gate on it.

Deliberately stdlib-only for step 1. The repo must be buildable and checkable on
a machine with nothing installed; `jsonschema` is an optional amplifier.

Usage
-----
    python3 tools/validate.py            # suite + schema (if available)
    python3 tools/validate.py --quiet    # one line of output
    python3 tools/validate.py --schema-only
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import subprocess
import sys
from typing import List, Tuple

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMAS = os.path.join(ROOT, "schemas")


def run_suite() -> Tuple[bool, str]:
    """Run the unittest suite in tests/ as a subprocess (keeps state clean)."""
    proc = subprocess.run(
        [sys.executable, "-m", "unittest", "discover", "-s", "tests"],
        cwd=ROOT, capture_output=True, text=True,
    )
    tail = (proc.stderr or proc.stdout).strip().splitlines()
    summary = tail[-1] if tail else "(no output)"
    return proc.returncode == 0, summary


def run_schema() -> Tuple[bool, str]:
    """Validate every shipped data file against its schema, if possible."""
    try:
        from jsonschema import Draft7Validator  # type: ignore
    except ImportError:
        return True, "skipped (jsonschema not installed)"

    jobs = [
        ("level", os.path.join(ROOT, "data", "levels", "ch*", "*.json")),
        ("solution", os.path.join(ROOT, "data", "solutions", "*.json")),
        ("campaign", os.path.join(ROOT, "data", "campaign.json")),
    ]
    total = bad = 0
    problems: List[str] = []
    for name, pattern in jobs:
        schema_path = os.path.join(SCHEMAS, f"{name}.schema.json")
        with open(schema_path, encoding="utf-8") as fh:
            validator = Draft7Validator(json.load(fh))
        for path in sorted(glob.glob(pattern)):
            total += 1
            with open(path, encoding="utf-8") as fh:
                doc = json.load(fh)
            errors = sorted(validator.iter_errors(doc), key=lambda e: list(e.path))
            if errors:
                bad += 1
                first = errors[0]
                problems.append(f"{os.path.relpath(path, ROOT)}: {first.message}")
    if bad:
        return False, f"{total - bad}/{total} valid, {bad} INVALID\n  " + "\n  ".join(problems[:10])
    return True, f"{total}/{total} files schema-valid"


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate the Phase 3 campaign.")
    ap.add_argument("--quiet", action="store_true", help="print only the verdict")
    ap.add_argument("--schema-only", action="store_true", help="skip the test suite")
    args = ap.parse_args()

    ok = True
    lines: List[str] = []

    if not args.schema_only:
        suite_ok, suite_msg = run_suite()
        ok &= suite_ok
        lines.append(f"tests    {'PASS' if suite_ok else 'FAIL'}  {suite_msg}")

    schema_ok, schema_msg = run_schema()
    ok &= schema_ok
    lines.append(f"schema   {'PASS' if schema_ok else 'FAIL'}  {schema_msg}")

    if not args.quiet:
        print("BLOCKVERSE Phase 3 validation")
        print("=" * 60)
        for line in lines:
            print(line)
        print("=" * 60)
    print("VALIDATION PASSED" if ok else "VALIDATION FAILED")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
