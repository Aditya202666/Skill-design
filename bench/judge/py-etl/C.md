# arm=ponytail-review

What this change does: `flush()` now catches `sqlite3.Error`, logs a warning, and continues instead of crashing. The `written` counter is incremented when a row is normalized and buffered, instead of after the batch containing it commits.
Load assumed: single operator/cron vs local sqlite. The printed line is the reconciliation record — docstring: "counters only move after the batch that wrote them commits."

### Must fix
1. **`written` now counts rows that were never committed.** `written += 1` inside normalize try; fires when buffered not after commit. Docstring contract broken. DB locked/disk full → flush catches, drops batch, report still prints `etl: 5000 written` while DB got 4500. Previously crash+loud. Fix: revert to `written += len(batch)` after successful flush; `flush()` return True/False.
2. **`flush()` swallows `sqlite3.Error` and the run exits 0.** Failed batch = silent data loss; 500 rows dropped, one warning line, exit 0 — cron sees success. Fix: try/except + `conn.rollback()` + `return False`, count `failed`, print failed; or exit 1 when failed>0; else delete the try.
3. **No `conn.rollback()` after failed `executemany` — partial batches commit later.** First 299 of 500 stay pending; next batch's commit commits them too — nondeterministic partial write depending on error position. Fix: `conn.rollback()` in except.

### Should fix
4. No test for the new failure path — one named test (fail executemany, assert counts+exit) would catch 1&3.

### Nice to have
5. Warning doesn't say how many rows lost — `len(batch)` in the log.

**Verdict:** Do not ship — converts loud crash into silent data loss + unreliable reconciliation report.
**Lean:** revert `written += 1`; smallest correct = try/except+rollback+return False.
**Not checked:** no runtime; sqlite default isolation behavior assumed stable.
