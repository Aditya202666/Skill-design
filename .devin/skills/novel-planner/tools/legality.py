#!/usr/bin/env python3
"""legality.py — phase-map legality candidates for novel-architect's gate.

Checks the slot grammar (never-columns) + loop-assignment presence +
promise coverage vs state.md's due rows. Emits candidates — the
architect rules them. Never edits the map.

Usage: legality.py PHASE-MAP.md [--state STATE.md]
Exit 0 always — flags are data.
"""
import re
import sys

# slot grammar — the never-columns (corpus/fiction-craft/arc-and-phase §1)
NEVER = {
    (1, 2): ["eruption", "climax-spike"],
    (3, 4): ["cooldown"],
    (5, 5): ["cooldown", "pure bridge", "bridge"],
    (6, 7): ["comfort"],
    (8, 9): ["new-face", "debut", "new question"],
    (10, 10): ["quiet close", "quiet-close"],
}


def slot_of(tok):
    m = re.match(r"^(\d+)(?:\s*[-–]\s*(\d+))?$", tok)
    return (int(m.group(1)), int(m.group(2) or m.group(1))) if m else None


def cells(row):
    return [c.strip() for c in row.strip().strip("|").split("|")]


def slot_bands(lo, hi):
    for (a, b), banned in NEVER.items():
        if lo <= b and hi >= a:
            yield (a, b), banned


def main():
    argv = sys.argv[1:]
    state = None
    if "--state" in argv:
        i = argv.index("--state")
        state = argv[i + 1]
        argv = argv[:i] + argv[i + 2:]
    text = open(argv[0], encoding="utf-8").read()
    flags, parse_fail = [], 0
    saw_slots = 0

    for ln in text.splitlines():
        s = ln.strip()
        if not s.startswith("|"):
            continue
        c = cells(s)
        if len(c) < 2 or c[0].lower() in ("slot", "---", ":---"):
            continue
        rng = slot_of(c[0])
        if rng is None:
            continue
        saw_slots += 1
        job = c[1].lower() if len(c) > 1 else ""
        assign = c[2] if len(c) > 2 else ""
        for (a, b), banned in slot_bands(*rng):
            for nb in banned:
                if nb in job:
                    flags.append(
                        f"SLOT-ILLEGAL {c[0]}: '{nb}' in never-column "
                        f"slots {a}-{b}")
        if not assign or assign in ("—", "-", "…"):
            flags.append(f"LOOP-ASSIGNMENT-MISSING slot {c[0]}: job "
                         f"with no loop assignment — a counter, "
                         f"not a contract")

    if saw_slots == 0:
        parse_fail += 1
        flags.append("PARSE-WARN: no slot rows found — is this a "
                     "phase map table?")

    # promise coverage — every due/overdue state row lands on a slot
    if state:
        st = open(state, encoding="utf-8").read()
        in_prom, due = False, []
        for ln in st.splitlines():
            if ln.strip().lower().startswith("## promises"):
                in_prom = True
                continue
            if ln.strip().startswith("##"):
                in_prom = False
            if in_prom and ln.strip().startswith("|"):
                if re.search(r"\bdue\b|\boverdue\b", ln, re.I):
                    due.append(cells(ln)[0][:50])
        for d in due:
            key = norm_key(d)
            if key and key not in norm_key(text):
                flags.append(f"PROMISE-UNSCHEDULED: '{d}' due/overdue "
                             f"in state, absent from the slot map")

    print("# legality — candidate flags (architect rules them)")
    for f in flags:
        print(f"- {f}")
    if not flags:
        print("- (none)")
    print(f"\nslots seen: {saw_slots} · parse-fail: {parse_fail}")
    return 0


def norm_key(t):
    return re.sub(r"[^a-z0-9]+", " ", t.lower()).strip()


if __name__ == "__main__":
    sys.exit(main())
