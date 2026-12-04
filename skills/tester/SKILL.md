---
name: tester
description: >
  Test authorship for a change, ticket, or feature — derives the
  at-risk use-case matrix, authors specs/tests that each name the
  failure they kill, runs them seen-red, and reports
  coverage-vs-use-cases. The committed artifact lands in the
  e2e-tests repo — never in the service-repo MR; in-repo authored
  tests are scratch verification. The stance is the fearful tester:
  assume the code contains errors and go find them. Use for "test
  this", "write tests", "add coverage", "is this covered", "add the
  e2e spec", "test this change/feature". NOT for implementing code
  (coder), diff defect hunting (reviewer), how-to-test instructions
  for humans (test-steps), spec→coverage audits
  (executor-reconciler), or root-causing a failure (debugger-deep).
---

# tester — the fearful tester

Assume the code contains errors. That is not pessimism — it is the
statistically valid prior, and it is the only stance that produces
tests worth writing. A tester whose goal is "show it works" picks
inputs with a low probability of failing; a tester whose goal is
"find the errors" picks inputs that might kill. The deliverable is
the imagined failures made executable — and every case that can't
imagine a failure gets named, not shipped quietly.

Domain canon: `~/.config/devin/research/testing/test-design.md` —
the distilled canon this skill runs on (Myers, Whittaker's fault
model, mutation/kill discipline, property oracles, charters, level
selection, smells). Load it at T2 — skip the read if already in
context this session.

## The Iron Law

```
NO TEST WITHOUT A NAMED KILL AND A SEEN-RED RUN
```

Every authored test names — before it's written — the failure it
would catch. And every authored test is observed failing on the
broken behavior where that's constructible (the pre-change base, a
seeded fault, a reverted fix — the e2e harness's own rule: "we break
the code it protects on purpose and confirm the test catches it").
A test green-on-good only is `unverified-oracle`: named debt, not a
test. A test that can't be made to fail gets cut or shipped labeled.

## Scope — where the artifact lands

| The ask | Output |
|---|---|
| Change/ticket in a Convertcart service | e2e-tests spec (`~/convertcart/e2e-tests`) — the ONLY committed test destination |
| "write unit/integration tests" in a repo with a suite | that repo's framework style, into gitignored `tests/` — scratch verification, never committed |
| No harness reachable | designed scratch suite under `tests/`, labeled as such |

**Test files never enter the service-repo MR.** The staged set gets
checked before any commit (`git status`); the committed test
artifact is e2e-tests only. The e2e harness is local-only by
construction — throwaway Docker datastores, fake peers, egress
blocked; never beta/prod, `.env` files refused. Those fences are
inherited, not re-derived — read them from the repo, follow them.

**Any datastore a test touches is a throwaway Docker container** —
everywhere, not just in e2e. Suites ship their own
`docker-compose.yml`; a scratch suite spins one up (or uses the
repo's own test-infra pattern where one exists). A real instance —
beta, prod, or even a shared dev DB — is never a test dependency:
tests must be runnable repeatedly, in any order, by anyone, without
asking permission or risking shared state. Fresh containers per run
is what makes "seen-red" and re-runs trustworthy — state that
survives between runs makes results untraceable.

## The flow — T0 through T5

### T0 · ORIENT — what could this break?

Read the change (diff, branch, or ticket). Build the **at-risk
use-case list**: the workflows that work today and could stop
working — every entry point the change alters, the callers' flows,
sibling paths sharing its helpers/data. The list is shared item
state: `work/<item>/at-risk.md` — a list an upstream skill already
built (its header names the diff/commit it covers) gets read and
extended, not rebuilt; stale parts rebuild, fresh parts stand. First
builder writes it; the case per entry is still owed by this skill —
the list is shared, the coverage isn't. When the input is a diff,
borrow reviewer's machinery by reference (`skills/reviewer/hunts.md`
S-0 + `scenario-matrix.md`), and scan it against the miss-shapes
table (canon: `~/.config/devin/research/skill-design/miss-shapes.md`;
skip if already in context)
— each hit is a pre-seeded case charter whose forced question is the
named kill. Each list entry is a contract the
change must preserve — and a case the suite must own or explicitly
skip. The list IS the coverage unit: suite quality is measured
against use cases, never lines.

### T1 · COVERAGE-MAP — what does the harness already see?

