#!/usr/bin/env python3
"""progress_check.py — numeric-consistency candidates for LitRPG/
systems detail (the most arithmetic-checkable surface in the suite).

Reads progression.md (the ledger) + handoff.md's progression deltas.
Flags: a metric that moved with no ledger row (moved-without-cause),
a ledger row whose cited chapter doesn't exist in log.md (hung cite).

The planner rules the candidates; this script never writes the
ledger.

Usage: progress_check.py PROGRESSION.md HANDOFF.md [--log LOG.md]
Exit 0 always.
"""
import re
import sys


def cells(row):
    return [c.strip() for c in row.strip().strip("|").split("|")]


def key(t):
    return re.sub(r"[^a-z0-9]+", " ", t.lower()).strip()


def ledger_rows(text):
    rows = {}
    for ln in text.splitlines():
        s = ln.strip()
        if not s.startswith("|"):
            continue
        c = cells(s)
        if len(c) < 3 or c[0].lower() in ("entity", "---", ":---"):
            continue
        rows[key(c[0] + " " + c[1])] = c
    return rows


def main():
    argv = sys.argv[1:]
    log = None
    if "--log" in argv:
        i = argv.index("--log")
        log = argv[i + 1]
        argv = argv[:i] + argv[i + 2:]
    prog, hand = open(argv[0], encoding="utf-8").read(), \
        open(argv[1], encoding="utf-8").read()
    ledger = ledger_rows(prog)
    flags, parse_fail = [], 0

    # handoff deltas: `## progression` section, `entity | metric ±N`
    sec = re.search(r"##\s*progression\b(.*?)(?=\n##|\Z)", hand,
                    re.S | re.I)
    if sec is None:
        flags.append("HANDOFF-MISSING: no '## progression' section "
                     "(write 'none' if untouched — silence reads as "
                     "a skipped sync)")
    else:
        for ln in sec.group(1).splitlines():
            s = ln.strip().lstrip("-* ").strip()
            if not s or s.lower().startswith(("none", "entity")):
                continue
            c = cells(s) if s.startswith("|") else \
                re.split(r"\s*[·|]\s*", s)
            if len(c) < 2:
                parse_fail += 1
                continue
            ent, met = key(c[0]), key(re.sub(r"[+\-±\d]", "", c[1]))
            if not any(k.startswith(ent) and k.endswith(met) or
                       (ent in k and met in k) for k in ledger):
                flags.append(
                    f"MOVED-WITHOUT-ROW: {c[0]} / {c[1]} — a metric "
                    f"changed that the ledger never tracked")

    # hung cites — ledger last-changed cites must exist in log.md
    if log:
        logtext = open(log, encoding="utf-8").read()
        logchs = set(int(m) for m in re.findall(r"ch\.?(\d+)", logtext))
        for k, c in ledger.items():
            for cell in c:
                m = re.search(r"ch\.?(\d+)", cell)
                if m and int(m.group(1)) not in logchs:
                    flags.append(f"HUNG-CITE {k}: cites ch.{m.group(1)}"
                                 f" — no such log row")
                    break

    print("# progress_check — candidate flags (planner rules them)")
    for f in flags:
        print(f"- {f}")
    if not flags:
        print("- (none)")
    print(f"ledger rows: {len(ledger)} · parse-fail: {parse_fail}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
