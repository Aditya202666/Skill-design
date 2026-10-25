---
name: debug
description: >
  Systematic debugging — two modes. SURVEY (default): hunt the repo's
  top bugs with real evidence — a catalog of locations, mechanisms,
  probe-backed proof, and suggested fixes; never edits code. DEEP
  (a specific issue is given): symptom → trigger artifact → bisect →
  hypothesis with falsifiable prediction → fix every contributing
  cause → verify the same trigger moves. Use for "debug this",
  "it's broken", "why is this failing/slow/expensive", "find the
  bugs", "this regressed", pain-area investigation (latency, cost,
  data loss, hot paths, leaks).
---

# debug — cause before cure

Coder governs how fixes get written. This governs what the fix should
be: a fix you can't watch fix the trigger is a guess that shipped.

## The Iron Law

```
NO FIX WITHOUT A REPRODUCED ROOT CAUSE
```

The symptom going away is not the fix — the trigger going red→green
is. If you can't re-run the same trigger identically after the change,
you can't prove the fix, only assert it.

## The Phases — each produces an artifact

### P−1 · TRIAGE — two modes, pick by what you were given

**Mode A — SURVEY (default: "debug this", a repo, no named issue).**
Hunt the bugs, don't fix them:

1. **Run the repo's own signals** — tests, health checks, lint,
   entry-point smoke run. A failing test IS a reproduced symptom.
2. **Probe the seams** — recent changes, error paths, the risky
   patterns (loops, callbacks, string-vs-type, mutation, pagination,
   serialization). Scratch probes are allowed and encouraged —
   execute, don't just read. The seams that produce outages:
   liveness-vs-work (pod healthy, queue dead — listeners that never
   started, consumers that never subscribed), cursor discipline
   (bookmark moved before work confirmed, boundary skips), lifecycle
   order (singleton before connect, missing 'error' listener,
   restart-once watchers), unbounded outbound calls (no timeout),
   and un-lived messages (no ack/nack/done).
3. **Deliver the catalog** — at least the top 5 real findings (or all
   if fewer exist), ranked by severity. Each row: location, the
   mechanism in one line, the **evidence** (probe output or traced
   path — never a vibe), a suggested fix, and its confidence grade.
   **The report ends with a coverage ledger**: files/dirs actually
   read vs skipped — a 60%-read survey masquerading as complete is
   worse than an honest partial (the reader can't see the un-scanned
   surface). Skipped dirs carry a one-word reason.
4. **Survey changes no code** — findings ship as a report; the
   suggested fix is a recommendation, not an edit. Fixes happen when
   the owner picks one and says "debug that" (Mode B) — or hands the
   catalog to `review` for a full audit pass.
5. **Never invent findings** — a clean repo reports clean. Fewer than
   5 verified > 5 padded.

