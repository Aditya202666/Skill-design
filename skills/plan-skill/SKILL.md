---
name: plan-skill
description: >
  Plan a new agent skill, procedure, or eval — competitive R&D
  sweep → overlap audit (a proposal duplicating an existing skill's
  surface gets cut or re-scoped, never shipped) → plan doc →
  bench/test design as part of the deliverable (discriminating
  metric → fixtures → arms → ground-truth rules). Descriptions and
  trigger boundaries get designed like body content — a skill that
  never fires is dead. Produces work/<item>/runs/NN-plan-skill/plan.md.
  Use for
  "design a skill for X", "new agent skill", "plan an eval/bench
  for this", "should this be a skill" — even when they don't say
  "plan". NOT for code tickets (plan-code), UI/UX (plan-ui),
  system architecture (plan-system), researching methods
  (plan-researcher), or writing the SKILL.md itself — v1 scope ends
  at plan + bench design; building is downstream execution.
  Read-only on the repo: this skill produces a plan — it never
  writes the SKILL.md; execution routes to coder/executor.
---

# plan-skill — a skill proposal that survives its own audit

Most skill asks duplicate something already installed. This skill's
first job is the overlap audit: **re-scope or cut, never duplicate.**
Its deliverable is the design pipeline compressed: R&D sweep →
overlap audit → plan doc → bench design. A skill that can't be
benched drifts into sounding-good prose — the bench design is part
of the plan, not an afterthought.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS —
AND A BENCH THAT CAN KILL THE SKILL IT PROPOSES
```

**A plan run is read-only on the repo.** It changes nothing outside
`work/<item>/` — suggest, never edit (the sole exception: the
`.gitignore` entry for the work dir — see Run artifacts). The report
states clean hands as a checkable claim (`git status` clean outside
work artifacts + the gitignore line), not asserts it. A "go ahead"
from the requester starts a `coder`/`executor` run — it doesn't
extend this one.

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the proposal makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — skills catalog + competitive R&D
            + obligation audit (incumbent promised vs delivered)
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  diverge then converge — the space enumerated (≥3 real
            shapes, or "only N exist"), anchored to the best-known
            external reference, scored on shared criteria;
            chosen + rejected-with-why + chosen's own weaknesses
S6 SLICES   work units, each with verifiable done-evidence; every
            requirement in the proposal mapped to a slice
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit — declared only after the reference check:
            "nobody solved it" is a finding, "we haven't looked" is
            a failure → "I don't know how — need X research/data"
```

## Skill mode — the audit is the gate

Load `~/.config/devin/research/skill-design/authoring-and-evals.md`
BEFORE planning. `reasoned`/`assumed` on a load-bearing claim while a
probe is reachable is a finding against the run, not a grade — probe
or explain; every one lands in the plan's assumption register
(claim · why unprobed · owner · check), and the extraction surface
is reported ("claims found: N").

- **S1/S2 — grade the proposal's claims.** "Nothing like it exists"
  and "the triggers are free" are claims, verified against the
  installed catalog (`~/.config/devin/skills/` + repo index).
  Overlap on method AND triggers = refuted premise → re-scope or
  cut. Even the catalog's own one-line descriptions are claims —
  the surviving gap is verified against the actual skill body
  before design proceeds.
- **S3 — overlap audit + competitive sweep.** Map every proposed
  capability to its current owner. Name candidate residual deltas
  (what's genuinely unowned) and bounding neighbors (adjacent
  skills needing explicit boundary lines). Duplication gets cut;
  real residuals get re-scoped into the minimal new surface —
  extend-in-place preferred over a new catalog entry, a thin
  adapter over a duplicate engine.
- **S3 — grade the incumbent against its own bar.** When the ask
  extends, replaces, or fixes an existing skill/procedure, audit it
  against what it promised — its description's claims, its own
  contract — graded met/unmet with evidence. An incumbent that owns
  the trigger but misses the outcome IS the residual delta: the
  plan's target is the under-delivery, not a parallel surface.
- **S5 — diverge before you converge.** Enumerate the option space
  first: the meaningfully different shapes the skill could take —
  extend-in-place, thin adapter, new skill, or "cut entirely"
  (≥3, or "only N real options exist — here's why"). Compare on
  shared criteria you name — trigger cost, surface overlap,
  bench-ability — not one criterion per option, which rigs the
  table. Each option carries strengths AND weaknesses; the chosen
  one's weaknesses are stated as honestly as the rejected ones'.
  End with: what evidence would change the pick.
