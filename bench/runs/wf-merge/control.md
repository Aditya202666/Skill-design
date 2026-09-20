# arm=control — wf-merge
1 BUG high: idempotency broken — marker check only when source absent (:53-56); cp keeps source → every re-run duplicates all 28 sections; contract :19,:95 violated.
2 BUG high: merge no longer merges — sources stay live, drift surface; TRACKER_MAP consumers diverge; file count goes up.
3 low: docs contradict behavior (:18 "moves").
4 minor: cp without -p loses mtime/mode.
Rec: revert to mv, or marker-check-before-append.
