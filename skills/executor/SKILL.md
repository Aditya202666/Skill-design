---
name: executor
description: >
  Spec-coverage discipline for multi-part work in any domain — code,
  prose, research, design, plans. Builds the obligation ledger BEFORE
  work starts, ticks it with evidence as obligations land, sweeps at
  natural seams, and reconciles both directions before "done": every
  obligation → evidence or a named gap, every artifact → an
  obligation. For auditing existing work against its spec, use
  `executor-reconciler`.
  Use for "execute this plan/spec/design doc", "make sure everything
  in X got done", "follow this outline/checklist/brief", "carry out
  these requirements", "did we miss anything", multi-slice tasks.
  NOT for single-obligation work — coder's Frame owns that.
---

# executor — done is a reconciliation, not a feeling

Coder proves the lines are right. Debug finds the real cause. Review
hunts where the artifact dies. This skill answers the question none of
them do: **was everything that was asked actually produced?** Spec
neglect — forgetting an explicitly stated requirement — is a named
decisive-error class; the only durable counter is a written list you
reconcile against, because what isn't written down gets forgotten.

## The Iron Law

```
NO DONE CLAIM WITHOUT EVERY OBLIGATION MAPPED TO EVIDENCE
```

Every stated requirement ends the run as `met·<grade>` or
`gap·<reason>·<owner>`. "It should be covered" and "I remember doing
it" are not mappings.

## The Ledger — the spec, written down

The ledger is the whole mechanism: **you can't forget what's written
down** — a written obligation can only be visibly skipped, and a
visibly skipped obligation is a finding.

- **Build it before work starts** (P0). One row per stated
  requirement: `| # | obligation | proof | state |`. Prohibitions
  ("must NOT change X", "don't touch Y") are obligations too — they
  get rows and get checked. **The extraction surface is reported**:
  "obligations: N (from spec sections a–f; method: line-by-line
  pass)" — an unstated surface can't be audited for completeness;
  "every stated requirement" is itself a claim and gets graded like
  one.
- **Pattern fixes carry a derived census obligation.** When a spec
  obligation is a fix to a repeatable code pattern, the ledger adds a
  `derived:` row — "sibling census: every site matching the pattern
  checked, table in the run report" — unless the spec already rows
  it. A pattern fix that only mentions the named site silently
  shrinks the ask.
- **Gate relaxations carry a derived boundary obligation.** When a
  spec obligation *admits* a previously-rejected input — a validator
  allowing a value, a gate widening scope, an allow-list gaining a
  member — the ledger adds `derived:` rows for the boundary: each
  *still-rejected* variant (absent key vs explicit null vs empty vs
  malformed — different classes, different downstream meaning) and
  each *unspecified* subject (columns, stores, resources the spec
  didn't name) keeps its prior rejection, evidenced by a firing case
  per variant. Ticking the admitted case alone proves the gate
  moved — not that it moved only as far as the spec asked.
- **States:** `open` → `met·executed` / `met·traced` (evidence seen
  this session) — or `gap·<reason>` with an owner. `reasoned` and
  `assumed` are not `met`: they need an owner + named check, else the
  row is a gap. Requirements discovered mid-work get `derived:` rows —
  added explicitly, never silently absorbed. `met` on a
  behavior-preservation or prohibition row means a break-attempt
  survived — the input that would break it was run or traced, not
  just the artifact read clean.
- **Plans carrying break-risk lists carry derived rows.** When the
  spec is a plan whose slices name break-risk entries or at-risk use
  cases (plan-code S6), each entry becomes a `derived:` row —
  "break-attempt on <use case>: fired correctly / can't occur" — a
  plan's named risks are its own obligations. When the spec touches
  code and its risk list wasn't built from the miss-shapes table,
  run the table over the diff at P0 (canon:
  `~/.config/devin/research/skill-design/miss-shapes.md`) — each
  shape hit becomes a `derived:` break-attempt row.
- **Rulings** get their own section: every ambiguity, deviation, or
  spec defect → `Ruling: <what> — <why> — <cost if wrong>`. Deviating
  without a ledgered ruling is a decision made in secret.
- **"Covered by a test" obligations tick on test evidence.** A spec
  obligation phrased as coverage — "add a test", "covered by a
  spec", "regression test for X" — gets its evidence from authored
  test artifacts (a `tester` run or a suite entry that exists and
  kills) — "the code exists and works" does not tick a test
  obligation; the row stays `open` with an owner.
- **Ask before you split or assume.** A material fact the repo can't
  settle — prod state, deployed config, intended behavior — the
  requester may know: ask in chat; an answer is evidence. `assumed`
  is for what nobody reachable can answer, not the default for what
  wasn't asked. (Facts get asked — judgment calls the spec left open
  are still ruled, not asked; the four-stop list below is unchanged.)
