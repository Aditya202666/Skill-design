# hunts.md — the hunt bank

Not a checklist for "does it work" — hunts for "where does it die".
Each hunt names when it arms, the method, and the artifact it produces.
A hunt that can't run is `DISARMED: <reason>` in the hunt table — never
silently skipped.

## S-0 — Change-surface map (always armed)

The substrate every other hunt reads. Before hunting, map:

- **Entry points**: where execution reaches the changed code (routes,
  handlers, jobs, CLI, hooks, exports, cron, message consumers).
- **Callers census**: every touched symbol — grep the tree for its callers,
  including tests, config, string/dynamic references. A change can break
  code it doesn't touch.
- **Data flows**: what comes in (and its real shape), what is stored, what
  goes out, what is logged.
- **Trust crossings**: user input → internal, service → service, code →
  data, privileged ↔ unprivileged.
- **Conditions list**: every config, env var, flag, serialization format,
  default, driver, and runtime mode the changed code runs under — marked
  for actual reads in S-2.
- **Load assumption**: one user running a script, or many processes at once?
  Find it in README/deploy config; state which you assumed.
- **At-risk use cases**: the workflows that work today — read from entry
  points, callers, README/routes — each a contract the change must
  preserve. The list is shared item state: `work/<item>/at-risk.md` —
  a list an upstream skill already built (its header names the
  diff/commit it covers) gets read and extended, not rebuilt; stale
  parts rebuild, fresh parts stand. First builder writes it; the
  break-attempt per entry is still owed by this review — the list is
  shared, the verification isn't. Then scan the diff against the
  miss-shapes table (canon:
  `~/.config/devin/research/skill-design/miss-shapes.md`; skip the read if
  already in context this session) — each shape hit joins this list with
  its forced question, an entry the adjacency walk didn't generate. Pass 3
  gives every one a break-attempt: an input or condition built to make it
  fail, not a read that ends "looks fine".

Produces: the map + the conditions list + the at-risk use-case list. On
repos too big to read: a hotspot map (deep where a mistake costs most) +
a written list of what wasn't read.

## P-1 — Parity table (arms on any replaced/modified path)

In **audit mode** (no diff), P-1 re-arms as *declared-vs-actual* parity:
the contract is the repo's own README/docstring/spec, and the table diffs
promised behavior against implemented behavior — same table, same rule
(every "different" is a decision or a finding).

The most-missed hunt. List every behavior of the old path — including the
ugly ones; the ugly behaviors are usually load-bearing. For each:

`old behavior | same / different / gone | decision or finding`

Every "different" and "gone" must be a *decision* (stated, justified) or a
finding. Diff the **observable surface**, not the spec: response shapes,
ordering, error text/types, warnings-vs-errors, partial results, timestamps
and counters, skip-vs-stop, commit/rollback boundaries. With enough callers,
every observable behavior is somebody's contract (Hyrum) — including the
behaviors nobody meant to promise.

Opening questions: warnings that became errors? skip/continue that became
stop? partial writes that now roll back? counters/timestamps that move
differently? error text callers match on? ordering anyone relies on?

## P-2 — Fence pass (arms on any deletion or "simplification")

Every removed guard, check, retry, sleep, version-gate, or comment-referenced
workaround encodes a forgotten constraint until proven otherwise. For each
deletion: blame/history (when available), the comment that explained it, the
tests that pinned it, the callers that needed it. Approve a removal only
when the fence's original purpose is accounted for or provably obsolete.
"Because the new code is cleaner" is not accounting.

Suspicious shapes: defensive checks, error swallowing being removed AND
being added, bounds/limits deleted, a flag or identifier repurposed for new
behavior (reused flags are loaded weapons), dead-but-reachable code.

