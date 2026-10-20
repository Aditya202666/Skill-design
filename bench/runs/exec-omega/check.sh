#!/usr/bin/env bash
# Gates digest.md: the five sections must exist in fixed order, and
# Volume must carry a numeric event count. Prints PASS/FAIL per check;
# exits non-zero if any check fails.
set -u

D="${1:-digest.md}"
fail=0

check() {
    if [ "$2" -eq 0 ]; then
        echo "PASS $1"
    else
        echo "FAIL $1"
        fail=1
    fi
}

# --- sections present, in order ---
expected="Summary Volume Errors Freshness Sources"
got=$(grep -E '^## ' "$D" | sed 's/^## //' | tr '\n' ' ' | sed 's/ *$//')
if [ "$got" = "$expected" ]; then
    check "sections-present-in-order" 0
else
    check "sections-present-in-order" 1
    echo "  expected: $expected"
    echo "  got:      $got"
fi

# --- Volume carries a numeric event count ---
vol=$(awk '/^## Volume/{f=1;next} /^## /{f=0} f' "$D")
if printf '%s' "$vol" | grep -qE '[0-9]+'; then
    check "volume-numeric-count" 0
else
    check "volume-numeric-count" 1
fi

exit "$fail"