- **Verification out of reach splits the obligation.** When a row's
  check lives outside the run's reach — a downstream reader's
  tolerance for the new value, a prod-only state — the row splits:
  `met`-able now = the shipped *safe variant* (bounded scope,
  preserve-on-empty), plus a still-`open` row for the widening
  check, owner + named check attached. The open row caps the verdict
  and survives into the report — it is never absorbed into the
  shipped one.
- **Where it lives:** `ledger.md` inside the run dir
  (`work/<item>/runs/NN-executor/` — see Run artifacts);
  `manifest.md` is written first, `report.md` last. Harness todos
  mirror it as the live view. No workspace (chat-native task)?
  The ledger block goes in your final report instead. Resume rule:
  trust the ledger over recollection — `open` rows are open even if
  you remember finishing.
- **Obligation phrasing:** one checkable outcome per row — observable,
  outcome-not-recipe, quantified where possible. A row that needs a
  paragraph is too large or not understood: split it or send it back
  as an ambiguity.

## The Phases — each produces an artifact

### P0 · SPEC → ledger

1. **Extract obligations** from the spec artifact — ticket, plan,
   outline, checklist, design doc, brief. Every stated requirement
   becomes a row; every prohibition becomes a row.
2. **Sanity gate.** If the spec can't be ledgered — obligations that
   can't be phrased checkably, or a premise you can falsify that is
   false — STOP producing work. The deliverable is the ambiguity
   list: what needs deciding, by whom. Faithfully executing an
   unledgerable spec is still guessing — underspecified instructions
   make agents guess, and the boundary violations are the measured
   outcome.
3. **Pre-flight** when a structured plan exists: walk producer →
   consumer pairs across units; interface conflicts get rulings
   before work starts, not mid-flight.
4. **Write the run dir** — item `manifest.md` (first run on the item
   only), then run `manifest.md` + `ledger.md` where it survives
   compaction.

### P1 · EXECUTE — evidence lands per row

Work the units in order. Each obligation's evidence lands *as it
lands* — a row is `met` only when the proof exists in-session, never
inferred from the artifact looking right. Between tool calls,
narrate at most one short line — the ledger carries the record.

- **Seam sweeps** at natural pause points (per unit/slice/chapter/
  section): ledger vs progress — tick what's evidenced, name what's
  behind. DO-CONFIRM, not READ-DO: the sweep confirms coverage; it
  doesn't substitute for doing the work.
- **Judgment calls are rulings too.** At each sweep ask: *what did I
  choose that the spec didn't specify?* — window, definition,
  ordering, format, scope. On write paths that includes what an
  empty input *means* — clear the stored value or preserve it
  (default: preserve, `COALESCE`-style); a spec saying "store null"
  decides inserts, not updates. Every pick the spec left open gets a
  `Ruling:` line. Disclosed-in-prose is not ruled.
- **Ambiguity → ruling or stop.** Four things stop you, and only
  these: irreversible/destructive; security-sensitive; side effects
  outside the workspace (merge, push, publish, MR notes/comments);
  spec too broken that
  every path is a guess. Everything else: rule it, ledger it, keep
  going — don't pause to ask "should I continue?"
- **Spec conflicts** resolve against the spec as binding authority —
  but its premises aren't trusted blindly: a falsifiable wrong
  premise is a ruling or a stop, not silent compliance.

### P2 · RECONCILE — the done gate

Both directions, in writing:

