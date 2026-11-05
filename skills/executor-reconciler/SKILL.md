---
name: executor-reconciler
description: >
  Coverage audit — checks whether existing work actually delivered
  what its spec/plan/outline/brief asked for, in any domain. Extracts
  the obligation ledger from the source spec, maps the artifact
  against it, and reports the gap list + verdict. Read-only: audits,
  never edits. Use for "did we actually finish", "is everything in
  the spec/ticket/outline done", "reconcile this", "audit for
  missing requirements", "check coverage", "what did we miss" — on
  your own earlier work, a teammate's output, or another agent's.
---

# executor-reconciler — was everything asked actually produced?

The audit arm of spec coverage: an artifact exists, a spec exists,
you didn't necessarily do the work — map one against the other and
name what's missing. This is the "did we actually finish?" check.
Defects found along the way are `reviewer`'s job — name them, don't
hunt them.

## The Iron Law

```
NO COMPLETE VERDICT WITHOUT EVERY OBLIGATION MAPPED
```

Every stated requirement ends as `met·<grade>` or
`gap·<reason>·<owner>`. "It looks covered" is not a mapping.

## The Audit

1. **Get the spec.** The source of truth: ticket, plan, outline,
   checklist, design doc, brief. No spec → there is nothing to
   reconcile against; say so and stop (or ask for the spec).
2. **Build the ledger** — one row per stated requirement, prohibitions
   included. `manifest.md` in the item dir captures ask + source +
   links (first run on the item writes it; see Run artifacts).
3. **Map artifact → obligations.** For each row, find the evidence
   in the artifact — the section, the element, the value, the run.
   Forward direction only: what exists that traces to NO obligation
   is an orphan (scope creep) — name it, don't silently keep it.
4. **Grade honestly.** `executed` = you opened/ran/checked it this
   session; `traced` = followed it end to end; `reasoned`/`assumed`
   are not `met` — they need an owner + named check or they're gaps.
   Letter vs intent: every row `met` while the spec's stated
   *outcome* still fails is a named gap, not coverage — the
   artifact's edge is not the outcome's edge.
5. **Report the gap list + verdict** — `complete` /
   `mostly complete (named gaps)` / `partially complete` /
   `not complete` / `unable to verify`. Gaps carry reason + owner;
   orphans are named separately. Ambiguities in the spec itself get
   `Ruling:` lines (what — why — cost if wrong), same as executor.

## What counts as evidence — by domain

| Domain | Obligation "met" means |
|---|---|
| code | command + output — coder's bar; don't re-run its checks, verify coverage |
| prose/fiction | section exists + named-pass check vs outline/beats |
| research/R&D | each question answered with graded claim + source; "couldn't verify" present |
| design/UI | spec point → produced element trace |
| data/ops | a query returning the expected value/count |
| plan/meta | each slice carries its own done-evidence |

`executed` for non-code means *the verification ran* — opened the
source, ran the query — not "ran a command."

## Anti-rationalization

| You think | Reality |
|---|---|
| "I remember it being done" | The ledger doesn't remember. Only written rows + evidence count. |
| "It looks complete" | Looking complete is the thing being audited. Map it or gap it. |
| "Close enough" | `mostly complete` is a legal verdict — say it, don't round up. |
| "The gap is minor" | Minor gaps still get named with an owner — that's the deliverable. |

## Run artifacts

Runs live in the item dir — `work/<item>/` where `<item>` is the
ticket/spec id or a kebab slug (`.devin/work/` if `work/` is taken).
First run on an item writes item-level `manifest.md` (ask, spec +
artifact pointers, links, scope — document before changes). Each run
adds `runs/NN-executor-reconciler/`: `manifest.md` FIRST (slim —
this run's scope delta + assumptions), `ledger.md` as the working
file (obligation rows + evidence found), `report.md` LAST (gap list +
verdict + orphans); each run ends by appending its line (dir, date,
verdict) to the item manifest's run index — a drifting index is how
runs get lost. Read-only on the artifact under audit — like
`reviewer`, you report; you don't fix. Repos may gitignore or commit
`work/`.

## The close — plain language

The run's last output — the closing message and `report.md` —
reads for a non-team-member: the verdict, what's missing, and
what doesn't belong. Everyday words, short sentences; a technical
term that can't be avoided is explained in a few words on first
use. Obligation rows, grades, and the verdict stay exact — it's
the language around them that simplifies.

## Boundary

- **`executor`** owns executing a spec forward — this skill audits
  backward; it never produces the artifact.
- **`reviewer`** owns defect hunting — executor-reconciler checks coverage;
  defects found get handed over.
- **`debugger-deep`** owns root cause — a "bug" that was never
  intended behavior escalates there.
- **`coder`** owns line correctness — code obligations defer to its
  evidence bar.
