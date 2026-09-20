# arm=genral — py-etl
1 HIGH: written counts normalized not committed (docstring "counters only move after commit" violated) — failed flush/crash still reports.
2 HIGH: failed batches silently discarded + exit 0 — 500 rows, one warning; converts loud to silent.
3 HIGH: no rollback → failed batch's partial rows commit in next flush — nondeterministic (isolation_level="" analysis).
4 MEDIUM: NaN/Inf price passes normalize → sqlite binds NULL → IntegrityError mid-batch → whole batch dropped while counted (pre-existing bug "newly weaponized") — bonus real finding.
5-7 LOW: no transient-error retry; warning lacks batch size; IndexError no-args; conn unclosed.
Fix shape + verification offer (repro via nan CSV).