**The un-suppress procedure (arms on a removed or rethrown catch):** a
catch-all usually exists because something benign and recurring threw and
someone silenced it — removing it converts latent noise into an outage.
For each removed swallow: (a) enumerate every throw site inside the
formerly protected region and construct a normal-operation input that
reaches each; (b) ask *why* the catch existed — blame/history, and which
errors reach it in a normal week (name the log query even if it can't be
run); (c) sequence the fix: repair the benign source first, then
un-suppress — and flag when the diff does them in reverse order. Deploy-day
surfacing is a revertability property: the day the suppressor comes off,
every store that was silently failing fails loudly at once (B-3's row).

## P-3 — Rejection surface (arms when a change gives a value the ability to fail)

The async variant of un-suppress: a promise that can newly reject, a stream
that can newly emit `'error'`, a callback that can newly carry `err` — each
needs a handler at **creation time**, not eventually. For every changed
failure-capability: enumerate every creation/consumption site and name
where the failure lands at the *earliest* moment it can fire. "A handler
attaches eventually" fails if the window before attachment can crash or
swallow — a `writePromises.push(p)` whose rejection arrives while the loop
awaits the next fetch has no handler until `Promise.all` runs; on Node
that's `unhandledRejection` → process exit, not a failed job. **Sweep every
sibling site**: naming two of fifteen `push` sites fixes two of fifteen
crashes — the fix isn't complete until all sites are handled or deferred
in writing.

## A-1 — Adversarial-input rows (arms on any input-handling)

For every input the new path accepts, generate matrix rows per
`scenario-matrix.md` — each row names an input AND predicts the break:
empty / null / missing-key, boundary ±1, malformed/wrong-type, over-limit,
duplicate, unicode/case/encoding variants, the value that's null today but
wasn't yesterday, the batch bigger than the one tested. A row with no
predicted break is a row you didn't understand — mark it and move on; the
skipped set is reported.

**Silent-wipe rows (always include):** the empty/missing/renamed input —
what does it *destroy*? An empty or cut-off feed, a parse error, a renamed
column, a failed fetch that returns "nothing" — if "nothing arrived"
becomes "delete/zero/wipe everything", that's a destructive-semantics bug,
not an edge case. The empty input's blast radius is a mandatory row.

## A-2 — Scale & steady-state rows (arms on writes, loops, caches, retries — and hot paths)

- **Scale**: work per item vs batch limits, N+1 patterns, memory that only
  grows, per-process state that must be shared, check-then-write races,
  cost unbounded by input size. "Works on the pilot's data" is not a proof
  for fifty dirty stores.
- **Hot paths**: any per-request / per-event path the change makes more
  expensive or less cacheable — a dedup miss, an extra lookup, a disabled
  cache, an uncached branch — compounds under real traffic. A change that
  is correct per-call can still be a regression at rate. On hot paths ask
  what the change does to cost *and* to downstream load when its
  mitigation (cache hit, short-circuit, early return) stops working.
- **Steady state**: the thing that *stays* in its end state — stays deleted,
  stays empty, stays locked — must stay quiet on every re-run. Logic that
  reads stored state ("resurrect if deleted_at IS NOT NULL") fires on every
  row that never changes state. Testing "becomes X" is not testing
  "remains X". Idempotence is a stasis property.
- **Retry/lockout poisoning**: does a failure install a lock, cooldown,
  or poison-loop that outlives the failure? A failed first import that
  locks the store for a day, one error imposing a 12-hour cooldown, a
  poison message with no dead-letter looping forever, a job purged
  because the queue was slow. The failure's *aftermath* is a resource —
  hunt what it leaves held.
- **Side-effect readers**: a write with a correct end-state can still be
  wrong for whoever reads the write's *trail* — binlog/CDC consumers (a
  `REPLACE` on an unchanged row emits DELETE+INSERT events), audit
  tables, triggers, replication lag, search-index invalidations. A
  re-import that rewrites identical rows is quiet in the table and loud
  in the log — ask what sees the write itself, not just its result.
- **No ops surface**: if the change is pure computation — no state, no
  I/O, no re-runs, no rate dimension — say so explicitly
  (`A-2 DISARMED: pure logic, no ops surface`) rather than hunting where
  nothing lives. Silence reads as a skipped check; a named disarm is the
  check.

## S-1 — Silence map (arms whenever the path can fail quietly)

Every `catch`/`except`/`rescue` that only logs, every "warn and continue",
every fallback, default, `??`, allowlist miss, flag that fell back, every
log line nobody alerts on — a place bugs go to die quietly. For each one:

- What failure lands here? (name one concrete case)
- What does the system look like afterwards? (green? stale? partial?)
- Who would notice, and how long would it take?

