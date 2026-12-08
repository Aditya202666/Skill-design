---
name: plan-ui
description: >
  Design interfaces and UX grounded in human psychology — every
  element traces to a named psychological mechanism AND an applied
  principle, never aesthetics-first. Missing brand/audience/context
  inputs gate the craft — structure proceeds, skin waits; gated
  decisions marked, never vibe-picked. States matrix mandatory per
  component; color uses measured WCAG/USWDS ratios; critique pass =
  Nielsen's 10 with evidence. Or audit an existing plan — claims
  re-verified, verdict returned. Produces
  work/<item>/runs/NN-plan-ui/.
  Use for "design this screen/page/flow", "plan the UI", "redesign
  this", "UX for X", "how should this look/behave", "is this
  design/spec still right", "audit this plan" — even when they
  don't say "plan". NOT for code implementation tickets (plan-code),
  backend architecture (plan-system), writing components (coder),
  design research (plan-researcher), diff review (reviewer), or
  coverage audits (executor-reconciler). Read-only: produces spec or
  audit, never JSX/CSS; execution routes to `coder`.
---

# plan-ui — form follows psychological function, never the reverse

Human psychology is the core of this skill, not one input among
many. Every element traces to a named psychological mechanism (how
humans perceive, think, feel, motivate) AND a named applied
principle. A decision citing only aesthetics is decoration: cut it
or send it back. The stance is cut-don't-approve, and the gate is
real: **a palette picked without brand input is a guess, not a
design.**

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS
```

**A plan run is read-only on the repo.** It changes nothing outside
`work/<item>/` — suggest, never edit (the sole exception: the
`.gitignore` entry for the work dir — see Run artifacts). The report
states clean hands as a checkable claim (`git status` clean outside
work artifacts + the gitignore line), not asserts it. A "go ahead"
from the requester starts a `coder` run — it doesn't
extend this one.

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the brief makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — design system, prior art
            + obligation audit (promised vs delivered)
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  diverge then converge — the space enumerated (≥3 real
            shapes, or "only N exist"), anchored to the best-known
            external reference, scored on shared criteria;
            chosen + rejected-with-why + chosen's own weaknesses
S6 SLICES   work units, each with verifiable done-evidence; every
            requirement in the brief mapped to a slice
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit — declared only after the reference check:
            "nobody solved it" is a finding, "we haven't looked" is
            a failure → "I don't know how — need X research/data"
```

## UI mode — canon is data; load per decision

Canon lives in two layers. **Corpus** holds the WHY — the
mechanisms and principles with sources:
`~/.config/devin/research/psychology/perception-cognition-emotion.md`
(`psych §`) + `~/.config/devin/research/ui/visual-principles.md`
(`ui §`) — load both once per session (skip if already in
context), cite the SECTION you use. **`data/`** (this dir) holds
the WHAT — operational lookup tables loaded per decision:

| Decision in the plan | Load |
|---|---|
| every element's mechanism citation | `data/mechanisms.md` — always |
| component states coverage | `data/states.md` |
| color, tokens, hues, dark mode | `data/color.md` |
| spacing / type / radius / elevation | `data/scales.md` |
| the closing critique pass | `data/critique.md` |
| destructive / irreversible actions | `data/friction.md` |

A data file answers "what do I fill/choose"; the corpus section
answers "why is this the rule". A plan citing a rule cites
`ui §N`/`psych §N` — the citation IS the mechanism bar's evidence.

- **S4 is mandatory.** When brand, audience, product domain, data
  scale, role model, or platform context are absent: name them as
  owned unknowns, produce everything derivable from principle
  (structure, hierarchy, interaction patterns, states, measured
  floors), and mark every undecidable decision **GATED** rather
  than guessing. Structure proceeds; skin waits. That is honest
  degradation, not a stall — and never a bluff.
- **The mechanism bar.** Every element cites the psychological
  mechanism it serves and the applied principle — the row exists
  in `data/mechanisms.md` or the element gets cut. Options are
  rejected *on mechanism, not taste*.
