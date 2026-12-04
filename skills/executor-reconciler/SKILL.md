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
   links (first run on the item writes it; see Run artifacts). The
   extraction surface is reported — "obligations: N (from spec
   sections a–f; method: line-by-line pass)"; an unstated surface
   can't be audited for completeness.
3. **Map artifact → obligations.** For each row, find the evidence
   in the artifact — the section, the element, the value, the run.
   Forward direction only: what exists that traces to NO obligation
   is an orphan (scope creep) — name it, don't silently keep it.
4. **Grade honestly.** `executed` = you opened/ran/checked it this
   session; `traced` = followed it end to end; `reasoned`/`assumed`
   are not `met` — they need an owner + named check or they're gaps.
   Letter vs intent: every row `met` while the spec's stated
   *outcome* still fails is a named gap, not coverage — the
   artifact's edge is not the outcome's edge. Prohibition rows get
   break-attempts where constructible: a "must NOT" verified by
   reading the artifact unchanged is `traced` at best — the
   violating input is the check. And `assumed` is the last resort:
   a material fact the requester can settle — prod state, intended
   behavior — gets asked during the audit, not ledgered unasked; an
   unasked `assumed` on a requester-knowable fact is a finding.
5. **Report the gap list + verdict** — `complete` /
   `mostly complete (named gaps)` / `partially complete` /
   `not complete` / `unable to verify`. Gaps carry reason + owner;
   orphans are named separately. Ambiguities in the spec itself get
   `Ruling:` lines (what — why — cost if wrong), same as executor.
   **Assumption register + cap:** the report carries one "Assumed /
   not probed" table — claim · why unprobed · owner · check; a
   `reasoned`/`assumed` on a material claim while a probe was
   reachable — or the requester askable — is a finding, and no
   `complete` verdict ships while a load-bearing claim sits unprobed.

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
| "The prohibition looks held" | A clean read isn't a check — construct the violating input, or the row isn't `met`. |
| "Prod can't be checked" | The requester may know — ask. `assumed` is for what nobody reachable can answer. |

## Run artifacts

Runs live in the item dir — `work/<item>/` (`<item>` = ticket/spec id
or kebab slug; `.devin/work/` if `work/` is taken).

Setup, every run: (1) `work/` gitignored — check `.gitignore`, append
if absent (create if needed); sole repo edit for this read-only skill,
and the report names it. (2) Ticket on record in the item manifest —
name/number + details, or the ask verbatim. (3) Layout per the work
convention — no flat dumps, date dirs, or invented filenames. (4)
Scratch probes/tests in `tests/` at repo root, gitignored like
`work/` (`work/tests/` if the repo has a real committed `tests/`).

First run writes the item's `manifest.md` — the card (ask, ticket,
spec + artifact pointers, links, scope). Each run adds
`runs/NN-executor-reconciler/` — dir form (ships `ledger.md` +
`report.md`: gap list + verdict + orphans). Read-only on the audited
artifact — report, don't fix; the report states clean hands as a
checkable claim (`git status` clean outside `work/` + the gitignore
entry). Each run ends by updating the card's living sections +
`work/index.md` — the next session's memory. `work/` is gitignored,
never committed.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was audited against what spec, in plain
   terms.
2. **The verdict** — complete / mostly complete / partial, one line.
3. **The substance** — what's missing (the gap list, each with owner)
   and what doesn't belong (the orphans).
4. **Verified vs assumed** — obligations checked: N — how many
   `met·executed` vs weaker grades; then the assumption register:
   every material claim left unprobed, each with owner + named
   check.
5. **Still open** — every unmapped obligation and who owns it.
6. **Next action** — what happens now, or what the reader decides.

Explain the run's subject as a flow, not a file list — every part it
touches in run order; each external system/consumer/dependency gets a
bounded explanation (what it is, why it matters here, what the new
behavior implies at that boundary) or a named assumption with its check
— never a bare name. Terms defined at first use; uncheckable facts
stated, never invented. Bullets; file/code refs are links.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. Obligation rows,
grades, and the verdict stay exact — the language around them
simplifies. The reader must be able to decide without opening a
file — thin is the failure, not length.

## Boundary

- **`executor`** owns executing a spec forward — this skill audits
  backward; it never produces the artifact.
- **`reviewer`** owns defect hunting — executor-reconciler checks coverage;
  defects found get handed over.
- **`debugger-deep`** owns root cause — a "bug" that was never
  intended behavior escalates there.
- **`coder`** owns line correctness — code obligations defer to its
  evidence bar.
- **`tester`** owns authored test artifacts — a "covered by test"
  obligation's evidence is a tester run's kill ledger or a suite
  entry that exists and kills; "code works" doesn't tick it.
