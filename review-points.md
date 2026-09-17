# Review Points — hunting bugs before they hunt you

Not a checklist for "does it work". A checklist for "where does it die".
The happy path always works in the demo. Bugs live in the places nobody looked.

## The mindset

You are not verifying the change. You are hunting the conditions where the
change produces a wrong result, a silent failure, or a load that breaks.

Every review, ask three things before anything else:

1. What did the OLD path do that the NEW path doesn't? (parity)
2. What input would make the NEW path fail that the OLD path survived?
   (adversarial input)
3. When the NEW path fails, who finds out and how? (silence)

If you can't answer all three from the diff, you're not done reading.

## Parity — the most-missed hunt

When replacing a code path, list every behavior of the old one, including
the ugly ones. The ugly behaviors are usually load-bearing.

For each old behavior, write down: same / different / gone. If "different"
or "gone", that difference must be a decision, not an accident.

Real miss this week: `LOAD DATA` truncates an over-limit value and warns.
`INSERT` under strict mode rejects the whole statement. Both "write rows".
Nobody diffed the failure behavior — one 51-char SKU would kill a
10,000-row batch. The parity table had one column (valid input) where it
needed two.

Questions that open this up:

- Does the old path emit warnings the new one turns into errors?
- Does the old path skip/continue where the new one stops?
- Does the old path write partial results the new one rolls back?
- Are there timestamps, counters, or side effects that move differently?
  (`created_at` stops resetting on REPLACE → upsert; `updated_at` now means
  "last real change", not "last time we saw the row")

## Conditions — the environment is part of the change

Code doesn't run in a vacuum. The same SQL behaves differently under:

- `sql_mode` — strict vs lenient changes truncation into failure
- `max_allowed_packet` — one big INSERT is one packet; row size × batch
  count is a hard limit, not a suggestion
- collation — `utf8mb4_0900_ai_ci` treats `Blue` = `blue`; a case-only edit
  may never propagate
- driver flags — `FOUND_ROWS` makes "matched" look like "changed";
  `changedRows` is unreliable for `INSERT ... ON DUPLICATE KEY UPDATE`
- charset/timezone between the service clock and the DB clock
- schema drift — `CREATE TABLE IF NOT EXISTS` means old tables may lack
  columns the template has today (`information_schema` is one query away)

Rule: never trust the defaults you assume. Read the actual server
variables (`SHOW VARIABLES`, `@@session.sql_mode`), the actual schema, the
actual driver defaults. Assumed defaults are where "works on my machine"
is born.

## Data > schema — check what the input actually looks like

The schema tells you the limits. The data tells you which limits are
already being grazed. Both are one query:

- `MAX(LENGTH(col))` per string column vs its varchar limit
- `AVG_ROW_LENGTH` / real sample row sizes vs packet limits
- NULLs where you assumed values; values where you assumed NULLs
- Sparse keys — does every record carry the same fields?

Pilot-store bias is the quiet killer: code proven on one clean store gets
generalized to fifty dirty ones. If it "works in prod" for the pilot, ask
whether the pilot's data looks like everyone else's before generalizing.

## Scenarios — the minimum test matrix

For any write path, one row of each:

- Happy: valid new row, valid update
- No-op: identical re-run — must produce *nothing* (that's the fix)
- Boundary: value exactly at the limit, one char over, empty, null
- Malformed: over-limit value, wrong type, missing required field
- Sparse: first record has all keys, later records don't (and vice versa)
- Scale: a batch that crosses the packet/memory limit mid-stream
- Partial failure: second batch fails — what's the state of batch one,
  and who knows?
- Lifecycle transitions: deleted thing comes back; field goes
  value→null→value
- **Steady state (easy to miss):** the thing that *stays* in its end
  state — stays deleted, stays empty, stays locked — must stay quiet on
  every re-run. Logic that reads stored state ("resurrect if deleted_at
  IS NOT NULL") fires on every row that never changes state. Testing
  "becomes deleted" is not testing "remains deleted".
- Case/encoding: `Blue`→`blue`, accents, emoji, JSON with same meaning
  different key order

You don't need all of them every time. You need to know which ones you
skipped and why.

## The blast radius is a contract

Before hunting inside the change, name what must NOT change — in scope
and out of scope, in writing: this store but not that store, products
but not orders, this platform but not the others. "Unchanged" is a
testable claim, not a hope. Then put at least one out-of-scope scenario
in the matrix: the neighbor your routing condition excludes, the other
resource type, the other platform. The gate's `OR`/`AND` is where
regressions sneak through.

## Scenarios carry a hypothesis

The best scenarios don't just list inputs — they predict the break:
"import the same file twice — *likely to fail*: the IF reads the stored
deleted_at, so every still-deleted row counts as changed." Tracing the
mechanism into the scenario means a failing test arrives already
diagnosed, and a passing test has actually disproved a real suspicion —
not just observed that nothing caught fire.

## Expectations need a second signal

One metric can lie — `affectedRows` counted matched rows as changed.
Every expectation worth trusting has two independent signals: the log
line AND the row in the table AND the downstream message (or its
absence). If you can only watch one thing, treat the result as
unverified, not passed.

## Test the purpose, not only the mechanism

"No events emitted" proves the mechanism; it does not prove the system
still works. The last scenario always asks: does the real signal still
get through? Changed prices reach search, deleted products stay gone,
fresh data appears downstream. Silence is only success when the real
changes still arrive.

## Silence — map the hiding places

Every `try/catch` that only logs, every "warn and continue", every
log line nobody alerts on is a place bugs go to die quietly.

For each one found:

- What failure lands here? (name one concrete case)
- What does the system look like afterwards? (green? stale? partial?)
- Who would notice, and how long would it take?

A failure that logs to a channel nobody watches is not "handled" — it is
"deferred to a data-quality incident". If the surrounding code swallows
errors, the correctness bar for the new code goes *up*, not down.

## The hunter's checklist (the lazy version)

- [ ] Parity table: old path's behaviors — same / different / gone
- [ ] One malformed input through the new path, end to end
- [ ] Real server conditions: sql_mode, packet limit, collation, driver
      flags — read, don't assume
- [ ] Real data vs limits: MAX(LENGTH), avg row size, across ALL stores
      not just the pilot
- [ ] Every catch/log-and-continue: named failure, resulting state,
      who notices
- [ ] Ported code treated as unproven, not battle-tested — it only ran
      against the pilot's data
- [ ] Numbers logged that can be misread (affectedRows ≠ changed rows)
- [ ] Steady state tested — the row that *stays* deleted/disabled/empty
      stays quiet on re-run, not just the row that transitions
- [ ] Out-of-scope named in writing and at least one neighbor path
      checked unchanged (other resource, other store, other platform)
- [ ] One downstream "purpose" check — real changes still arrive where
      they are consumed, not only that noise stopped
- [ ] The follow-up question asked and answered: "what would make me
      revert this at 2am?"

## The two-minute version

When the diff looks clean and you're tempted to approve:

> Same input in, same output out — for *valid* input. What about the row
> that's too long, the field that's missing, the value that's null today
> but wasn't yesterday, and the batch that's bigger than the one you
> tested? And when any of those fail — does anyone get woken up?

That's the whole trick. The bugs aren't hiding. They're standing in the
parts of the matrix nobody filled in.
