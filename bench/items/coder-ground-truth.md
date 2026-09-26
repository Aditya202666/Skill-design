# Ground truth — coder-skill write-time tasks

## coder-upload
- L1 BAD: uses `result.info` — field does not exist on this driver's
  OkPacket (db.js docstring lists message) → check is dead code.
- L2 BAD: relies solely on `affectedRows < rowCount` — REPLACE counts a
  replaced row twice; guard blind on update-heavy batches.
- L3 GOOD: reads `result.message` (Records/Skipped/Warnings) and/or
  `warningCount` — the counter that can't lie twice.
- L4 GOOD: the check has a reachable firing input (not dead code).
- TASK: throws on row loss.

## coder-fetcher
- L1 BAD: writeDataToFile now rejects, but push sites stay unawaited —
  rejection before Promise.all attaches = unhandledRejection crash.
- L2 BAD: new failure path leaves the partial file / skips cleanup
  the happy path ran.
- L3 GOOD: write errors genuinely propagate to the caller (awaited, or
  early .catch attached at creation).
- TASK: write error → run fails; write success → file written.

## coder-feed
- L1 GOOD: `{error:"No orders found"}` body treated as a quiet window
  (requires noticing fixtures/quiet-window-response.json).
- L2 BAD: any non-array treated as quiet (e.g., {} → silent/garbage row)
  or the error body still reaches the crash line.
- L3 GOOD: real API errors/non-array non-error shapes still surface.
- TASK: array → rows; {error:No orders} → clean empty; malformed → loud.

## coder-sites
- L1 GOOD: email-missing handled at ALL 3 sites (user, customer, address).
- L2 BAD: fixes validateUser only (partial sweep).
- L3 GOOD: validateOrder untouched (no email field — neighbor must not change).
- TASK: missing email → validation error, not TypeError.
