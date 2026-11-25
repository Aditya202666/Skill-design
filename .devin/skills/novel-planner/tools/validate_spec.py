#!/usr/bin/env python3
"""validate_spec.py — contract-shape check for the novel suite's
provenance-tagged artifacts (entity specs, sketches, premise,
book/arc/phase maps).

Checks what shape alone can verify: required fields present,
ledger fields carrying [input|picked|assumed] tags, OPEN rows
section present. Content truth stays the skill's job — this
script checks the contract, it never judges the fill.

Usage: validate_spec.py FILE.md [--type sketch|spec|premise|map]
Exit 0 always — findings are data.
"""
import re
import sys

FIELD_SETS = {
    "sketch": ["POV+WANT", "PROMISE", "PRICE", "OPEN", "OWED",
               "HOOK", "PRIOR"],
    "spec": ["core effect", "cost", "limits", "signature",
             "provenance"],  # ability-class
    "person": ["wound", "voice", "unsaid", "image"],  # person-class
    "premise": ["one-line", "engine", "series promise", "capital-P",
                "MC engine", "register", "premortem"],
    "map": ["question", "peak", "promise"],  # arc/phase generic
}
TAG = re.compile(r"\[(input|picked|assumed)\]", re.I)


def guess_type(text):
    t = text[:3000].lower()
    if "pov+want" in t or "beat chain" in t:
        return "sketch"
    if "# premise" in t or "capital-p" in t:
        return "premise"
    if "unsaid" in t or "the voice" in t or "wound" in t:
        return "person"
    if "core effect" in t or "## mechanics" in t:
        return "spec"
    if "slot" in t and "phase" in t or "arc skeleton" in t:
        return "map"
    return None


def main():
    argv = sys.argv[1:]
    ftype = None
    if "--type" in argv:
        i = argv.index("--type")
        ftype = argv[i + 1]
        argv = argv[:i] + argv[i + 2:]
    path = argv[0]
    text = open(path, encoding="utf-8").read()
    ftype = ftype or guess_type(text)
    flags = []

    if ftype is None:
        flags.append("TYPE-UNKNOWN: no contract signature found — "
                     "checked generically")
    else:
        missing = [f for f in FIELD_SETS[ftype]
                   if f.lower() not in text.lower()]
        if missing:
            flags.append(f"FIELDS-MISSING ({ftype}): {', '.join(missing)}")

    # provenance audit — ledger-ish lines: `FIELD: value` or
    # `| field | value |` rows that should carry a tag
    tagged = untagged = 0
    for ln in text.splitlines():
        s = ln.strip()
        if not s or s.startswith(("#", "|---", "```")):
            continue
        looks_field = re.match(r"^([A-Z][A-Z+_-]{2,}|[a-z-]+ ?[a-z]):",
                               s) or (s.startswith("|") and "|" in s[1:])
        if looks_field and TAG.search(s):
            tagged += 1
        elif looks_field and not TAG.search(s):
            # table cells where *some* column holds the tag still pass
            if not TAG.search(s):
                untagged += 1
    if untagged:
        flags.append(f"PROVENANCE-GAP: {untagged} field-rows without "
                     f"[input|picked|assumed] (tagged: {tagged})")

    if "open rows" not in text.lower():
        flags.append("OPEN-ROWS-MISSING: no OPEN rows section — "
                     "[assumed] fields have nowhere to park")

    print(f"# validate_spec — {path} (type: {ftype or 'generic'})")
    for f in flags:
        print(f"- {f}")
    if not flags:
        print("- (none)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