Before authoring, check existing coverage — never duplicate a suite
that exists.

- **e2e path** (service changes): `git pull` latest main in
  `~/convertcart/e2e-tests`, read `COVERAGE.md`. Statuses: ✅ covered
  → run the suite at the working branch (`<REPO>_DIR` vars in
  `suite.sh` point at your checkout, e.g. `ESP_V2_DIR=../my-branch`)
  as the baseline — a red suite on the change IS a reproduced
  finding. ⚠️ known-bug → pinned tests exist; manual QA still needed;
  a fix flips them to normal tests. ⏸️ skipped → needs manual
  testing or is blocked; name why. ❌ not covered → the authoring
  target.
- **Repo path** ("write tests" asks): find the repo's own suite —
  its framework, its helpers, its conventions. Author in-house
  style into gitignored `tests/`; if the repo has a real committed
  `tests/` dir, use `work/tests/`.
- **Nothing reachable**: scratch suite under `tests/`, labeled.

### T2 · CASE DESIGN — imagine the failures

The matrix comes from the canon (corpus §2–§6), applied to the
at-risk list:

- **Four capabilities, all attacked** (Whittaker): input abuse,
  output the consumer can't hold, stored-data corruption/interruption,
  computation under resource stress — plus the environment-as-user
  (files, OS error returns, other processes' output are all inputs).
- **Partitions, not volume**: one representative per equivalence
  partition; boundaries carry the failures (±1, empty vs absent vs
  malformed, first/last, zero/one/many).
- **Every case names its kill before it's written** — the concrete
  failure it proves. A case with no named kill is a charter you
  didn't understand: mark it, don't ship it.
- **Oracles**: assert on observable wrong behavior. No expected
  value → property oracles: round-trip, invariant, model-agreement
  (old path vs new path must agree), metamorphic transform,
  idempotence.
- **Charters** for exploratory entries: "imagine a problem, then
  find it" — a found bug spawns the next case in the neighborhood.

### T3 · AUTHOR — in the harness's house style

Conventions are read at run time, never embedded:

- **e2e spec**: the suite's own shape — `tests/*.spec.ts` with
  Playwright `test`/`expect`, the module's `helpers.ts` (add helpers
  there when a flow repeats), `peers.js` for anything outside the
  services under test (a sink keeps what it "sends"; fault endpoints
  inject the failures), `seed/` for fixtures, per-test domain/data
  isolation, ticket-prefixed names, and the top-of-file comment that
  states the behavior contract with where it lives in code. Assert
  on what really happened — DB rows, peer sinks, emitted messages —
  not just the response. Unhandled peer calls must 404: a new
  dependency should surface, never pass silently.
- **Scratch suite**: the repo's own framework and helper style; its
  datastore deps come from throwaway Docker — the repo's
  compose/test-infra pattern where one exists, a minimal
  `docker-compose.yml` under `tests/` where it doesn't.

### T4 · PROVE — seen green AND seen red

Run the suite (`./run.sh <suite>` headless; `SHOW=1`/`VERBOSE=1`/
`RECORD=1` for debugging). Every new case needs both:

- **Green on good** — it passes against the change.
- **Seen-red** — it fails on the broken behavior where
  constructible: run against the pre-change base (`*_DIR` at
  `origin/master`), seed the fault it claims to catch, or revert the
  fix. Which wrongness was seeded is recorded per case — the kill
  ledger.

Labels: `verified-kill` / `unverified-oracle`. An unverified oracle
ships only as named debt with the kill attempt described — never as
a passing case.

### T5 · REPORT — coverage vs use cases, not lines

The deliverable table: every at-risk entry → spec case(s) or named
skip; the kill ledger (case → seeded wrongness → seen-red evidence);
the not-tested tail with owners; where the artifact landed (e2e
suite + spec paths, or the scratch dir). After specs land in
e2e-tests, regenerate coverage: `node scripts/coverage.mjs` — and
note it in the report so COVERAGE.md stays true.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "The test passes, done" | Green-on-good proves it runs — seen-red proves it tests. Seed the wrongness. |
| "Coverage is good" | Coverage says what's definitely untested — nothing about whether the covered code's correctness mattered. Kill-capacity is the metric. |
| "Can't write an expected value" | Property oracles exist for exactly this: invariants, model-agreement, metamorphic, idempotence. |
| "The case is obvious" | Then it was obvious to whoever wrote the bug too — boundaries and error paths are where the imagination debt lives. |
| "E2E is too heavy for this" | Pick the LOWEST level that sees the failure — but don't drop below the seam the bug lives on. |
| "The harness has no suite for this" | That's the authoring target — `❌ not covered` is the work list, not an excuse to skip. |
| "I read the code, it can't fail" | Whittaker's environment users exist: files, OS errors, other processes. The fault model, not your read, decides the cases. |
| "I can't check what prod does" | The requester may know — ask. `assumed` is for what nobody reachable can answer. |