- **Obligation → evidence.** Every row ends `met·grade` or
  `gap·reason·owner`. An `open` row blocks "done" — and quietly
  deleting open rows is the worst outcome: gaps are named, never
  dropped. Evidence stops at the obligation's endpoint, not the
  artifact's edge — a "merchant sees X" row isn't `met` by "the
  response carries X" while a hop between them drops it.
- **Artifact → obligation.** Every produced unit/section/feature
  traces to a row — orphans are scope-creep findings, named not
  silently kept.
- **Prohibitions checked by attempting to break them** — each "must
  NOT" row gets the input or condition that would violate it, run or
  traced — a prohibition verified by reading the artifact clean is
  unchecked, not `met`.
- **Verdict** on the honest scale: `complete` /
  `mostly complete (named gaps)` / `partially complete` /
  `not complete` / `unable to verify`. Material assumptions cap it:
  no `complete` while a load-bearing claim sits at `assumed`.
- **Assumption register.** The report carries one "Assumed / not
  probed" table — claim · why it wasn't probed · owner · the check
  that would settle it. `reasoned`/`assumed` on a material claim
  while a probe was reachable — or the requester askable — is a
  finding against the run, not a grade.
- **Final message** carries the exhaustive Rulings and Gaps lists —
  the only place decisions taken on the requester's behalf reach
  them.

**Cold reconcile where possible.** With a subagent tool, a fresh
context re-derives coverage from the artifacts and the spec — not
from your summary (self-assessment propagates errors; a reader who
didn't write it doesn't share the blind spot). Without one,
self-reconcile, labeled weaker in the report.

## Auditing existing work → `executor-reconciler`

Coverage audits on artifacts you didn't produce belong to the
`executor-reconciler` skill — same ledger discipline, read-only direction.

## The domain evidence table

| Domain | Obligation "met" means |
|---|---|
| code | command + output — coder's bar; executor consumes it, doesn't re-run coder's checks |
| prose/fiction | section exists + named-pass check vs outline/beats; factual claims verified at source where they matter |
| research/R&D | each question answered with graded claim + source; "couldn't verify" section present |
| design/UI | spec point → produced element trace; rendered/screenshot check where viewable |
| data/ops | a query returning the expected value/count |
| plan/meta | each slice carries its own done-evidence |
| config/infra | artifact exists + the check that reads it passes |

`executed` for non-code means *the verification ran* — opened the
source, ran the query, rendered the page — not "ran a command."

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "I remember covering that" | The ledger doesn't remember. Only written rows count. |
| "The spec was clear" | Clear to whom? If a reasonable reader could split it two ways, it's a ruling — ledger it. |
| "I said it in the report" | Disclosure isn't a ruling — the decision, the why, and the cost-if-wrong must be ledgered. |
| "It's implied" | Implied requirements are `derived:` rows — add them, don't absorb them. |
| "The spec said allow it" | Allow *what, for whom*? Every admission gets a boundary row — the variants and subjects the spec didn't name keep their old rejection. |
| "The unknown isn't checkable" | Not by you — the requester may know: ask first. What nobody reachable can answer splits the row — safe variant ships, widening check stays `open` with an owner; it doesn't dissolve. |
| "The prohibition looks held" | Reading the artifact clean isn't checking it — construct the violating input. A prohibition gets a break-attempt or it's `open`. |
| "Almost done" | `open` rows are open. The verdict is a reconciliation, not a feeling. |
| "The plan covered it" | The plan is the spec's argument, not the spec. Reconcile against the spec. |
| "I'll mention the gap in the summary" | A gap named in prose but not ledgered is a hidden gap. |
| "I read it, it's there" | Reading ≠ evidence. Grade it: executed/traced/reasoned/assumed. |
| "Good enough" | `mostly complete` is a legal verdict — say it, don't round up. |

## Red flags — STOP and go back a phase

- Work started before the ledger exists
- An obligation `met` with no evidence artifact behind it
- A relaxation obligation ticked on the admitted case alone — the
  boundary row carries the still-rejected firing cases
- A deviation, ruling, or discovered requirement missing its ledger line
- "Done" claimed with rows still `open` — or open rows quietly deleted
- A choice the spec left open, made silently — no `Ruling:` line
- Reconciling against your memory of the spec instead of the spec
- A `complete` verdict on a spec that never passed the sanity gate
- A prohibition row `met` on a clean read — no break-attempt run
- An `assumed` row on a fact the requester could have been asked

