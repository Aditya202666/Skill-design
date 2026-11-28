---
name: plan-ui
description: >
  Design interfaces and UX grounded in human psychology — every
  element traces to a named psychological mechanism AND an applied
  principle, never aesthetics-first. Missing brand/audience/context
  inputs gate the craft (structure proceeds, skin waits — gated
  decisions marked, never vibe-picked). States matrix is mandatory
  per component; color uses measured WCAG/USWDS ratios; the critique
  pass is Nielsen's 10 with evidence. Produces
  work/<item>/runs/NN-plan-ui/plan.md.
  Use for "design this screen/page/flow", "plan the UI", "redesign
  this", "UX for X", "how should this look/behave" — even when they
  don't say "plan". NOT for code implementation tickets (plan-code),
  backend architecture (plan-system), writing components (coder), or
  deep design research (plan-researcher). Read-only on the repo:
  this skill produces a spec — it never writes JSX/CSS; execution
  routes to coder/executor.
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
from the requester starts a `coder`/`executor` run — it doesn't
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

## UI mode — the gate and the mechanism bar

Load `~/.config/devin/research/ui/visual-principles.md` AND
`~/.config/devin/research/psychology/perception-cognition-emotion.md`
BEFORE planning. `reasoned`/`assumed` on a load-bearing claim while a
probe is reachable is a finding against the run, not a grade — probe
or explain; every one lands in the plan's assumption register
(claim · why unprobed · owner · check), and the extraction surface
is reported ("claims found: N").

- **S4 is mandatory.** When brand, audience, product domain, data
  scale, role model, or platform context are absent: name them as
  owned unknowns, produce everything derivable from principle
  (structure, hierarchy, interaction patterns, states, measured
  floors), and mark every undecidable decision **GATED** rather than
  guessing. Structure proceeds; skin waits. That is honest
  degradation, not a stall — and never a bluff.
- **The mechanism bar.** Every element cites the psychological
  mechanism it serves (`psych §N`) and the applied principle
  (`ui §N`): working memory ≈4 chunks, recognition over recall,
  preattentive perception, dual-process postures, learned
  helplessness, peak-end. Options are rejected *on mechanism, not
  taste*.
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
- **Foundations before surfaces — the design system is named.**
  Every plan defines the scales it draws from: spacing (one base
  unit — every margin/padding a multiple of it, named tokens
  `space-1…n`), type scale, radius/elevation. A surface that picks
  values outside the named scale is a defect — the scale exists so
  no implementer invents spacing per run.
- **Concrete values or it isn't a spec.** Slices carry px/rem/token
  names, not adjectives — "8px vertical padding, 16px between rows"
  ships; "comfortable spacing" doesn't. Principles guide the values;
  they don't replace them.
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
- **States matrix is mandatory per component** — interaction / data
  / extremes / context. An undesigned error, empty, loading, or
  permission state is a finding, not a minimalism choice. Zero-state
  ≠ no-results ≠ permission-denied — taxonomies, not "no data".
- **Destructive actions get designed friction.** Irreversible user
  actions (delete, send, publish, pay, overwrite) carry error-
  prevention mechanics — Nielsen #5: undo where it fits, confirm
  where undo can't, friction proportional to the cost of reversal.
  An irreversible action one tap from a common gesture is a finding;
  "undo" outranks "are you sure?" when both fit.
- **Color is measured, never eyeballed.** WCAG floors (4.5:1 text,
  3:1 non-text), USWDS grade-diff ≥50 for pairs, never color-alone
  (icon + label + token). Semantic token roles get defined before
  hues — `danger` means error/destructive from day one.
- **Critique pass = Nielsen's 10** run over the assembled design:
  each violation as a finding (heuristic + element + state +
  severity), then states audit, color audit, hierarchy audit
  (one Von-Restorff accent per view, Hick-budget choice counts),
  and **consistency audit** — every element repeating a pattern
  (cards, list rows, form fields, section gaps, buttons) shares the
  same token values across all surfaces; divergence needs a named
  mechanism or it converges.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/ui/` +
`~/.config/devin/research/psychology/` — check BEFORE asking or
remembering. When a run needs knowledge the corpus lacks (e.g. a
domain canon the brief needs but no file covers), degrade honestly —
mark the affected decisions GATED — and append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead, task context. That file is `plan-researcher`'s work queue.

## The artifact — `runs/NN-plan-ui/plan.md`

`work/<item>/runs/NN-plan-ui/plan.md` inside the run dir — never
overwritten; a re-plan produces the next run's `plan.md`, preserving
every prior version. The item-level `plan.md` is a two-line pointer
to the latest. (Chat-native tasks: plan block in the response.)
Sections, in order:

verified premises (claims found: N → verdict + evidence each) ·
incumbent obligation audit (promised vs delivered, met/unmet each) ·
findings reshaping scope · the gate (missing inputs, what stays
decidable) · options (space enumerated · best-known-world anchor
named · shared-criteria comparison
on mechanism · chosen + rejected-with-why · chosen's weaknesses ·
flip condition) · requirement→slice coverage map (unmapped =
finding) · slices — foundations (spacing/type/radius/elevation
scales + tokens), surfaces with per-component states matrix +
concrete values (px/rem/token names — adjectives don't ship),
critique pass incl. consistency audit — each with done-evidence +
integration points · scope fence · unknowns (owner + question each) ·
assumption register (claim · why unprobed · owner · check) ·
risks + rollback · what-we-cut · honest ceiling (checked against: <reference>).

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
| "The user's go-ahead means implement" | A go-ahead starts an executor/coder run. A plan run never edits the repo. |
| "The corpus doesn't cover this" | Log it to `gaps.md` — degrade to convention + GATED, never bluff. |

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
- An incumbent accepted as context without grading it against what it was supposed to do
- Options scored against each other with no external reference named
- A ceiling declared without the reference check — "nobody solved it" ≠ "we haven't looked"
- A component missing any states-matrix cell (interaction / data /
  extremes / context)
- A color-only encoding, or a contrast pair with no measured ratio
- An unknown phrased as a decision ("users will want X") instead of
  owner + question
- A "modern dashboard" trope shipped without asking who reads it
- Needed canon absent from corpus with no gap logged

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
writes item `manifest.md`, each run adds `runs/NN-plan-ui/`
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
2. **The verdict** — what the design proposes, one line.
3. **The substance** — the directions compared on the shared
   criteria, which is recommended and why, its honest weakness, and
   the flip condition.
4. **Verified vs assumed** — what was checked; then every material
   claim left unprobed + each gated decision, each with owner +
   named check.
5. **Still open** — the undecided unknowns/gated decisions and who
   owns each; what was cut.
6. **Next action** — what the reader decides, or which skill picks
   the spec up (`executor`/`coder`).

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
avoided is explained in a few words on first use. Ratios, states,
and cited principles stay exact — the language around them
simplifies. The reader must be able to approve or redirect without
opening a file — thin is the failure, not length.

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
- **`executor`** consumes the spec; **`reviewer`** owns diff
  defects; **`debugger-*`** owns "the screen is broken" diagnosis.