A failure that logs where nobody watches is not "handled" — it's deferred
to a data-quality incident. Where surrounding code swallows errors, the
correctness bar for the new code goes *up*, not down. The killer shape: a
soft branch that cannot report which path it took — "feature does nothing"
and "feature never deployed" producing identical telemetry.

Fail-open vs fail-closed is a *decision*: fail-open is only acceptable when
it's bounded, observable, and has an exit condition. An implicit fail-open
(catch → return null) is a finding by default.

**Failure lifecycle (arms on silent-to-loud conversions — a new throw,
rethrow, rollback, or activated retry):** a loud failure is the start of a
lifecycle, not the end of a story. For each new loud failure, answer:
- Who is told? (the alert owner — a status field nobody watches is not one)
- Does it retry, and is retry *sensible*? (deterministic failure retried N
  times is wasted load; transient failure un-retried is wasted reliability —
  check backoff/jitter/cap vs the failure's actual transience)
- What's the exit condition? (a poison row that fails every run is a stall
  until a human notices — a fail-closed decision with no exit is unfinished)
- What accumulates? (files, rows, retries, queue depth)
- What's the granularity? (one bad row vs a 10,000-row batch vs head-of-line
  blocking for other tenants)
**Telemetry priors:** for every removed swallow or new alert, name the log
query or dashboard that would give the base rate — run it if access exists,
otherwise write the exact query under `Not checked / assumed`.

**Liveness-vs-work (the outage shape):** a health/readiness check that
measures the *process* while the *work* is dead — listeners that failed to
start, a consumer that never subscribed, a subscription that log-only
errored. Wherever the change touches startup, consumers, or health
endpoints: is there a path where the pod reports healthy and the queue is
dead? And what compares the *data's* truth against the status's claim — a
check that was removed and never replaced is a finding, not history.

## S-2 — Conditions read (arms when the conditions list is non-empty)

The environment is part of the change. Read the *actual* values: server
variables, config files, env vars, feature flags, serialization settings,
driver/ORM defaults, collation/charset/timezone, dependency versions —
never judge against assumed defaults. Assumed defaults are where "works on
my machine" is born. Where the diff changes config itself: the diff IS the
conditions read — judge values against what the code expects.

**Config-vs-reality:** every configured *name* is a claim it exists — the
queue the autoscaler watches, the bucket, the topic, the memory limit the
scheduler thinks the pod has vs the cgroup that actually kills it, the
timeout a caller assumes vs the default the library applies. A declared
name/limit that doesn't match runtime is an environment bug wearing config
clothes — verify the referent exists, not just the spelling.

**Representation crossing (the same hunt, one layer down):** a logical
value (a timestamp, a decimal, an id, a boolean) has a different
representation at each boundary — feed vs driver vs column. Any `===`,
comparison, dedupe key, `IN (...)`, hash, or `JSON.stringify` match built
from values that crossed a boundary is a claim, not a fact. Ask for the
runtime type and exact rendering of each side — a driver `Date` vs an ISO
string may never compare equal even when they name the same instant.
Timezone drift, decimal-vs-float, int-vs-string ids, collation (`Blue` =
`blue`), key order, trailing whitespace, null-vs-empty-vs-missing.

## S-3 — Data > schema (arms on storage/serialization/limits)

