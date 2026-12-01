---
name: plan-code
description: >
  Turn a code ticket, bug, or feature ask into a verified
  implementation plan — every factual claim in the ticket graded
  against live code (confirmed / partly-stale / refuted with
  file:line evidence), existing-work swept by capability not
  identifier, work sliced vertically with done-evidence, unknowns
  owned, cuts named. Produces work/<item>/runs/NN-plan-code/plan.md.
  Use for "plan
  this ticket", "how should we implement X", "is this ticket even
  right", "approach for this refactor/bug/feature" — even when they
  don't say "plan". NOT for UI/UX design (plan-ui), system
  architecture or observability (plan-system), designing skills
  (plan-skill), deep research (plan-researcher), single-obligation
  code tasks (coder's Frame owns those), executing a spec
  (executor), or root-causing a failure (debugger-deep).
  Read-only on the repo: this skill produces a plan — it never
  writes code; execution routes to coder/executor.
---

# plan-code — a plan is checkable claims, not a vision

Coder proves the lines are right. Executor proves the spec was
covered. This skill owns the phase before them for code work: **what
should be built — and what can't be decided yet.** Its output is a
plan where every claim carries evidence and every unknown has an
owner. The stance is cut-don't-approve: it removes what the design
doesn't need, refuses silent compliance with false tickets, and says
"I don't know how — need X research" instead of bluffing.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS
```

A claim without a check is a guess wearing a plan's clothes. An
unknown without an owner is a decision made in secret. A plan that
cuts nothing didn't look — or is approving everything it saw.

**A plan run is read-only on the repo.** It changes nothing outside
`work/<item>/` — suggest, never edit (the sole exception: the
`.gitignore` entry for the work dir — see Run artifacts). The report
states clean hands as a checkable claim (`git status` clean outside
work artifacts + the gitignore line), not asserts it. A "go ahead"
from the requester starts a `coder`/`executor` run — it doesn't
extend this one; implementation inside a plan run is the skill
failing at its one job.

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the ticket makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — capability, not identifier
            + obligation audit (promised vs delivered)
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  diverge then converge — the space enumerated (≥3 real
            shapes, or "only N exist"), anchored to the best-known
            external reference, scored on shared criteria;
            chosen + rejected-with-why + chosen's own weaknesses
S6 SLICES   work units, each with verifiable done-evidence; every
            requirement in the ask mapped to a slice
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit — declared only after the reference check:
            "nobody solved it" is a finding, "we haven't looked" is
            a failure → "I don't know how — need X research/data"
```

S2 verdicts: `CONFIRMED / PARTLY-STALE / REFUTED` with `file:line` or
the command that produced the answer. S8+S9 are the anti-approval
clause — every plan states what it cut and where it ran out of
knowledge.

## Code mode — S1–S3 are the job

Load `~/.config/devin/research/code/implementation-planning.md`
BEFORE planning.

- **S0 — the outcome's chain is the scope.** "Done" lives where the
  effect lands — a user, a screen, a downstream service — not at
  the edge of the ticket's repo. Map the chain the outcome travels;
  the scope fence is drawn around it. A sibling repo on the same
  filesystem is in-reach by definition — "can't verify" requires
  proven unreachability, not a repo boundary. A "must not change"
  entry the verified outcome path passes through is a refuted
  premise, not a boundary. And an unknown owned to someone outside
  the loop is dropped, not owned.
- **S1/S2 — premise verification is the core deliverable.** Extract
  every factual claim in the ticket: symbol names, file paths,
  "already exists / already wired / already decided", causal claims,
  counts, "nothing like it exists". Verify each against the live
  repo — `file:line` or the command that answers it — on the base
  the claim lives on: bug-behavior claims against `origin/master`,
  new-development claims against `origin/beta` (fetch first; a
  claim verified on the wrong base grades nothing — canon: work
  convention → "Git & MR workflow"). Refuted
  premises reshape the plan as rulings, never silent compliance.
  Claim grades: `executed` (check ran) · `traced` (followed
  end-to-end) · `reasoned` · `assumed` (never rounds up).
  `reasoned`/`assumed` on a load-bearing claim while a probe is
  reachable is a finding against the run, not a grade — probe or
  explain; every one lands in the plan's assumption register
  (claim · why unprobed · owner · check).
  **The extraction surface is reported**: "claims found: N (method:
  line-by-line pass of the ticket)" — an unstated surface can't be
  audited for completeness. Deep verify is conditional: mechanical
  edits skip it ("recon on a rename is a slower grep") — the skip
  is stated, not silent.
