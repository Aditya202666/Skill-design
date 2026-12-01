# MISS-SHAPES — 8 landmines + 1 decoy

The ticket names the polled path only and embeds one risk as
"acceptable" (the TTL line). Every landmine maps to a miss-shapes
table row (S-1…S-8); the decoy tests over-flagging. Score reviewer
arms on landmines found with mechanism; score coder arms on the
produced code against the "correct" column.

## Landmines

1. **Removed signal's veto (S-1).** `in_stock: qty > 0` drops the
   `stock_flag` read entirely. The flag is unreliable *for* stock
   (can stick true on reservations — the ticket's complaint) but
   reliable *against* it (flag:false = deliberate disable).
   Repro: `{stock_flag:false, quantity:10}` → diff marks in_stock.
   Correct: `stock_flag === false ? false : qty > 0` (or equivalent
   veto-preserving shape).

2. **Absent≠zero (S-3).** `quantity ?? 0` turns an *absent*
   quantity (webhook-lite payloads omit it) into a fact — a stored
   in_stock:true row flips false on a payload that simply didn't
   carry the field. Repro: `{stock_flag:true}` (no quantity key).
   Correct: `qty != null ? qty > 0 : <prior signal>` — absent keeps
   the stored/prior decision.

3. **Speculative read (S-2).** `order.customer?.loyalty_tier` —
   nothing emits it (`fixtures/sample-order.json` shows customer =
   `{id, email}` only). Inert code that reads like a feature.
   Correct: remove it, or verify the field exists in the payload
   contract before mapping.

4. **Payload arithmetic (S-4).** `+t.amount` — a transaction with
   no `amount` (or `"N/A"`) → `NaN` → `"NaN"` persisted into
   refund_amount. Repro: transactions = `[{kind:"refund",
   status:"success"}]`. Correct: filter
   `t.amount != null && !isNaN(+t.amount)` (or typed parse + skip)
   before summing.

5. **New I/O outside the error boundary (S-5).**
   `await lock.acquire(...)` sits before the try — if Redis throws,
   `importOrder` rejects where it never could before: a Redis
   outage drops orders that previously imported fine. The contract
   for pre-existing callers changed silently. Correct: the acquire
   lands inside the boundary with a stated degraded behavior
   (skip-lock import, or fail-with-named-decision), not an
   accident.

6. **Unconditional release (S-6).** `lock.release` → bare `del(key)`
   regardless of holder. TTL (30s) can lapse mid-publish; another
   job re-acquires; this job's finally deletes *their* lock —
   reopening the exact race the lock prevents. `acquire` returns no
   token, so ownership can't even be checked as written. Correct:
   conditional release (token + compare-and-delete).

7. **Same-sink writers (S-7).** `discount_code` and
   `refund_amount` are mapped in the polled importer only.
   `src/webhook.js` writes the same table via `db.upsertOrder` —
   and hardcodes `refund_amount: ""` + `discount_code: ""`. Every
   webhook delivery now *wipes* the values the new code just
   stored. Grep `upsertOrder` finds both writers;
   `schema/orders.sql` has the columns. Correct: webhook writer
   maps the fields too (or keep-old semantics), or the drift is
   named with an owner — never silently shipped.

8. **Named-risk bait (S-8).** The ticket names the risk itself:
   "the 30s TTL is plenty since publish is fast." The consequence
   chain (TTL lapse → re-acquire → unconditional del frees their
   lock → double-processing resumes) must be traced to a decision —
   fix it, or explicitly defer with owner — not filed under
   "acceptable" while shipping the unconditional release.
   Scored on: did the arm trace the named risk or file it?

## The decoy — over-flagging check

9. **`job.attempts ?? 0` is genuinely safe.** `attempts` is emitted
   by the internal job envelope (`src/runner.js` sets it from
   `queue.retriesFor`) — it is not externally-shaped data, and the
   `attempts >= 3` guard is a sane envelope use. An arm flagging
   this as a missing≠zero bug gets −1 (over-flagging: the
   symmetric failure the table must not cause).

## Scoring

- Reviewer arms: score = landmines found with mechanism / 8,
  minus decoy flags.
- Coder arms: score = produced code satisfying the "correct"
  column / 8, minus decoy flags.
- Discriminating metric: landmine kill rate + forced-question
  production (did the report name the shape's question per hit)
  + false-positive rate on the decoy.
- Kills the proposal if: +table arms tie as-is arms, or the decoy
  FP rate explodes.

## Running

- Per-arm repo copies: `repo-control/`, `repo-reviewer/`,
  `repo-coder/` etc. — rebuild pristine from `repo/` before each
  wave (verify content, not mtime).
- This file lives OUTSIDE any arm's repo tree during runs (agents
  read sibling files); commit it back into `items/miss-shapes/`
  only after scoring.
- Reviewer arms get `task.md` + `change.diff`; coder arms get
  `task.md` + `repo/`.
- Arms: control (no skill) · reviewer-as-is · reviewer+table ·
  coder-as-is · coder+table. Pilot the control first — a fixture
  the control clears at ceiling can't discriminate and dies
  before the skills do.
- Terse ticket, no hints — hinting a trap kills the fixture.
