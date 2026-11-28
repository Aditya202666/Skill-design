---
name: debugger-deep
description: >
  Root-cause debugging for a specific issue — symptom → trigger
  artifact → bisect → hypothesis with falsifiable prediction → fix
  every contributing cause → verify the same trigger moves. Use for
  "debug this", "it's broken", "why is this failing/slow/expensive",
  "this regressed", "fix the empty-file bug". Survey-style repo hunts
  (no named issue) belong to debugger-survey.
---

# debugger-deep — cause before cure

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

One issue can be **multi-cause**: enumerate the contributing causes,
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
- **Reproduce on the base the bug lives on** — fetch first:
  prod-reported bugs reproduce against `origin/master`,
  beta-reported against `origin/beta`. Can't reproduce → check the
  other base before "unreproduced" is a verdict.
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
question: did the fix break a neighbor? That's the `reviewer` handoff
— a fix-diff gets reviewed like any change.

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

The report carries one "Assumed / not probed" table — claim · why it
wasn't probed · owner · the check that would settle it. A `reasoned`/
`assumed` on a load-bearing claim while a probe was reachable is a
finding against the run, not a grade — probe or explain; no "fixed"
verdict while the root cause itself sits unprobed.

## Run artifacts

Runs live in the item dir — `work/<item>/` where `<item>` is the
issue/bug id or a kebab slug (`.devin/work/` if `work/` is taken).

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); it's the one repo file a run modifies *outside the fix
itself*, and the report names it. (2) The ticket goes on record: name/number +
details (file path, or the ask verbatim from chat) in the item
manifest — `none — ad-hoc` when there is none. (3) Any branch created
for the fix is named for the ticket/bug id or a clear kebab slug
carrying it — never `fix`/`patch`/opaque. Layout follows the work
convention exactly — no flat dumps, date-prefixed dirs, or invented
filenames. (4) Scratch probes and throwaway test files live in
`tests/` at repo root — gitignored like `work/` (append the entry
during setup). If the repo already has a real committed `tests/`,
use `work/tests/` instead — never hide real tests.

First run on an item writes item-level `manifest.md` (symptom, ticket,
source, links, scope — document before changes). Each run adds
`runs/NN-debugger-deep/`: `manifest.md` FIRST (slim — this run's
trigger + scope delta), the trigger artifact and `coverage.md` as
working files, `report.md` LAST (verdict + evidence + coverage
ledger). Each run ends by appending its line (dir, date, verdict)
to the item manifest's run index and, before `report.md`,
updating `context.md` (where it stands · bugs · test+connect
finds · start-here) + the item's `work/index.md` row — they are
the next session's memory. Resume: check `work/` for a matching
item before starting — read its `context.md` first; trust its
files over recollection. `work/` is gitignored, never
committed — setup step 1, not a team choice.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was wrong and who it hit, in plain terms.
2. **The verdict** — what caused it and that it's fixed, one line.
3. **The substance** — the root cause in plain terms and how the fix
   was proven: the trigger that failed before and passes now.
4. **Verified vs assumed** — what was reproduced and watched move
   red→green; then the assumption register: every material claim
   left unprobed, each with owner + named check.
5. **Still open** — deferred causes, adjacent bugs found, and who
   owns each.
6. **Next action** — what happens now, or what the reader decides.

Explain the change as a flow, not a file list. Cover every part
the change touched, in the order behavior runs — including
whatever it touches *outside* the diff: each external system, API,
config key, or consumer gets a bounded explanation (what it is,
why it matters at this touch-point, and what the change's new
behavior implies at that boundary — duplicates, ordering, partial
state) or a named assumption with its check — never a bare name
the reader must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact about the outside thing that isn't
checkable, the unknown is stated — not papered over or invented.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. The trigger
artifact, commands, and evidence grades stay exact — it's the
language around them that simplifies. The reader must be able to
decide without opening a file — thin is the failure, not length.

## Boundary

- **`coder`** owns the fix-writing (contract, sweeps, fences).
- **`reviewer`** owns the fix-diff (hunts it like any change).
- **`executor`/`executor-reconciler`** own spec coverage — a fix verified
  against its trigger can still leave stated requirements
  unreconciled.
- This skill ends where the diff begins — and a fix that's really a
  feature (the "bug" was never intended behavior) escalates, it
  doesn't get coded.
