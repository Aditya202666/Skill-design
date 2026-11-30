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

Runs live in the item dir — `work/<item>/` where `<item>` is the
ticket/spec id or a kebab slug (`.devin/work/` if `work/` is taken).

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); for this read-only skill it is the *sole* exception to the
fence, and the report names it. (2) The ticket goes on record:
name/number + details (file path, or the ask verbatim) in the item
manifest. (3) Layout follows the work convention exactly — no flat
dumps, date-prefixed dirs, or invented filenames. (4) Scratch
probes and throwaway test files live in `tests/` at repo root —
gitignored like `work/` (append the entry during setup). If the
repo already has a real committed `tests/`, use `work/tests/`
instead — never hide real tests.

First run on an item writes the item's `manifest.md` — the card
(ask, ticket, spec + artifact pointers, links, scope — document
before changes). Each run adds `runs/NN-executor-reconciler/` —
the dir form because the run ships `ledger.md` (obligation rows +
evidence found) + `report.md` (gap list + verdict + orphans), run
header inside report.md. Each run ends by updating the card's
sections (where it stands · bugs · MRs · test+connect · runs row)
and the item's `work/index.md` row — they are the next session's
memory. Read-only on the artifact under audit — like
`reviewer`, you report; you don't fix — and the report states clean
hands as a checkable claim: no repo files modified outside `work/` +
the `.gitignore` entry, verified (`git status`), not asserted. `work/`
is gitignored, never committed — setup step 1, not a team choice.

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