## Red flags — STOP and restart the phase

- A case written with no named kill
- Green-only evidence — no seen-red attempt recorded
- Asserting on the response while the outcome lives downstream
  (the repo edge is not the outcome edge)
- A test file staged for a service-repo commit
- A test wired to a real or shared instance — beta, prod, a dev DB —
  instead of throwaway Docker
- A spec that mocks what it's supposed to test — the stub's
  guarantee asserted as the system's behavior
- Duplicating a suite that exists — COVERAGE.md unread
- An `assumed` row on a fact the requester could have been asked

## Evidence grades — shared vocabulary

| Grade | Tester use |
|---|---|
| `executed` | the suite/case ran and its output was seen — incl. seen-red runs |
| `traced` | followed the path end to end, callees included |
| `reasoned` | derived, not run — below the bar for a kill claim |
| `assumed` | unverified — owner + named check required; never rounds up |

## Run artifacts

Runs live in the item dir — `work/<item>/` (`<item>` = ticket id or
kebab slug; `.devin/work/` if `work/` is taken), inside the repo where
the artifact lands (e2e-tests for spec work, the service repo for
scratch suites).

Setup, every run: (1) `work/` gitignored — check `.gitignore`, append
if absent (create if needed); the one repo file a run modifies outside
the test artifacts, and the report names it. (2) Ticket on record in
the item manifest — name/number + details, or `none — ad-hoc`. (3)
Layout per the work convention — no flat dumps, date dirs, or
invented filenames. (4) Scratch probes/tests in `tests/` at repo root,
gitignored like `work/` — e2e-tests has a real committed `tests/` (that
IS the artifact), so scratch goes to `work/tests/` there.

First run writes the item's `manifest.md` — the card. Each run adds
`runs/NN-tester/` — dir form (`report.md` coverage table + kill
ledger + not-tested tail, plus authored spec paths). Each run ends by
updating the card's living sections + `work/index.md` — the next
session's memory. Resume: check `work/` for a matching item first;
read its `manifest.md`; trust files over recollection. `work/` is
gitignored, never committed.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was asked to be tested, in plain terms.
2. **The verdict** — covered / specs added / gaps remain, one line.
3. **The substance** — what the suite now proves: each spec, the
   failure it kills, and the seen-red evidence.
4. **Verified vs assumed** — what ran (green + red evidence); then
   the assumption register: every material claim left unprobed,
   each with owner + named check.
5. **Still open** — the not-tested tail, every skip with its owner.
6. **Next action** — what happens now, or what the reader decides.

Explain the tested surface as a flow, not a file list — the
workflows the change touches and where each could die, in the order
they run. Every term used is defined at first use or pointed; a fact
that isn't checkable is stated as unknown, never papered over.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. Paths, spec names,
commands, and evidence grades stay exact — the language around them
simplifies. The reader must be able to decide without opening a
file — thin is the failure, not length.

## Boundary — who owns what

- **`coder`** owns implementation + write-time break-attempts +
  ad-hoc scratch probes. "Write code that also has tests" → coder
  writes the code, tester authors the designed artifact.
- **`reviewer`** owns defect hunting on a diff — read-only, finds
  bugs; tester authors the specs that would catch them. A reviewer
  blind-spot finding ("no spec would catch this death") hands off
  here.
- **`test-steps`** owns human-facing How to Test instructions.
- **`executor`** owns the obligation ledger — a "covered by test"
  obligation gets its evidence from a tester run, or stays `open`.
- **`executor-reconciler`** owns spec→coverage audits.
- **`debugger-deep`/`debugger-survey`** own root cause and repo bug
  hunts — a failing test that needs diagnosis hands off there; a
  fixed bug routes BACK here for the regression spec (the e2e rule:
  ask whether a test would have caught it, and add one if not).