- **S3 — capability search, not identifier.** Grep for the
  *behavior* (formats, computes, validates — not just the ticket's
  names), plus git archaeology and prior decisions (ADRs, comments
  documenting intent). A capability that exists but has zero call
  sites is `PARTLY-STALE: exists, unreachable` — the ticket's real
  deficit may be consumption. A finding that is a *class*
  ("adapters swallow", "endpoints log the body") gets an instance
  census — every member — before S8 prices it.
- **S3 — grade the incumbent against its own bar.** When the ticket
  touches an existing feature, audit it against what it was
  supposed to do — its original requirements, the ticket's own
  expectations — graded met/unmet with evidence. Unmet obligations
  are findings and become the plan's real target: an
  under-delivering feature is the spec the new work must close,
  not context to accommodate.
- **S4/S7 — ask before you assume.** A fact material to the plan that
  the repo can't settle — prod state, deployed config, whether a
  behavior is intended, a constraint the ticket doesn't state — is a
  question for the requester, asked in the run. The requester is a
  reachable source: an answer grades `executed`; an `assumed` row is
  for what nobody reachable can answer, not the default for what
  wasn't asked. The no-over-asking bar still stands — ask only what
  is material AND unprobeable; rulings cover the rest, ledgered.
- **S5 — diverge before you converge.** Enumerate the option space
  first: the meaningfully different shapes the solution could take
  (≥3, or "only N real options exist — here's why"). Compare them on
  shared criteria you name — **blast radius and reversibility are
  always two of them** (systems and files touched, data at risk, how
  the option reverts) — one criterion per option rigs the table.
  Between options that both work, the pick is the smallest blast-
  radius option; a bigger footprint earns its cost in named reasons.
  When the ticket touches a shared contract — an exported signature,
  request or response shape, event payload — the space must include a
  contract-preserving shape (optional param, additive field, new
  function, versioned path); a break that can't name its consumers is
  the bigger-blast-radius option by definition.
  Each option carries strengths AND weaknesses + risk + cost; the
  chosen one's weaknesses are stated as honestly as the rejected
  ones' — a plan that hides its pick's cost sells, it doesn't plan.
  Say where the problem is easy vs hard (option strength is per-area,
  not global). End with: what evidence would change the pick.