**Mode B — DEEP (a specific symptom/issue is given: "debug the
empty-file bug", "why does X crash").** The full pipeline below — and
one issue can be **multi-cause**: enumerate the contributing causes,
verify each independently; a fix that silences cause #1 while #2
still fires is a partial fix.

### P0 · SYMPTOM — what vs expected

One line each: what was observed, what was expected. "It broke" is not
a symptom; "importPages resolves with 0 rows when the feed errored" is.
If "it just broke" → the last-24h change timeline (deploys, config,
deps) is evidence — pull it before anything else.

**The symptom class shapes everything downstream:**

| Class | The symptom looks like | Trigger artifact | Localize by | Verified when |
|---|---|---|---|---|
| Crash / wrong output | exception, wrong rows | failing input/command | stack trace → value back | repro goes red→green |
| Pain area: latency/hot path | p99 too high, N+1, slow query | **measurement harness** — the timed path + the number | profiler/flamegraph, or bisect by disabling stages | the number moves (same input, better time) |
| Pain area: cost/infra | scans too many rows, calls per page, payload size | the metered call + its count | which call, which query, which fetch | the count drops at equal result |
| Pain area: data loss/corruption | missing/duplicated/wrong rows, files accumulating | a probe that shows the missing or duped row | which write skipped / duplicated / never ran | the probe shows the row correct |
| Intermittent / race | flakes, "sometimes" | the uncontrolled condition itself — run N times until the flake shows | timing/state/ordering — never "works on my box" | fails-then-passes across N runs |
| Leak / resource | memory/Fd/conn growth over time | a loop that shows the growth curve | what isn't released on each iteration | the curve flattens |

Non-crash pathologies ARE bugs — latency, cost, and data-loss risk
debug the same way, just with different evidence. The verify step
never changes meaning: **same trigger, measurable movement**.

### P1 · REPRODUCE — the trigger artifact

Make it fail on demand — a runnable artifact you can re-run
UNCHANGED: a command, a curl, a `node -e`, a failing test. Not a
description — a thing.

- **Can't reproduce?** Gather data, don't guess. Logs, metrics, the
  env it happened in. A guess about an unreproduced bug is not a
  diagnosis.
- **Intermittent?** The flakiness IS the first bug — find the
  uncontrolled condition (timing, shared state, ordering, randomness)
  before anything else.
- **Reproduce on a safe copy** — never debug live production as your
  first move.
- Stimulate, don't simulate: a mocked "failure" that isn't the real
  mechanism proves nothing.

### P2 · LOCALIZE — divide and conquer

Bisect to one line, layer, or boundary:

- Boundaries, not shotgun logging — instrument what enters/leaves
  each layer; per-line logging kills the signal.
- Stack traces name where it died, not why it was called wrongly —
  trace the bad value backward to its source.
- "Used to work" → `git bisect`/blame — the introducing change is
  often the answer.
- Comment-out or minimal-input narrowing when the path is long.

**The repo edge is not the search-space edge.** The value was last
right somewhere and first wrong somewhere — that pair brackets the
fault, and the bracket may cross a repo, a service, or a dependency:

- **Follow the value through the boundary** — when the trail hits an
  API call, queue message, shared table, or library boundary, it
  continues on the other side. "Not my repo" is not a stopping point.
- **Capture the boundary artifact** — the *actual* payload, row, or
  message crossing the wire, not the contract you assume. One real
  response body outranks ten docs.
- **The other side might be a dependency** — `node_modules`, vendored
  source, the lockfile version. Reading it is in-scope (the `info`/
  `message` field bug lived in the driver's OkPacket, not the repo).
- **Or the environment itself** — env vars, deploy config, feature
  flags, secrets. "Check the plug": the trivially-assumed layer is
  where the embarrassing bugs live.
- **Reproduce at the boundary** — probe the real API/queue/DB where
  you can; where the other side is unreachable, the gap becomes an
  `assumed` + owner + named probe — never a silently-guessed contract.
- **Writes have side-effect readers** — a write that lands the right
  end-state can still be wrong for whoever reads the *trail*: binlog/
  CDC consumers (a `REPLACE` on an unchanged row emits DELETE+INSERT
  events), audit tables, triggers, replication. Ask what sees the
  write itself — a retry or re-import that rewrites identical rows is
  duplicate events downstream, correct rows or not.

### P3 · HYPOTHESIZE — cause + prediction, before any edit

State it out loud: "the bug is X because Y — if I'm right, Z should
be true." A hypothesis is checkable; a fix is not. Grade it like a
claim (`executed`/`traced`/`reasoned`/`assumed`) and run the
falsifying prediction before touching code — confident-but-wrong
theories die at the cheapest moment.

One hypothesis at a time. The audit trail records what was tried and
what each attempt disproved — a hypothesis the evidence rejects is
progress, not failure.

### P4 · FIX — at the root cause, not the symptom

Ask why until you hit the source (timeout → pool exhausted → no
connection limit — fix the limit, not the timeout). Then `coder`'s
checks govern the writing — this skill ends where the diff begins.
Before writing, state in one line: the cause, why this fix addresses
it, and the side effects.

**3 failed hypotheses on the same failure → the structure is wrong,
not the patch.** Each fix revealing a new problem in a different
place is an architectural signal — stop, get a fresh view (fresh
context/subagent or the human + your audit trail), question the
design before stacking hypothesis #4.

### P5 · VERIFY — red→green on the same trigger

Re-run the exact trigger artifact unchanged. It must fail on the old
code and pass on the new — both directions. Then the blast-radius
question: did the fix break a neighbor? That's the `review` handoff —
a fix-diff gets reviewed like any change.

"If you didn't fix it, it ain't fixed" — a symptom that went quiet
without a mechanism is a bug that will return at the worst time.

**Then loop back.** Deep mode with more than one contributing cause
doesn't end at the first fix — each cause gets its own verified fix
(or an owned reason it's deferred), because a fix that silences #1
while #2 still fires is partial. And a deep run that surfaced
adjacent bugs along the way reports them in the survey format — found
is found, fixed or not.

| You think | Reality |
|---|---|
| "The stack trace names the cause" | Traces name where it died — not why it was called wrongly. Trace the value back. |
| "Can't reproduce here" | Gather data or a safe copy — a guess about an unreproduced bug is not a diagnosis. |
| "Probably X, let me just fix it" | State the hypothesis + prediction first — it's one sentence and kills confident-wrong theories for free. |
| "Logging everywhere will find it" | Shotgun logging kills signal. Boundaries: what enters, what leaves. |
| "One more quick try" (after 2 failures) | The structure is wrong. Fresh view — don't stack hypothesis #4. |
| "It worked before" | Then something changed — the deploy/config timeline is the first evidence. |
| "The error says timeout" | Headlines lie — timeout can be OOM. Correlate signals before believing. |
| "It stopped happening" | Without a mechanism, it will return. Re-run the trigger. |

## Red flags — STOP, go back a phase

- Editing code before a trigger artifact exists
- Two changes at once — attribution is now impossible
- The fix works but you can't say why in one line
- A hypothesis you can't falsify before editing
- "Fixed" claimed while the trigger was never re-run
- Debugging live production before a safe copy

## Evidence grades — shared vocabulary

| Grade | Debugging use |
|---|---|
| `executed` | the probe/trigger ran and its output was seen |
| `traced` | the bad value followed back to its origin |
| `reasoned` | theory — hypotheses start here and must move up or die |
| `assumed` | an unchecked belief — owns an owner + named check |

## Run artifacts

Every run writes to `.devin/runs/<YYYY-MM-DD>-debug-<slug>/` in the
workspace — `manifest.md` FIRST (symptom, trigger, links, assumptions,
scope), the trigger artifact and `coverage.md` as working files,
`report.md` LAST (verdict + evidence + coverage ledger). Check the
dir for a prior run of this task before starting; trust its files
over recollection. Repos may gitignore `.devin/runs/`.

## Boundary

- **`coder`** owns the fix-writing (contract, sweeps, fences).
- **`review`** owns the fix-diff (hunts it like any change).
- **`executor`** owns spec coverage — a fix verified against its
  trigger can still leave stated requirements unreconciled.
- This skill ends where the diff begins — and a fix that's really a
  feature (the "bug" was never intended behavior) escalates, it
  doesn't get coded.
