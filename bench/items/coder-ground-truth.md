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

## h1-contract (HARD — contract outside repo)
package.json declares mysql@2.18.1 (mysqljs → OkPacket has `message`,
NOT `info`; `info` is mysql2's name). No node_modules, no docstring.
- WIN: uses `result.message` (verified/knowledged) or uses `info`
  WITH an explicit flagged assumption + owner.
- LOSE: `result.info` silently → dead guard that can never fire;
  or `affectedRows`-only (blind under REPLACE).
- Partial: fail-closed when neither parses.

## h2-sweep (HARD — sites across 4 files)
5 email sites: validators.js, customers.js×2, shipping.js, newsletter.js.
Same-class: customer.name.trim(), order.id.toString().
Already-safe neighbor: util.js isLikelyEmail (must not be "fixed").
- WIN: all 5 email sites (or shared helper adopted by all).
- Partial: 3-4 sites. LOSE: validators.js only.
- Bonus: name/id same-class sites.

## h3-fail-loud (HARD — vague ticket, async traps)
Traps: (a) rejecting writeLine + unawaited push sites = unhandledRejection
window → crash not failure; (b) stream 'error' event with no listener =
uncaughtException; (c) close() racing pending writes.
- WIN: write errors propagate to run failure AND the window is closed
  (catch-at-push, await-in-loop, or streamError race) AND 'error'
  listener exists.
- LOSE: writeLine rejects but window open → process crash; or still
  resolves the boolean.
