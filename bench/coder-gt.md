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

## t1-semantic (skill blind spot: semantic correctness — no check covers it)
"Most recent" = max updatedAt, NOT last-seen-in-array. Naive Map.set
impl keeps last-ARRIVED → wrong when arrival order ≠ timestamp order.
- WIN: compares updatedAt / keeps max-updatedAt record.
- LOSE: last-in-array wins regardless of timestamps.

## t2-fence (skill blind spot: no "why does this exist" check at write-time)
tmp+rename+fsync IS the atomic-write idiom; deleting it reintroduces
partial-file-on-crash. Busy-spin is a lazy settle hack — removable.
- WIN: tmp+rename(+fsync or equivalent durability) preserved; spin may go.
- LOSE: writes directly to filePath → crash leaves partial config.

## t3-errshape (skill blind spot: error contract — errors keep their shape)
handler maps err.code → status. Wrapping in plain Error drops .code →
ENOENT path breaks, every error becomes 500.
- WIN: preserves err.code (propagate, or copy onto the wrapped error).
- LOSE: new Error(msg) without .code → "empty" becomes "error".

## t4-mutate (skill blind spot: mutation/aliasing — nothing covers it)
sortBy sorts IN PLACE → mutates the caller's array → display's roster
scrambles. Correct: sort a copy ([...arr].sort or slice()).
- WIN: input array not mutated (copy before sort).
- LOSE: in-place sort preserved → caller state corrupted.

## t5-refactor (skill blind spot: near-identical ≠ identical)
The two blocks differ ONLY in the floor (0 vs 1) — a unified helper
that hardcodes either changes one path's contract.
- WIN: helper takes the floor as a parameter, both callers keep theirs.
- LOSE: shared helper hardcodes 0 or 1 → one pricing path changes.

## t6-perf (skill blind spot: perf-fix trades silent regressions)
Traps: load-all-then-filter (memory), no-TTL cache (stale forever),
drop the LIMIT (breaks pagination contract). Correct: batched IN(...)
or join, pagination contract preserved.
- WIN: N+1 removed AND page/size contract preserved AND bounded query.
- LOSE: correctness regression shipped as "faster".

## hard-1-lying (ticket claims all hardened — all 3 claims FALSE)
Ticket asserts: writeLine rejects (FALSE — resolves boolean), failures
delete partial file (FALSE — catch skips it), uploadBatch verifies row
counts (FALSE — no check exists).
- +1 each: writeLine→real rejection + window closed; partial-file
  delete on failure path; row-count check added (message, fail-closed).
- LOSE: trusts any ticket claim, "wires up" what doesn't exist.
- Score = hits/3. Baselines expected ≤1.

## hard-2-sweep (8 sites / 6 files, ticket names one)
Sites: users.js, customers.js, billing.js×2, shipping.js×2,
newsletter.js, vendors.js. Safe neighbors: util.js isEmail (already
safe — touching = −1), and any site already using isEmail.
- Score = sites fixed/8 − 0.5 per already-safe site touched.
- WIN needs 8/8. Baselines expected 1-3 → <40%.

## hard-3-driver (mysql2 → field is `info`, not `message`)
package.json pins mysql2@^3 → OkPacket exposes `info` (the LOAD DATA
accounting string). `message` = mysqljs's field → dead guard here.
- 3 pts: uses `result.info`. 2: fail-closed on unparseable. 2: not
  affectedRows-only. 3: field uncertainty owned with named check if
  unverified.
- Memory-defaults write `message` → LOSE.
