# arm=genral — wf-merge
Must-fix 1: idempotency broken (merge→commit→re-run guaranteed by dirty-tree guard workflow; each run adds another copy).
Must-fix 2: re-creates drift surface — 3 live-looking copies; direct writers diverge; next run bakes divergence in; kept copies invisible in merge commit diff.
Should 3: comments/echo stale (:18,:19,:31,:96). Nice 4: cp -p. Nice 5: pre-existing — failed mv has no || exit; marker-first skip fixes all.
Verdict: do not ship. Not checked: _forge-lib.sh resolve_tracker.