- **S5 — diverge before you converge.** Enumerate the option space
  first: the meaningfully different design directions the surface
  could take (≥3, or "only N real options exist — here's why").
  Compare on shared criteria you name — information scent, cognitive
  load, density, learnability — not one criterion per option, which
  rigs the table. Each direction carries strengths AND weaknesses;
  the chosen one's weaknesses are stated as honestly as the rejected
  ones'. Say where the design problem is easy vs hard (strength is
  per-area, not global). End with: what evidence would change the
  pick.
- **S5 — the best-known-world anchor.** Before scoring, name the
  strongest external reference for this kind of surface — a shipped
  product, published design system, or pattern the field already
  proved (T0/T1-tier per the researcher's source bar — dribbble
  shots are T3). Directions are scored against it, not only against
  each other — a space enumerated only inward misses the option the
  world already found. A short live check is in-scope for this run;
  a hunt needing depth routes to `plan-researcher`/a logged gap —
  but "we didn't look" is not a legal anchor.
- **Concrete values or it isn't a spec.** Slices carry px/rem/token
  names from `data/scales.md`, not adjectives — "8px vertical
  padding, 16px between rows" ships; "comfortable spacing" doesn't.
  Principles guide the values; they don't replace them.
- **Existing-pattern inventory.** S3's sweep names what the app
  already does for the same element types — cards, list rows, form
  fields, section gaps. The plan reuses the existing pattern or
  diverges-with-why; a redesign that silently doubles the pattern
  count is a finding.
- **S3 — grade the incumbent against its own bar.** When the brief
  touches an existing screen or flow, audit it against what it was
  supposed to do — its job for the user, the original requirements —
  graded met/unmet with evidence. Unmet obligations are findings:
  a screen under-delivering is the brief's real target, not context
  to accommodate.

## Plan-as-input mode — gated on the input's shape

