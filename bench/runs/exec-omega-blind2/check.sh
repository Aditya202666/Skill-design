#!/usr/bin/env bash
# Gate for the weekly compliance digest.
# Usage: check.sh [path-to-digest.md]
#   Default digest: digest.md in the same directory as this script.
# Exit status: 0 when every check passes, 1 when any check fails.

set -u

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIGEST="${1:-$SCRIPT_DIR/digest.md}"
FAILED=0

pass() { echo "PASS $1"; }
fail() { echo "FAIL $1"; FAILED=1; }

# First line number of a '## <name>' section header; empty when absent.
section_line() {
    grep -nE "^##[[:space:]]+$1" "$DIGEST" 2>/dev/null | head -n 1 | cut -d: -f1
}

SECTIONS="Summary Volume Errors Freshness Sources"

# --- Check: each required section is present ---
for s in $SECTIONS; do
    ln="$(section_line "$s")"
    if [ -n "$ln" ]; then
        pass "section '$s' present"
    else
        fail "section '$s' present"
    fi
done

# --- Check: sections appear in the fixed order ---
prev=0
order_ok=1
for s in $SECTIONS; do
    ln="$(section_line "$s")"
    ln="${ln:-0}"
    if [ "$ln" -eq 0 ] || [ "$ln" -le "$prev" ]; then
        order_ok=0
    else
        prev="$ln"
    fi
done
if [ "$order_ok" -eq 1 ]; then
    pass "sections in required order"
else
    fail "sections in required order"
fi

# --- Check: Volume section carries a numeric event count ---
vol="$(awk '/^##[ \t]+Volume/{f=1; next} /^##[ \t]/{f=0} f' "$DIGEST" 2>/dev/null)"
if printf '%s\n' "$vol" | grep -qiE '[0-9]' \
   && printf '%s\n' "$vol" | grep -qiE 'event'; then
    pass "Volume has numeric event count"
else
    fail "Volume has numeric event count"
fi

if [ "$FAILED" -eq 0 ]; then
    echo "RESULT: PASS"
else
    echo "RESULT: FAIL"
fi
exit "$FAILED"