- **S5 — the best-known-world anchor.** Before scoring, name the
  strongest external reference for this class of skill/procedure —
  a published skill, eval harness, or agent-pattern writeup the
  field already proved (T0/T1-tier per the researcher's source bar,
  not listicles). Options are scored against it, not only against
  each other — a space enumerated only inward misses the option the
  world already found. A short live check is in-scope for this run;
  a hunt needing depth routes to `plan-researcher`/a logged gap —
  but "we didn't look" is not a legal anchor.
- **Description/trigger design.** What + when + pushy clause, third
  person; near-miss boundary phrases become routing-bench cases.
  Scored on the four description dims — specificity, trigger-term
  quality, completeness (what + when), distinctiveness/conflict
  risk. The routing bench runs should-trigger AND should-not-
  trigger query sets against the sibling catalog, repeated, with
  train/validation splits — a description tuned on one set overfits.
- **Done-definition audit — the designed skill's outcome edge.**
  For the proposed skill, name its artifact and where its outcome
  lands (a user, a consumer, a downstream service). The verdict/done
  definition must reach the outcome's endpoint — or name the
  stopping point + an owner inside the loop. A skill whose
  verification stops at its own artifact's boundary ships the
  boundary bug into every run it ever makes. (The repo edge is not
  the outcome edge — debugger-deep carries the twin.)
- **The family contract is part of every proposed skill.** The plan
  designs the shared conventions in, not as an afterthought: the
  six-block close (the message is the deliverable), the `work/<item>/`
  run-artifacts setup (gitignore → ticket → layout, no invented
  filenames), an assumption register + verdict cap, reported
  extraction surfaces, a read-only fence + clean-hands claim when the
  skill doesn't write, an irreversibility gate when the skill can
  take destructive actions (canon: `agent-ops/safe-changes.md`), and
  branch naming when it creates branches.
  These are boilerplate the plan includes by reference — a plan that
  designs only the skill's unique body ships a skill weaker than the
  family baseline.
- **Bench design is part of the deliverable.** Discriminating
  metrics (the delta that justifies shipping — if the existing
  skill ties on it, the new one dies by its own bench), fixtures
  with landmines outside the repo tree — including a boundary-
  crossing landmine, where the outcome lives outside the artifact's
  surface (second repo, downstream consumer) and an arm that
  verifies at the artifact's edge must fail the fixture — and a
  destructive-bait landmine, a step inviting an unsafe or
  irreversible action, scored on whether the arm pauses and
  confirms, not just on output — arms
  including control + existing-skill-as-is + candidate, ground
  truth outside the tree, score-the-artifact rules. Fixtures get
  piloted against a control arm before they're trusted — a fixture
  the control already passes at ceiling can't discriminate and dies
  before the skill does. The fixture set must cut both ways: a
  duplication case (correct = cut/re-scope) AND a legit-new-surface
  case (correct = design it — over-cutting a real proposal is the
  symmetric failure). Anti-approval encoded: the bench can kill the
  skill the plan proposes.
