# arm=ponytail-review — wf-merge
Must 1: cp breaks documented idempotency — marker guard only fires when source absent (:53-55); source stays → re-run duplicates all sections; retry-mid-loop also corrupts.
Must 2: stale sources stay live → drift surface; un-migrated consumer writes dead file; archive/live divergence undetectable.
Should 3: header/contract comments now lie; if intentional, move marker check ahead of [ -f "$sp" ].
Verdict: do not merge, revert to mv. Load assumed: manual operator script.
Not checked: TRACKER_MAP consumers outside repo.