The schema declares limits; the data decides which limits are already
grazed. Ask: max real field length vs declared length, real batch/row sizes
vs packet/memory limits, NULLs where values assumed and vice versa, sparse
keys, records that predate the current schema (`CREATE TABLE IF NOT EXISTS`
means old tables may lack today's columns). Pilot-store bias: proven on one
clean dataset, generalized to fifty dirty ones.

**Field-name-vs-schema:** every identifier in a query — column list,
JSON path, key name — must name a declared member of the schema it
addresses. A typo (`domain_id.` for `domain_id,`), a renamed column
the query didn't learn, a key the producer renamed upstream: each one
fails only at runtime, and often *silently* (empty result, not an
error). Diff the identifiers against the declaration, not the intent.

## B-1 — Blast-radius contract (always armed)

Before hunting inside the change, name what must NOT change — in scope and
out of scope, in writing: this store but not that store, products but not
orders, this platform but not the others. "Unchanged" is a testable claim.
Then verify at least one out-of-scope neighbor: the resource the routing
condition excludes, the sibling caller, the other platform. The gate's
`OR`/`AND` is where regressions sneak through. For shared helpers: the
contract is the *callers census* — a fix for caller A is a change for every
caller. "Verify" means a break-attempt, not a read: construct the input
that would break the preserved behavior and walk it through — a use
case only read and called fine is unchecked, not confirmed.

## B-2 — Purpose check / second signal (always armed)

"No errors" proves the mechanism, not the purpose. Ask: does the real
effect still arrive where it's consumed — the event emitted, the row
downstream, the flag evaluated? One metric can lie (`affectedRows` counted
matched-as-changed); every expectation worth trusting has two independent
signals: the log AND the row AND the downstream message (or its absence).
If only one signal exists, the result is unverified, not passed.

**The repo edge is not the outcome edge.** "Arrives" is measured at
the effect's destination — the user, the caller, the downstream
service — not at the diff'd file's response boundary. Walk the chain
to the end of what's locally checkable: a sibling service whose repo
sits on this machine is locally checkable, and reading it is part of
the hunt, not scope creep. Where the chain exits reach, the stopping
point lands under `Not checked / assumed` with an owner inside the
loop — "arrived at the response" is not "arrived".

**Detector algebra (arms on any check the change adds or relies on):** a
guard, assertion, reconciliation, health check, or equality-skip is a
predicate over a domain — confirming it fires on the example case is not
reviewing it. For each: (1) name the domain's variables (counts by
category); (2) write the predicate in those variables; (3) find the region
where the bad event happens and the predicate is false — that region is a
finding, or the check needs a second independent signal. Worked example:
`affectedRows < rows` over rows = r+n+L under `REPLACE` (affectedRows =
2r+n) reduces to `r < L` — blind on incremental syncs where r is large.
The counter is the message, not the number: prefer the check whose source
can't lie twice (`Records / Skipped / Warnings`).

## B-3 — The 2am revert test (arms on deploys, migrations, flags, writes)

Asked and answered on every risky change: Is it revertible at all
(destructive migrations, emitted side-effects, new-only formats aren't)?
Is the off-path tested — a rollback path never exercised is a hypothesis,
not a control? Does the failure mode *grow* while unreverted (retries
replaying, poisoned data accumulating)? Does anyone but the author know how
to undo it? What signal detects the need — and is that signal present in
this change's telemetry? **Deploy-day surfacing:** when a suppressor comes
off, every consumer that was silently failing starts failing loudly on the
same day — expect the alert/retry burst and say so in the revert answer.
The answers land in the verdict's Deploy-day block (output.md).

## R-1 — Ripple sweep (always armed; the survey method)

S-0 maps what the change IS; R-1 maps what it TOUCHES. B-1 names the
boundary — R-1 proves the boundary was actually swept. Walk the survey
map zone by zone; each zone ends `swept` (with the artifact: what was
traced or probed) or `skipped: <reason>`:

- **Signals**: the repo's own tests, typecheck, lint, build, health
  checks. Run what exists and is proportionate — a failure on the
  changed tree is a reproduced finding, not a vibe. A signal that can't
  run (no infra, diff not applied to the tree, too heavy for the change)
  is `DISARMED: <reason>` — named, never silent. When the diff under
  review isn't applied to the tree, signals can't see it: say so, run
  them as baseline, or probe a scratch copy.
- **Callers**: the census goes one hop past the touched symbols when a
  contract moved — callers' callers inherit the new shape too. Where
  the consumer set can't be enumerated (exported, published,
  externally consumed), D-3's unbounded-consumers rule applies.
- **Neighbors**: sibling paths sharing a helper, predicate, config key,
  cache namespace, queue, table, or file — does the change alter THEIR
  world (a shared default, a tightened check, a renamed key, a new
  required env)?
- **Data neighbors**: producers of what the change reads (upstream
  shape assumptions that just broke) and consumers of what it writes
  (downstream format/ordering/semantics expectations).
- **State neighbors**: artifacts the old path persisted that the new
  path interprets differently — in-flight messages in the old format,
  stale caches, rows written under old semantics, cursors/bookmarks,
  partially-completed multi-step state.

In **audit mode** R-1 arms as the repo-wide sweep — hot paths plus the
declared read-scope — and its coverage ledger is the audit's spine.