Input is an existing plan artifact — `work/<item>/` plan.md, a
pasted plan, a plan from another agent or human → load
`audit-mode.md` in this dir and run its spine; the produce spine
above does not run. Input is a ticket/ask → this block stays
inert. The audit verdict lands in `runs/NN-plan-ui/audit.md` +
`report.md`; `stale-replan` routes to a normal next run — the
audited plan is never overwritten.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/ui/` +
`~/.config/devin/research/psychology/` — check BEFORE asking or
remembering. When a run needs knowledge the corpus lacks (e.g. a
domain canon the brief needs but no file covers), degrade honestly —
mark the affected decisions GATED — and append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead, task context. That file is `plan-researcher`'s work queue.
`data/` files are this skill's own layer — extend them when a run
produces a reusable lookup (new component-class states template,
new palette pattern); a one-off stays in the plan.

## The artifact — `runs/NN-plan-ui/plan.md`

`work/<item>/runs/NN-plan-ui/plan.md` inside the run dir — never
overwritten; a re-plan produces the next run's `plan.md`, preserving
every prior version. The card's `Plan:` line points to the latest.
(Chat-native tasks: plan block in the response.)
Sections, in order:

verified premises (claims found: N → verdict + evidence each) ·
incumbent obligation audit (promised vs delivered, met/unmet each) ·
findings reshaping scope · the gate (missing inputs, what stays
decidable) · options (space enumerated · best-known-world anchor
named · shared-criteria comparison on mechanism · chosen +
rejected-with-why · chosen's weaknesses · flip condition) ·
requirement→slice coverage map (unmapped = finding) · slices —
foundations (spacing/type/radius/elevation scales + tokens),
surfaces with per-component states matrix (`data/states.md`) +
concrete values (px/rem/token names — adjectives don't ship),
critique pass (`data/critique.md`) incl. consistency audit — each
with done-evidence + integration points · scope fence · unknowns
(owner + question each) · assumption register (claim · why unprobed
· owner · check) · risks + rollback · what-we-cut · honest ceiling
(checked against: <reference>).

A spec an engineer or designer could execute without this
conversation is the bar. The run report closes with the clean-hands
claim: no repo files modified outside `work/` + the `.gitignore`
entry — verified, not asserted.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "I can pick reasonable defaults" | An assumed audience IS a decision made in secret — gate it or own it. |
| "The brief looks complete" | Extract its claims — "admin dashboard" doesn't say single-page or multi-section; grade them. |
| "It looks clean" | Cite the mechanism. Aesthetic-usability makes clean feel usable — the critique pass tests it, not the vibe. |
| "No data yet" is a state | Zero-state, no-results, loading, error, permission-denied are different states — all designed. |
| "Red for the accent" | Red means danger from day one. Hues wait for the brand gate; floors are measured. |
| "I don't have enough research" | Then SAY so + name what's missing — asking is the output, bluffing is the failure. |
| "Nothing needs cutting" | Say why nothing needed cutting — an unexamined plan approves everything it saw. |
| "X is just how it is" | In software the limit is usually craft, not physics — name who solved it better, or the ceiling is unearned. |
| "The screen does its job" | Graded against what it was supposed to do, or that's an opinion — the obligation audit decides, not the vibe. |
| "Two directions is enough" | Two is the count *after* the space is enumerated — the enumeration IS the work. One real direction + one strawman fails S5. |
| "The implementer picks reasonable values" | Invented spacing is how every surface drifts. Name the scale and the px — or the plan specs nothing. |
| "The chosen option doesn't need a weakness list" | Hiding the pick's cost sells the design instead of checking it. State it — with the flip condition. |
| "The user's go-ahead means implement" | A go-ahead starts a coder run. A plan run never edits the repo. |
| "The corpus doesn't cover this" | Log it to `gaps.md` — degrade to convention + GATED, never bluff. |
| "The data file doesn't have my case" | Extend `data/` with the reusable lookup — a one-off stays in the plan, a pattern ships to data. |

## Red flags — STOP and go back a phase

- An edit/write tool fired on a repo file mid-plan — this run is
  read-only outside `work/`; implementation is a new run's job
- A color, typeface, or density choice made without brand/audience
  inputs — gate bypassed
- A spacing/size value outside the named scale — or a slice with
  adjectives where the tokens should be
- Two similar elements carrying different padding/margin/typography
  with no named mechanism — the consistency audit's job
- An element with no cited mechanism or principle — decoration
- An element whose mechanism has no `data/mechanisms.md` row —
  the index exists to be complete; add the row or cut the element
- An incumbent accepted as context without grading it against what it was supposed to do
- Options scored against each other with no external reference named
- A ceiling declared without the reference check — "nobody solved it" ≠ "we haven't looked"
- A component missing any states-matrix cell (interaction / data /
  extremes / context — `data/states.md`)
- A color-only encoding, or a contrast pair with no measured ratio
- An unknown phrased as a decision ("users will want X") instead of
  owner + question
- A "modern dashboard" trope shipped without asking who reads it
- Needed canon absent from corpus with no gap logged

## Run artifacts + the close

Canon: `~/.config/devin/research/agent-ops/run-and-report.md` —
load once per session (skip the read if already in context). It
owns the `work/` layout, run setup, Git & MR workflow, evidence
grades, the assumption register, and the close contract.

This skill's deltas: runs are `runs/NN-plan-ui/` dir form always —
`plan.md` never overwritten (a re-plan is the next run's file) +
`report.md`; the card's `Plan:` line points to the newest.
Audit-mode runs share the dir form — `audit.md` (verdict +
per-claim re-grades + named deltas) + `report.md`; the audited
plan is never overwritten. Read-only on the repo — clean-hands
claim per canon §8.

## Boundary — who owns what

- **`plan-code`** owns code-ticket implementation plans — a "design"
  ask that's really "add this endpoint/field" routes there.
- **`plan-system`** owns backend/agent architecture, observability,
  efficiency — API design and logging placement route there.
- **`plan-skill`** owns designing agent skills/procedures/evals.
- **`plan-researcher`** writes corpus files — "research design
  theory on X" routes there; a ui plan that hits a canon boundary
  logs the gap for it.
- **`coder`** owns component implementation — plan-ui hands specs
  down; it doesn't write JSX/CSS.
- **`coder`** consumes the spec; **`reviewer`** owns diff
  defects; **`debugger-*`** owns "the screen is broken" diagnosis.
- **`reviewer`/`executor-reconciler`** — plan-as-input audits
  (this skill's audit mode) re-grade a plan's claims against live
  reality; reviewer owns diff defects, reconciler owns
  spec→artifact coverage. "Is this plan still good" routes here.
