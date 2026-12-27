#!/usr/bin/env python3
"""
BLOCKVERSE Phase 3 — build the 200-level campaign.

    python3 tools/build_campaign.py                # full build + verify + emit
    python3 tools/build_campaign.py --only ch04     # one chapter (fast iteration)
    python3 tools/build_campaign.py --report        # full build, then print reports
    python3 tools/build_campaign.py --piece-set blitzCore

Exit code is non-zero if any level fails to produce a verified witness, so this
is usable as a CI gate on the design data.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from bvlib import generate, specs as spec_mod  # noqa: E402


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="build a single chapter, e.g. ch04")
    ap.add_argument("--piece-set", default=None, help="piece set id (see registry/pieces.json)")
    ap.add_argument("--report", action="store_true", help="print the difficulty/distribution report")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()

    piece_set = args.piece_set or generate.DEFAULT_PIECE_SET
    errors = spec_mod.validate_table()
    if errors:
        print("CAMPAIGN TABLE INVALID:")
        for e in errors:
            print("  -", e)
        return 2

    started = time.time()
    failed, built, clamped = [], [], []

    if args.only:
        chapters = [c for c in spec_mod.CHAPTERS if c["id"] == args.only]
        if not chapters:
            print(f"unknown chapter {args.only!r}")
            return 2
        targets = [(chapters[0], slot, lvl) for slot, lvl in enumerate(chapters[0]["levels"], 1)]
    else:
        targets = list(spec_mod.flat_levels())

    if not args.quiet:
        print(f"Building {len(targets)} levels with piece set {piece_set!r}")

    generate.write_registries(ROOT)
    for chapter, slot, lvl in targets:
        try:
            b = generate.build_level(chapter, slot, lvl, piece_set)
            generate.write_level(ROOT, b, piece_set)
            built.append(b)
            if b.warnings:
                clamped.append((f"{chapter['id']}-l{slot:02d}", b.warnings))
            if not args.quiet:
                flag = " *" if b.warnings else ""
                print(f"  {chapter['id']}-l{slot:02d} {lvl['title'][:22]:<22} "
                      f"{b.objective.type:<24} best={b.best_pieces:>2} "
                      f"D={b.difficulty['score']:>5.1f} ({b.difficulty['band']}){flag}")
        except Exception as exc:  # noqa: BLE001 - one bad level must not abort the build
            failed.append((chapter["id"], slot, lvl["title"], repr(exc)))
            print(f"  FAIL {chapter['id']}-l{slot:02d} {lvl['title']!r}: {exc}")

    elapsed = time.time() - started

    if not args.only:
        campaign = generate.campaign_payload(built, piece_set)
        (ROOT / "data" / "campaign.json").write_text(json.dumps(campaign, indent=2) + "\n")

    print(f"\nBuilt {len(built)}/{len(targets)} levels in {elapsed:.1f}s, {len(failed)} failed")
    if clamped:
        print(f"{len(clamped)} level(s) were built with a note:")
        for name, warns in clamped:
            print(f"  {name}: {warns[0]}")
    for f in failed:
        print("  FAILED:", f)

    if args.report and built:
        from bvlib import report
        report.write_and_print(built, ROOT)
    return 0 if not failed else 1


if __name__ == "__main__":
    raise SystemExit(main())