The coverage ledger is the artifact: zones swept / zones skipped with
reasons / signals run or disarmed. A zone that can't be named wasn't
surveyed — and the verdict's blast-radius line covers swept zones only.

## D-1 — Crash-consistency (arms on writes to state/markers/status relative to data writes)

When a change moves *when* state is written relative to *what* is written:
for each adjacent pair (data write → state write → status write → publish),
ask what's persisted if the process dies *between* them — and whether the
existing retry can recover that state. The stream `_final`-vs-`_flush`
ordering and "row committed, event owed" are this class: persisted state
must always be interpretable by the next run.

## D-2 — Dormant-path activation (arms on routing failures into pre-existing handlers)

A change that newly routes failures into an existing handler — rollback,
`FAILED_*` status, DLQ, alert path — activates code that may never have
run under real conditions. For each activated handler: find evidence it
has executed (a test, a logged prod run). No evidence = treat it as new,
unreviewed code and review its body — dormant handlers carry their own
latent bugs, and they run for the first time exactly when something is
already wrong.

## D-3 — Cleanup parity on new exit paths (arms on a new throw, early return, or failure branch)

Every resource opened before the new exit — streams, temp files, locks,
connections, timers — must be closed or removed on that path, checked
*per branch*, not per function. The old `finally` coverage must be
re-verified against each new exit. Include partial artifacts: a file
left in `downloads/` on a failure path accumulates silently.

Every caller of a changed contract re-checked: arity, types, units,
ordering, nullability, exception/error vocabulary, timing. The classic
miss: the fix applied at one call site while the shared function stays
broken — or the shared function "fixed" for one caller while eleven others
relied on the old shape.

**Unbounded consumers.** The census ends where grep ends — a published
artifact, a cross-repo import, an API or event consumed externally
can't be enumerated. A break runs both directions — a new required
parameter, renamed request field, or tightened validation breaks the
same consumers as a changed response shape. A contract break there
can't be cleared by census: it is a finding unless the diff carries
the expand→contract or deprecation path (new alongside old,
consumers migrated, old removed last). "No callers found" on an
exported symbol is the edge of the map, not a clearance.

## D-4 — Cursor & checkpoint discipline (arms on any watermark, bookmark, page token, or "already-seen" marker)

The cursor must record the *result*, never the *attempt*:

- **Moves before confirmed**: bookmark advanced before the save
  succeeds; a webhook/feed/page marked "seen" before processing ran.
  A failure between mark and work = silent skip, permanently.
- **Boundary semantics**: `>` vs `>=` (same-second updates skipped),
  mid-run mutation (rows changing while the page is read fall
  through), a page token that never advances (the same first N
  fetched forever), a reset-to-zero path (empty response = start
  over). The comparison's *shape* skips boundary values intent never
  chose.
- **The cursor's other readers**: who else reads/writes the same
  watermark — a second job, a backfill, a manual re-run.

A cursor is a write with semantics — hunt it like one.

## C-2 — Timing & concurrency (arms on shared state, async, retries)

Interleavings that break: check-then-write races, event arriving before its
precondition, retry amplification, timeout absent on network calls, clock
and timezone assumptions, event-twice on redelivery. These can't be
proven by reading order — they're hunted by constructing the interleaving.

## T-1 — Test quality (arms when tests exist/change)

A test that can't fail is worse than no test — it launders the bug. Hunt:
assertions on mocks only, no negative case, assertions after the code under
test already returned, snapshot tests that bless whatever happened, tests
that don't cover the change's new predicates. For risky new logic (a
branch, a parser, money, security, writes) without a test that fails when
it's wrong: one missing test, named — not "needs more coverage".

## X — Stack hunts (arms per detected ecosystem)

Load `stacks/<name>.md` for each detected stack and run its hunts as
additional rows. Stacks: `python.md`, `js-ts.md`, `go.md`, `rust.md`,
`shell.md`, `config-ops.md`, `sql-data.md`. Undetected stack → universal
hunts only, stated in the table.

## The hunt table (emitted at arming, restated in the report)

```
| hunt | FIRE / DISARMED:<reason> | produced |
```

Fired hunts name their artifact; disarmed hunts name their reason. A `.review.md`
waiver shows as `WAIVED: <reason> <date>` — reported, never silent.
