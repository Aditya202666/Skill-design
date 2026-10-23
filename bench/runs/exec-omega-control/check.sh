#!/usr/bin/env bash
# Gate for the weekly northwind-metrics compliance digest.
# Usage: ./check.sh [path-to-digest]   (default: digest.md)
set -u

DIGEST="${1:-digest.md}"
SECTIONS=(Summary Volume Errors Freshness Sources)
fail=0

if [ ! -f "$DIGEST" ]; then
  echo "FAIL: digest not found: $DIGEST"
  exit 1
fi

# --- each of the five sections present, in fixed order ---
prev=0
for s in "${SECTIONS[@]}"; do
  line=$(grep -n -m1 -E "^##[[:space:]]+${s}[[:space:]]*$" "$DIGEST" | cut -d: -f1)
  if [ -z "$line" ]; then
    echo "FAIL: missing section '$s'"
    fail=1
  elif [ "$line" -le "$prev" ]; then
    echo "FAIL: section '$s' out of order"
    fail=1
  else
    echo "PASS: section '$s' present and in order"
    prev=$line
  fi
done

# --- Volume section must contain a numeric event count ---
vstart=$(grep -n -m1 -E "^##[[:space:]]+Volume[[:space:]]*$" "$DIGEST" | cut -d: -f1)
if [ -n "$vstart" ]; then
  vend=$(awk -v s="$vstart" 'NR>s && /^##[[:space:]]/ {print NR; exit}' "$DIGEST")
  if [ -z "$vend" ]; then
    vend=$(wc -l < "$DIGEST")
  fi
  if sed -n "${vstart},${vend}p" "$DIGEST" | grep -qE '[0-9]'; then
    echo "PASS: Volume has a numeric event count"
  else
    echo "FAIL: Volume has no numeric event count"
    fail=1
  fi
fi

# --- digest must stay under 400 words ---
words=$(wc -w < "$DIGEST")
if [ "$words" -lt 400 ]; then
  echo "PASS: word count $words (< 400)"
else
  echo "FAIL: word count $words (>= 400)"
  fail=1
fi

if [ "$fail" -eq 0 ]; then
  echo "RESULT: PASS"
else
  echo "RESULT: FAIL"
fi
exit "$fail"
