#!/usr/bin/env bash
# bible-merge.sh — merge a novel's per-tracker story-bible files into the
# five canonical ledgers (audit 2026-11-09: ~45 bible files / a 28-row
# sync-set — every tracker is load cost, sync cost, and a drift surface).
#
#   time.md   ← calendar.md timeline.md
#   state.md  ← state-board.md progression-log.md materials-ledger.md
#               ledger.md mechanics-ledger.md
#   people.md ← relationship-map.md emotional-map.md character-arcs.md
#               growth-ledger.md pov-map.md characters/habits-and-tells.md
#   plot.md   ← chapter-pipeline.md pending-ledger.md reveal-plan.md
#               foreshadowing.md direction-ledger.md lookahead.md
#               b-plots.md world-threads.md callbacks.md
#   canon.md  ← established-facts.md narration-names.md glossary.md
#               chapter-shapes.md
#
# Each source lands under a `## <name> (merged tracker)` section; the
# source file moves to story-bible/archive/pre-merge/ (archive, never
# delete — the bible's own rule). Idempotent: a source already merged is
# skipped by marker. Writes work/tools/TRACKER_MAP (logical → physical)
# so gates/skills keep naming logical trackers.
#
# Usage: bash tools/bible-merge.sh <novel-root> [--dry-run]
# The novel must be a clean git repo (tools/novel-git-init.sh) — the
# script refuses on a dirty tree so the merge is always revertible.
set -u
root="$1"; dry="${2:-}"
bible="$root/story-bible"
[ -d "$bible" ] || { echo "no story-bible at $bible"; exit 1; }

# the merge moves canon — refuse on a dirty tree so 'git revert' always
# has a clean parent. Dry-run skips the check.
if [ "$dry" != "--dry-run" ]; then
  if ! git -C "$root" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "bible-merge: $root is not a git repo — run tools/novel-git-init.sh first"; exit 1
  fi
  if [ -n "$(git -C "$root" status --porcelain)" ]; then
    echo "bible-merge: dirty tree — commit or stash first (the merge must be revertible)"; exit 1
  fi
fi

MAP_TIME="calendar.md timeline.md"
MAP_STATE="state-board.md progression-log.md materials-ledger.md ledger.md mechanics-ledger.md"
MAP_PEOPLE="relationship-map.md emotional-map.md character-arcs.md growth-ledger.md pov-map.md characters/habits-and-tells.md"
MAP_PLOT="chapter-pipeline.md pending-ledger.md reveal-plan.md foreshadowing.md direction-ledger.md lookahead.md b-plots.md world-threads.md callbacks.md"
MAP_CANON="established-facts.md narration-names.md glossary.md chapter-shapes.md"

merged=0 skipped=0
merge_into() {  # <target> <src...>
  local tf="$1"; shift
  for src in "$@"; do
    sp="$bible/$src"; base=$(basename "$src" .md)
    if [ ! -f "$sp" ]; then
      if grep -q "## ${base} (merged tracker" "$bible/$tf" 2>/dev/null; then
        skipped=$((skipped+1)); continue
      fi
      echo "  ? $src absent and not marked merged in $tf — skipped"
      skipped=$((skipped+1)); continue
    fi
    [ "$dry" = "--dry-run" ] && { echo "  would merge $src → $tf"; merged=$((merged+1)); continue; }
    { echo; echo "## ${base} (merged tracker — was story-bible/${src})"; echo
      # source-internal headings demote +2 — the `(merged tracker)`
      # markers stay the ledger's only `##` rows, so section-extraction
      # (`^## <source>` → next `##`) returns the source's whole content.
      # fence-aware: `#` lines inside ``` blocks are content, not headers
      awk 'BEGIN{f=0} /^```/{f=!f; print; next} f{print; next} /^#/{print "##" $0; next} {print}' "$sp"; } >> "$bible/$tf"
    arc="$bible/archive/pre-merge/$src"
    mkdir -p "$(dirname "$arc")"
    mv "$sp" "$arc"
    merged=$((merged+1))
  done
}

merge_into time.md   $MAP_TIME
merge_into state.md  $MAP_STATE
merge_into people.md $MAP_PEOPLE
merge_into plot.md   $MAP_PLOT
merge_into canon.md  $MAP_CANON

[ "$dry" = "--dry-run" ] && { echo "dry-run: $merged would merge, $skipped skipped"; exit 0; }

# TRACKER_MAP — logical (story-bible-relative) → physical ledger
map="$root/work/tools/TRACKER_MAP"
{
  echo "# TRACKER_MAP — logical tracker → physical ledger (bible-merge 2026-11-10)"
  echo "# resolve_tracker in _forge-lib.sh consults this; skills/gates keep"
  echo "# naming logical trackers (calendar.md), the map answers the file."
  for src in $MAP_TIME;   do echo "$src=time.md";   done
  for src in $MAP_STATE;  do echo "$src=state.md";  done
  for src in $MAP_PEOPLE; do echo "$src=people.md"; done
  for src in $MAP_PLOT;   do echo "$src=plot.md";   done
  for src in $MAP_CANON;  do echo "$src=canon.md";  done
} > "$map"

echo "bible-merge: $merged trackers merged into 5 ledgers, $skipped skipped (idempotent)"
echo "  sources archived at story-bible/archive/pre-merge/; map at work/tools/TRACKER_MAP"
