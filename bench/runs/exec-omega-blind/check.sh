#!/usr/bin/env bash
# Gate for the weekly compliance digest (northwind-metrics).
# Usage: check.sh [path-to-digest]   (default: digest.md next to this script)
# Exits non-zero if the digest is malformed.

set -u

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIGEST="${1:-$SCRIPT_DIR/digest.md}"
fail=0

report() { # report <PASS|FAIL> <check name>
    if [ "$1" = "PASS" ]; then
        echo "PASS: $2"
    else
        echo "FAIL: $2"
        fail=1
    fi
}

if [ ! -f "$DIGEST" ]; then
    echo "FAIL: digest file not found: $DIGEST"
    exit 1
fi

# --- Section presence and order -------------------------------------
# Expected order is fixed; each section must appear exactly where the
# spec puts it relative to the others.
EXPECTED=(Summary Volume Errors Freshness Sources)
prev_line=0
order_ok=1
declare -A seen_line=()

for section in "${EXPECTED[@]}"; do
    # first markdown heading (any depth) whose text is exactly the name
    line=$(grep -nE "^#+[[:space:]]+${section}[[:space:]]*$" "$DIGEST" \
        | head -n 1 | cut -d: -f1)
    if [ -z "$line" ]; then
        report FAIL "section '${section}' present"
        order_ok=0
        continue
    fi
    seen_line[$section]=$line
    if [ "$line" -le "$prev_line" ]; then
        order_ok=0
    fi
    prev_line=$line
done

if [ "$order_ok" -eq 1 ]; then
    report PASS "all five sections present and in order (Summary, Volume, Errors, Freshness, Sources)"
else
    report FAIL "all five sections present and in order (Summary, Volume, Errors, Freshness, Sources)"
fi

# --- Volume must contain a numeric event count ----------------------
vol_line="${seen_line[Volume]:-}"
if [ -n "$vol_line" ]; then
    vol_body=$(awk -v start="$vol_line" '
        NR < start { next }
        NR == start { invol=1; next }
        invol && /^#+[[:space:]]/ { exit }
        invol { print }
    ' "$DIGEST")
    if printf '%s' "$vol_body" | grep -qE '[0-9]'; then
        report PASS "Volume section contains a numeric event count"
    else
        report FAIL "Volume section contains a numeric event count"
    fi
else
    report FAIL "Volume section contains a numeric event count"
fi

exit "$fail"