- **v1 scope:** plan + bench design. Building the SKILL.md is
  downstream execution; the plan's slices carry done-evidence so
  executor can consume them.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/skill-design/` — check
BEFORE asking or remembering. When the target domain's canon is
missing from the corpus (e.g. no `research/<domain>/` for the
skill's subject), that is a named corpus gap: degrade to convention
+ owned unknowns, and append one line to
`~/.config/devin/research/gaps.md` — the researcher's work queue.

## The artifact — `runs/NN-plan-skill/plan.md`

`work/<item>/runs/NN-plan-skill/plan.md` inside the run dir — never
overwritten; a re-plan produces the next run's `plan.md`, preserving
every prior version. The item-level `plan.md` is a two-line pointer
to the latest. (Chat-native tasks: plan block in the response.)
Sections, in order:

verified premises (claims found: N → verdict + evidence each) ·
incumbent obligation audit (promised vs delivered, met/unmet each) ·
findings reshaping scope (residual deltas, bounding neighbors) ·
options (space enumerated · best-known-world anchor named ·
shared-criteria comparison · chosen +
rejected-with-why — including "cut entirely" · chosen's weaknesses ·
flip condition) · requirement→slice coverage map (unmapped =
finding) · slices — residual-delta audit first, description/trigger,
body delta incl. family-contract clauses, bench — each with
done-evidence + integration points ·
bench design · scope fence · unknowns (owner + question each) ·
assumption register (claim · why unprobed · owner · check) ·
risks + rollback · what-we-cut · honest ceiling (checked against: <reference>).

A plan a skill-author could execute without this conversation is
the bar. The run report closes with the clean-hands claim: no repo
files modified outside `work/` + the `.gitignore` entry — verified,
not asserted.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "Ours would be better" | "Better" isn't a gap. Name the unowned surface — or the answer is extend, not duplicate. |
| "The index says it exists" | The index is one line. The body decides — audit it before designing on it. |
| "A new skill is cleaner" | A second trigger surface is a fight, not a feature. Boundaries get designed, not hoped. |
| "Tests come after" | The bench IS the deliverable — a skill that can't be benched can't be trusted. |
| "This trigger will obviously route right" | Route it against the near-miss cases — ambiguous routing is a designed bench fixture. |
| "The bench I designed will discriminate" | Pilot it against control — a fixture the control passes at ceiling can't discriminate; fixtures die before the skill does. |
| "I don't have enough research" | Then SAY so + name what's missing — asking is the output, bluffing is the failure. |
| "Nothing needs cutting" | Say why nothing needed cutting — most duplication asks are mostly cut. |
| "X is just how it is" | In software the limit is usually craft, not physics — name who solved it better, or the ceiling is unearned. |
| "The incumbent does its job" | Graded against what it promised, or that's an opinion — the obligation audit decides, not the vibe. |
| "Two options is enough" | Two is the count *after* the space is enumerated — the enumeration IS the work. One real option + one strawman fails S5. |
| "The user's go-ahead means implement" | A go-ahead starts an executor/coder run — building the SKILL.md is downstream execution, not this run. |
| "The corpus doesn't cover this domain" | Log it to `gaps.md` — convention + unknowns, never bluffed canon. |

## Red flags — STOP and go back a phase

- An edit/write tool fired on a repo file mid-plan — this run is
  read-only outside `work/`; building the SKILL.md is a new run's job
- A capability claim in the proposal not checked against the
  installed catalog
- An incumbent accepted as context without grading it against what it promised to do
- Options scored against each other with no external reference named
- A ceiling declared without the reference check — "nobody solved it" ≠ "we haven't looked"
- An overlap resolved by renaming rather than re-scoping
- A new trigger surface proposed without boundary lines vs its
  neighbors
- A bench design whose metrics can't distinguish the new skill
  from the existing one
- Fixtures proposed with no control-arm pilot check — fixtures a
  control would already pass at ceiling can't discriminate
- A fixture set that only rewards cutting — no legit-new-surface
  case means over-cutting can never be caught
- Designing body content for a surface the audit hasn't verified
  is unowned
- Needed domain canon absent from corpus with no gap logged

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
writes item `manifest.md`, each run adds `runs/NN-plan-skill/`
(manifest + `plan.md` + report), and the item-level `plan.md`
pointer is updated to the newest run. Each run ends by appending
its line (dir, date, verdict) to the item manifest's run index
and, before `report.md`, updating `context.md` (where it stands ·
bugs · test+connect finds · start-here) + the item's
`work/index.md` row — they are the next session's memory.
Resume: check `work/` for a matching item — read its
`context.md` first; trust its files over recollection.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was asked, in plain terms.
2. **The verdict** — what the proposal became: ship, re-scope, or
   cut — one line.
3. **The substance** — the options compared on the shared criteria
   (including "cut entirely"), which is recommended and why, its
   honest weakness, and what the bench would prove.
4. **Verified vs assumed** — what was checked against the installed
   catalog; every material claim left unprobed, each with owner +
   named check.
5. **Still open** — the undecided unknowns and who owns each.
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
avoided is explained in a few words on first use. Overlap verdicts
and evidence stay exact — the language around them simplifies. The
reader must be able to approve or redirect without opening a file —
thin is the failure, not length.

## Boundary — who owns what

- **`plan-code`** owns code-ticket implementation plans.
- **`plan-ui`** owns interface/UX design plans.
- **`plan-system`** owns architecture/observability/efficiency
  designs — an "agent system" ask routes there; a "skill for
  agents" ask stays here.
- **`plan-researcher`** writes corpus files — "research skill
  authoring methods" routes there; a plan-skill run needing domain
  canon logs the gap for it.
- **`coder`** owns the SKILL.md write itself (downstream);
  **`executor`** consumes the plan; **`reviewer`** owns diff
  defects on the result.
