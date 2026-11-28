---
name: debugger-survey
description: >
  Repo bug hunt — catalog the top real findings with probe-backed
  evidence, never edits code. Use for "find the bugs", "what's
  broken", "audit this repo's health", "survey for issues", "where
  are the problems", pain-area sweeps (latency, cost, data loss, hot
  paths, leaks). Read-only: findings ship as a report with suggested
  fixes; fixes happen via debugger-deep when the owner picks one.
---

# debugger-survey — find them, prove them, don't touch the code

The survey arm of debugging: hunt the repo's real bugs and catalog
them with evidence. A finding without a probe or a traced path is a
vibe, not a finding — and a survey that edits code has stopped being
a survey.

## The Iron Law

```
NO FINDING WITHOUT EVIDENCE
```

Every catalog row carries a location, the mechanism in one line, the
evidence (probe output or traced path), a suggested fix, and a
confidence grade. Fewer verified findings beat padded ones — a clean
repo reports clean.

## The Hunt

1. **Run the repo's own signals** — tests, health checks, lint,
   entry-point smoke run. A failing test IS a reproduced symptom.
2. **Probe the seams** — recent changes, error paths, the risky
   patterns (loops, callbacks, string-vs-type, mutation, pagination,
   serialization). Scratch probes are allowed and encouraged —
   execute, don't just read. The seams that produce outages:
   liveness-vs-work (pod healthy, queue dead — listeners that never
   started, consumers that never subscribed), cursor discipline
   (bookmark moved before work confirmed, boundary skips), lifecycle
   order (singleton before connect, missing 'error' listener,
   restart-once watchers), unbounded outbound calls (no timeout),
   and un-lived messages (no ack/nack/done).
3. **Deliver the catalog** — at least the top 5 real findings (or all
   if fewer exist), ranked by severity. Each row: location, the
   mechanism in one line, the **evidence** (probe output or traced
   path — never a vibe), a suggested fix, and its confidence grade.
   **The report ends with a coverage ledger**: files/dirs actually
   read vs skipped — a 60%-read survey masquerading as complete is
   worse than an honest partial (the reader can't see the un-scanned
   surface). Skipped dirs carry a one-word reason.
4. **Survey changes no code** — findings ship as a report; the
   suggested fix is a recommendation, not an edit. Fixes happen when
   the owner picks one and says "debug that" (→ `debugger-deep`) —
   or hands the catalog to `reviewer` for a full audit pass.
5. **Never invent findings** — fewer than 5 verified > 5 padded.

## Evidence grades — shared vocabulary

| Grade | Survey use |
|---|---|
| `executed` | the probe ran and its output was seen |
| `traced` | followed the real code path end to end |
| `reasoned` | derived from knowledge — not acceptable when the artifact is reachable |
| `assumed` | unverified — owns an owner + named check |

The report carries one "Assumed / not probed" table — claim · why it
wasn't probed · owner · the check that would settle it. A `reasoned`/
`assumed` on a material claim while a probe was reachable is a finding
against the run, not a grade — probe or explain.

## Run artifacts

Runs live in the item dir — `work/<item>/` where `<item>` is the
issue/audit id or a kebab slug (`.devin/work/` if `work/` is taken).

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); for this read-only skill it is the *sole* exception to
"changes no code", and the report names it. (2) The ticket goes on
record: name/number + details (file path, or the ask verbatim) in the
item manifest. (3) Layout follows the work convention exactly — no
flat dumps, date-prefixed dirs, or invented filenames. (4) Scratch
probes and throwaway test files live in `tests/` at repo root —
gitignored like `work/` (append the entry during setup). If the
repo already has a real committed `tests/`, use `work/tests/`
instead — never hide real tests.

First run on an item writes item-level `manifest.md` (scope, ticket,
links, assumptions — document before changes). Each run adds
`runs/NN-debugger-survey/`: `manifest.md` FIRST (slim — this run's
scope delta), `coverage.md` as the working file (coverage ledger +
probe notes), `report.md` LAST (the catalog + verdict). Each run
ends by appending its line (dir, date, verdict) to the item
manifest's run index and, before `report.md`, updating
`context.md` (where it stands · bugs · test+connect finds ·
start-here) + the item's `work/index.md` row — they are the next
session's memory. Resume: check `work/` for a matching item before
starting — read its `context.md` first; trust its files over
recollection. `work/` is gitignored, never committed — setup step 1,
not a team choice.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was surveyed and why, in plain terms.
2. **The verdict** — N real findings / repo is clean, one line.
3. **The substance** — the top findings: each what breaks, who it
   affects, and the fix direction.
4. **Verified vs assumed** — the coverage ledger in one line
   (files/dirs read vs skipped); then the assumption register:
   every material claim left unprobed, each with owner + named
   check.
5. **Still open** — what wasn't scanned and why.
6. **Next action** — which findings to take to `debugger-deep`, or
   what the reader decides.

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
avoided is explained in a few words on first use. Locations, probe
output, and confidence grades stay exact — the language around them
simplifies. The reader must be able to decide without opening a
file — thin is the failure, not length.

## Boundary

- **`debugger-deep`** owns fixing a named issue — this skill finds
  and catalogs; it never edits.
- **`coder`** owns how fixes get written once one is picked.
- **`reviewer`** owns defect-hunting a diff — a survey hunts the
  whole repo's health, reviewer hunts a change.
- **`executor`/`executor-reconciler`** own spec coverage — orthogonal axis.