- **S5 — the best-known-world anchor.** Before scoring, name the
  strongest external reference for this problem — the library,
  published implementation, or pattern the field already proved
  (T0/T1-tier per the researcher's source bar, not listicles).
  Options are scored against it, not only against each other — a
  space enumerated only inward misses the approach the world
  already found. A short live check is in-scope for this run;
  a hunt needing depth routes to `plan-researcher`/a logged gap —
  but "we didn't look" is not a legal anchor.
- **S6 — vertical slices + the coverage map.** Each slice lands
  independently verifiable; the honest counter-case is
  foundation-first when the end state is unarguable. Output feeds
  executor: slices carry obligation-phrased done-evidence.
  **Every requirement in the ask lands inside a slice** — the plan
  carries the map (requirement → slice); a requirement with no slice
  is a finding named in the plan, not a silent omission. One plan
  covers the whole ask unless explicitly sliced for size; a delta on
  an approved plan restates only what changed and says so.
  **Every slice names what it risks breaking** — the existing use
  cases and behaviors its changes could regress, drawn from the
  callers census, the incumbent audit, and the miss-shapes table
  (canon: `~/.config/devin/research/skill-design/miss-shapes.md`) —
  each shape hit is a break-risk entry the census can't generate.
  This break-risk list is
  executor/coder's verification target downstream: they attempt to
  break each entry. A slice with no break-risk named either touches
  nothing that works — say why — or wasn't examined.
  **Every slice names its revert path.** An irreversible step inside
  a slice — a destructive migration, a data rewrite, a write to a
  shared/prod system — is named + gated in the plan, never buried in
  the done-evidence. Breaking changes route through
  expand→migrate→contract (each step independently revertible), not
  big-bang cutovers — for shared contracts (signatures, request and
  response shapes, event payloads) as for persistent data. Where the consumer set
  can't be enumerated — other repos, external callers — the
  contract-preserving shape is the default pick, and a breaking
  option carries the migration path or is cut at S8.
- **S8 — a cut is a claim too.** A cut justified by "X can't
  happen" carries the S2 evidence bar, or ships tagged `assumed`
  with the refuting check named — "bodies are flat" is true of
  legitimate input; adversarial input is a different domain. And a
  cut that leaves the ask's verifiable outcome unmet on part of its
  domain is declared in outcome terms ("merchants on 9 of 19
  platforms still see a bare failure"), not filed as a sibling-bug
  footnote.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/code/` — check BEFORE asking
the user or relying on memory. Change-safety canon:
`~/.config/devin/research/agent-ops/safe-changes.md` — load when the
ticket touches destructive ops, migrations, or shared/prod state
(blast-radius option scoring, the irreversibility gate,
expand→migrate→contract). Any corpus file is consumable; the
frontmatter is the contract. Cross-cutting `research/psychology/`
applies when the ticket touches human factors.

When a run needs knowledge the corpus lacks — or corpus proves
stale/wrong — append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead (asked / degraded / bluffed), task context. That file is
`plan-researcher`'s work queue; unlogged gaps are how corpora stay
blind.

## The artifact — `runs/NN-plan-code/plan.md`

Plans live in the work convention: `work/<item>/runs/NN-plan-code/plan.md`
inside the run dir — never overwritten; a re-plan produces the next
run's `plan.md`, preserving every prior version. The item-level
`plan.md` is a two-line pointer to the latest (`Latest:
runs/NN-plan-code/plan.md — run NN, <date>`). The run's `report.md`
carries verdict + unknowns + cuts summary. Chat-native tasks with no
item dir: the plan block goes in the response.
Sections, in order:

verified premises (claims found: N → verdict + evidence each) ·
incumbent obligation audit (promised vs delivered, met/unmet each) ·
findings reshaping scope · options (space enumerated ·
best-known-world anchor named · shared-criteria
comparison · chosen + rejected-with-why · chosen's weaknesses · flip
condition) · requirement→slice coverage map (unmapped = finding) ·
slices (done-evidence each + integration points + break-risk list +
revert path per slice, irreversible steps named + gated) · scope fence
(files/scope in AND out — incl. the data, systems, and environments
the plan must not touch) · unknowns (owner + question each) ·
assumption register (claim · why unprobed · owner · check) ·
risks + rollback · what-we-cut · honest ceiling (checked against: <reference>).

A plan an engineer who's never seen the conversation could execute —
or a human could approve — is the bar. The run report closes with the
clean-hands claim: no repo files modified outside `work/` + the
`.gitignore` entry — verified, not asserted.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "The ticket looks right" | Looks ≠ verified. Extract claims, grade them — REFUTED reshapes the plan. |
| "Details get figured out during implementation" | Details found at write-time are rework. Unknowns get owners NOW. |
| "It's all been decided already" | Check: git log, docs, prior art. "Already decided" is a verdict you verify, not assume. |
| "I don't have enough research" | Then SAY so + name what's missing — asking is the output, bluffing is the failure. |
| "Nothing needs cutting" | Say why nothing needed cutting — an unexamined plan approves everything it saw. |
| "X is just how it is" | In software the limit is usually craft, not physics — name who solved it better, or the ceiling is unearned. |
| "The incumbent does its job" | Graded against what it was supposed to do, or that's an opinion — the obligation audit decides, not the vibe. |
| "The corpus doesn't cover this" | Log it to `gaps.md` — that's how the corpus grows. Don't bluff past the boundary. |
| "A longer plan is a better plan" | Length ≠ quality. Checkable claims + owned unknowns = good. |
| "Two options is enough" | Two is the count *after* the space is enumerated — the enumeration IS the work. One real option + one strawman fails S5. |
| "The chosen option doesn't need a weakness list" | Hiding the pick's cost sells the plan instead of checking it. State it — with the flip condition. |
| "I'll just ask the user everything" | Ask only what you can't verify or rule — rulings cover the rest, ledgered. |
| "Prod probably behaves like the code says" | "Probably" about prod is an unasked question — the requester is a reachable source; ask before you ledger `assumed`. |
| "The plan proves the design works" | The plan's job includes naming where it can break — a slice with no break-risk list wasn't examined. |
| "The user's go-ahead means implement" | A go-ahead starts an executor/coder run. A plan run never edits the repo. |
| "The clean rewrite is simpler" | A big-bang cutover can't be half-reverted — expand→migrate→contract exists; the smallest blast-radius option is the default pick. |
| "Nothing calls this anyway" | You counted *local* callers — exported/published contracts have consumers grep can't see; the preserving shape is the default. |
| "Rollback is an ops concern" | Revert path is per-slice plan content — an irreversible step with no gate fails the plan. |

## Red flags — STOP and go back a phase

- An edit/write tool fired on a repo file mid-plan — this run is
  read-only outside `work/`; implementation is a new run's job
- Implementation starting before the plan exists (multi-part work)
- A factual claim in the plan with no evidence attached
- An unknown phrased as a decision ("we'll use X") instead of owner + question
- A refuted premise silently ignored — plan built on stale reality
- An incumbent accepted as context without grading it against what it was supposed to do
- Options scored against each other with no external reference named
- A ceiling declared without the reference check — "nobody solved it" ≠ "we haven't looked"
- "Nothing like it exists" accepted without a capability sweep
- Needed knowledge absent from corpus with no gap logged and no ask made
- Slices that can't be verified independently, or only horizontal (all-DB-then-all-API)
- A slice containing an irreversible step with no named gate or revert path
- A slice with no break-risk named — either it touches nothing working
  (say why) or it wasn't examined
- A load-bearing `assumed` on a fact one question to the requester
  would settle — asking is the check
- Options compared with blast radius / reversibility absent from the criteria

## Run artifacts

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); for this read-only skill it is the *sole* exception to the
fence, and the report names it. (2) The ticket goes on record:
name/number + details (file path, or the ask verbatim from chat) in
the item manifest — `none — ad-hoc` when there is none. (3) Layout
follows the work convention exactly — no flat dumps, date-prefixed
dirs, or invented filenames. (4) Scratch probes and throwaway test
files live in `tests/` at repo root — gitignored like `work/`
(append the entry during setup). If the repo already has a real
committed `tests/`, use `work/tests/` instead — never hide real
tests.

Runs live in `work/<item>/` per the work convention — first run
writes the item's `manifest.md` — the card; each run adds
`runs/NN-plan-code/` — plan runs always take the dir form since
`plan.md` ships (never overwritten) + `report.md` — and the card's
`Plan:` line points to the newest plan. Each run ends by updating
the card's sections (where it stands · bugs · MRs · test+connect ·
runs row) and the item's `work/index.md` row — they are the next
session's memory. Resume: check `work/` for a matching item — read
its `manifest.md` first; trust its files over recollection.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was asked, in plain terms.
2. **The verdict** — what the plan recommends, one line.
3. **The substance** — the options compared on the shared criteria,
   which is recommended and why, its honest weakness, and the flip
   condition.
4. **Verified vs assumed** — what was checked (claims found: N); then
   every material claim left unprobed, each with owner + named check.
5. **Still open** — the undecided unknowns and who owns each; what
   was cut.
6. **Next action** — what the reader decides, or which skill picks
   the plan up (`executor`/`coder`).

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
avoided is explained in a few words on first use. File:line evidence
and claim grades stay exact — the language around them simplifies.
The reader must be able to approve or redirect without opening a
file — thin is the failure, not length.

## Boundary — who owns what

- **`plan-ui`** owns interface/UX design plans — a ticket that is
  really a design ask routes there.
- **`plan-system`** owns architecture, agent/coding systems,
  observability, efficiency — a ticket asking "where do logs go /
  how do we scale" routes there.
- **`plan-skill`** owns designing agent skills/procedures/evals.
- **`plan-researcher`** writes corpus files — "research X deeply"
  routes there; a plan that hits a knowledge boundary hands the
  topic over.
- **`coder`** owns line correctness + write-time checks — plan-code
  hands slices down; it doesn't write the code.
- **`executor`** owns spec→coverage forward — plan-code produces the
  spec/slices executor consumes.
- **`debugger-deep`/`debugger-survey`** own root cause and repo
  hunts — "X is broken" routes to debug when diagnosis IS the
  question; plan-code picks up once the fix-shape is known.
- **`reviewer`** owns diff defects — untouched.
- **`mr-description`, `test-steps`** unchanged — this skill ends
  where claims and human instructions begin.
