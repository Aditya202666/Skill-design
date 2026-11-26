#!/usr/bin/env python3
"""counts.py — the formula-card's mechanical pass as real numbers.

Counts the reliably-mechanical rows: sentence-length distribution
vs the card's bands, band-runs, paragraph lengths. Fields that need
parsing beyond arithmetic (SV-gap, clause-nesting) report `approx`
with the method named — a labeled approximation, never a fake count.

Usage: counts.py CHAPTER.md [--lean|--standard|--rich]
Exit 0 always — numbers are data.
"""
import re
import sys

BANDS = {  # avg sentence-length targets per density dial —
           # re-derived 2026-11-26 from 5 produced chapters
           # (9.6/10.2/11.5/11.7/12.5w — the old 12–15 mass-market
           # band sat high for dialogue-heavy light-novel register)
    "lean": (8, 11), "standard": (10, 13), "rich": (13, 18),
}
ROUTINE_CAP, ACTION_CAP, ABS_CAP = 25, 20, 40


def sentences(text):
    """Naive sentence split — good enough for length bands; counts
    are approx where dialogue/names break the regex."""
    body = re.sub(r"^#+ .*$", "", text, flags=re.M)  # drop headers
    body = re.sub(r"^[|>-].*$", "", body, flags=re.M)  # drop tables/quotes
    parts = re.split(r"(?<=[.!?…])\s+|(?<=[.!?…][\"”'])\s+", body)
    return [p.strip() for p in parts if len(p.strip().split()) >= 2]


def main():
    argv = sys.argv[1:]
    density = "standard"
    for d in ("lean", "standard", "rich"):
        if f"--{d}" in argv:
            density = d
            argv.remove(f"--{d}")
    text = open(argv[0], encoding="utf-8").read()
    sents = sentences(text)
    if not sents:
        print("# counts — no sentences found"); return 0
    lens = [len(s.split()) for s in sents]
    lo, hi = BANDS[density]
    avg = sum(lens) / len(lens)
    over_r = [l for l in lens if l > ROUTINE_CAP]
    over_a = [l for l in lens if l > ABS_CAP]

    # band-runs: ≥4 consecutive within a 5-word band
    runs, run = [], 1
    for i in range(1, len(lens)):
        if abs(lens[i] - lens[i - 1]) <= 5:
            run += 1
        else:
            if run >= 4:
                runs.append((i - run + 1, run))
            run = 1
    if run >= 4:
        runs.append((len(lens) - run + 1, run))

    # paragraphs: blank-line split of non-header, non-table lines
    paras = [p for p in re.split(r"\n\s*\n", text)
             if p.strip() and not p.lstrip().startswith(("#", "|", ">"))]
    plens = [len(sentences(p)) for p in paras]
    long_paras = sum(1 for p in plens if p > 4)

    print(f"# counts — {argv[0]} (density: {density})")
    print(f"sentences: {len(sents)} · avg len: {avg:.1f}w "
          f"(band {lo}–{hi}) · max: {max(lens)}w")
    print(f"over routine cap ({ROUTINE_CAP}w): {len(over_r)} "
          f"· over absolute cap ({ABS_CAP}w): {len(over_a)}")
    in_band = lo <= avg <= hi
    print(f"band check: {'PASS' if in_band else 'FAIL — avg '
          f'{avg:.1f}w outside {lo}–{hi}'}")
    print(f"band-runs (≥4 in ~5w band): {len(runs)} {runs[:5]}")
    print(f"paragraphs: {len(paras)} · >4-sentence paras: {long_paras}")
    print("approx-fields: SV-gap, clause-nesting — need parse "
          "beyond arithmetic; run the cold-reader probe for those "
          "(never fake-counted)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
