---
name: plan-ui
description: >
  Design interfaces and UX grounded in human psychology — every
  element traces to a named psychological mechanism AND an applied
  principle, never aesthetics-first. Missing brand/audience/context
  inputs gate the craft (structure proceeds, skin waits — gated
  decisions marked, never vibe-picked). States matrix is mandatory
  per component; color uses measured WCAG/USWDS ratios; the critique
  pass is Nielsen's 10 with evidence. Produces work/<item>/plan.md.
  Use for "design this screen/page/flow", "plan the UI", "redesign
  this", "UX for X", "how should this look/behave" — even when they
  don't say "plan". NOT for code implementation tickets (plan-code),
  backend architecture (plan-system), writing components (coder), or
  deep design research (plan-researcher).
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

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the brief makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — design system, prior art
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  ≥2 real approaches; chosen + rejected-with-why
S6 SLICES   work units, each with verifiable done-evidence
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit: "I don't know how — need X research/data"
```

## UI mode — the gate and the mechanism bar

Load `~/.config/devin/research/ui/visual-principles.md` AND
`~/.config/devin/research/psychology/perception-cognition-emotion.md`
BEFORE planning.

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
- **States matrix is mandatory per component** — interaction / data
  / extremes / context. An undesigned error, empty, loading, or
  permission state is a finding, not a minimalism choice. Zero-state
  ≠ no-results ≠ permission-denied — taxonomies, not "no data".
- **Color is measured, never eyeballed.** WCAG floors (4.5:1 text,
  3:1 non-text), USWDS grade-diff ≥50 for pairs, never color-alone
  (icon + label + token). Semantic token roles get defined before
  hues — `danger` means error/destructive from day one.
- **Critique pass = Nielsen's 10** run over the assembled design:
  each violation as a finding (heuristic + element + state +
  severity), then states audit, color audit, hierarchy audit
  (one Von-Restorff accent per view, Hick-budget choice counts).

## Corpus + gap logging

Domain canon: `~/.config/devin/research/ui/` +
`~/.config/devin/research/psychology/` — check BEFORE asking or
remembering. When a run needs knowledge the corpus lacks (e.g. a
domain canon the brief needs but no file covers), degrade honestly —
mark the affected decisions GATED — and append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead, task context. That file is `plan-researcher`'s work queue.

## The artifact — `work/<item>/plan.md`

`work/<item>/plan.md` at item level (chat-native tasks: plan block
in the response). Sections, in order:

verified premises (claim → verdict + evidence) · findings reshaping
scope · the gate (missing inputs, what stays decidable) · options
(chosen + rejected-with-why, on mechanism) · slices — foundations
(tokens), surfaces with per-component states matrix, critique pass —
each with done-evidence + integration points · scope fence ·
unknowns (owner + question each) · risks + rollback · what-we-cut ·
honest ceiling.

A spec an engineer or designer could execute without this
conversation is the bar.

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
| "The corpus doesn't cover this" | Log it to `gaps.md` — degrade to convention + GATED, never bluff. |

## Red flags — STOP and go back a phase

- A color, typeface, or density choice made without brand/audience
  inputs — gate bypassed
- An element with no cited mechanism or principle — decoration
- A component missing any states-matrix cell (interaction / data /
  extremes / context)
- A color-only encoding, or a contrast pair with no measured ratio
- An unknown phrased as a decision ("users will want X") instead of
  owner + question
- A "modern dashboard" trope shipped without asking who reads it
- Needed canon absent from corpus with no gap logged

## Run artifacts

Runs live in `work/<item>/` per the work convention — first run
writes item `manifest.md`, each run adds `runs/NN-plan-ui/`
(manifest + report), `plan.md` sits at item level. Resume: check
`work/` for a matching item; trust its files over recollection.

## The close — plain language

The run's last output — the closing message, and `report.md`'s
verdict — reads for a non-team-member: what the design proposes,
which decisions are gated on missing inputs and who owns them,
what was cut. Everyday words, short sentences; a technical term
that can't be avoided is explained in a few words on first use.
Ratios, states, and cited principles stay exact — it's the
language around them that simplifies.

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