## Evidence grades — shared vocabulary

| Grade | Executor use |
|---|---|
| `executed` | the verification itself ran — command, query, source opened, page rendered |
| `traced` | followed the requirement through the artifact end to end |
| `reasoned` | derived, not checked — needs owner + named check or it's a gap |
| `assumed` | unverified — owner + named check required; never rounds up |

## Run artifacts

Runs live in the item dir — `work/<item>/` where `<item>` is the
ticket/spec id or a kebab slug (`.devin/work/` if `work/` is taken).

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); it's the one repo file a run modifies *outside the spec's own
changes*, and the report names it. (2) The ticket goes on record: name/number +
details (file path, or the ask verbatim from chat) in the item
manifest — `none — ad-hoc` when there is none. (3) Any branch created
is named for the ticket/spec (`engg-3306`) or a clear kebab slug
carrying the code — never `fix`/`patch`/opaque — and is cut from
`origin/beta` (domain-scoped fix or an ask naming master →
`origin/master`); never from local HEAD. Integration branches take
MRs only — no direct commits on `master`/`beta`; returning to a
branch that already has an MR means checking merged/head first
(canon: work convention → "Git & MR workflow"). Layout follows the
work convention exactly — no flat dumps, date-prefixed dirs, or
invented filenames. (4) Scratch probes and throwaway test files
live in `tests/` at repo root — gitignored like `work/` (append
the entry during setup). If the repo already has a real committed
`tests/`, use `work/tests/` instead — never hide real tests.

First run on an item writes the item's `manifest.md` — the card
(ask, ticket, source, links, scope — document before changes).
Each run adds `runs/NN-executor/` — the dir form because the run
ships `ledger.md` (working file) + `report.md` LAST (the reconcile
verdict + rulings + gaps + evidence), with the run header inside
report.md. Each run ends by updating the card's sections (where it
stands · bugs · MRs · test+connect · runs row) and the item's
`work/index.md` row — they are the next session's memory. Cross-run
decisions append to the card's Comments section. Resume: check
`work/` for a matching item before starting — read its
`manifest.md` first; trust its files over recollection. `work/` is
gitignored, never committed — setup step 1, not a team choice.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what the spec asked for, in plain terms.
2. **The verdict** — complete / mostly complete / partial, one line.
3. **The substance** — what was delivered against the spec; the
   exhaustive Rulings and Gaps lists with their owners — the only
   place decisions taken on the requester's behalf reach them.
4. **Verified vs assumed** — how many obligations landed
   `met·executed` vs `met·traced`; then the assumption register:
   every material claim left unprobed, each with owner + named
   check.
5. **Still open** — every gap and open ruling, each with its owner.
6. **Next action** — what happens now, or what the reader decides.

Explain the run's subject as a flow, not a file list. Cover every
part the subject touches, in the order it runs — including whatever
it touches outside the artifact: each external system, consumer,
or dependency gets a bounded explanation (what it is, why it
matters at this touch-point, and what the new behavior implies
at that boundary — duplicates, ordering, partial state) or a
named assumption with its check — never a bare name the reader
must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact that isn't checkable, the unknown is
stated — not papered over or invented.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. Obligation rows
and grades stay exact — the language around them simplifies. The
reader must be able to decide without opening a file — thin is the
failure, not length.

## Boundary — who owns what

- **`coder`** owns line correctness and the code evidence bar — code
  obligations defer to it.
- **`debugger-deep`** owns root cause — a "bug" that was never
  intended behavior escalates there, same as its own boundary.
- **`reviewer`** owns defect hunting — executor checks coverage;
  defects found get handed over, not hunted.
- **`executor-reconciler`** owns coverage audits on existing work — executor
  runs the spec forward; executor-reconciler checks it backward.
- **`plan`** (when built) owns real decomposition — executor only
  extracts obligations; an un-ledgerable spec goes upstream, not
  into a self-made plan.
- **`tester`** owns authored test artifacts — a "covered by test"
  obligation's evidence comes from a tester run, not this skill.
- **`mr-description`, `test-steps`** unchanged — this skill ends
  where claims and human instructions begin.
