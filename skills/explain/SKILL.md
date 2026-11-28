---
name: explain
description: >
  Produce a detailed-but-simple explanation of any subject — a
  system, a flow, a codebase, a concept, an incident — where the
  explanation IS the deliverable — always delivered in chat, in
  everyday language. Builds a coverage ledger of the
  subject's parts before writing, drafts in dependency order,
  boxes every outside thing the subject touches, reasons about
  what the subject's behavior implies at each boundary, and
  validates against the ledger — complete, not thin, readable by
  a non-expert. Use for "explain this", "walk me through X",
  "report on X", "write this up", "I don't understand how X
  works", "explain it simply" — even when they don't say
  "report". NOT for the epilogue message of another run (the
  family close owns that), MR/PR descriptions (mr-description),
  test instructions (test-steps), build plans (plan-*),
  "should we" decisions (council), or "which X" screening
  (scout).
---

# explain — the explanation is the deliverable

Every other skill ends with a report. This skill's report IS the
job: take a subject the reader can reach — a repo, a flow, a
design, an event — and produce the explanation that leaves no
load-bearing part unexplained and no touched neighbor name-dropped.

## The Iron Law

```
NO SECTION WITHOUT A LEDGER ITEM,
NO TERM WITHOUT A DEFINITION,
NO BOUNDARY WITHOUT AN IMPLICATION CHECK
```

A section with no ledger item is seductive detail. A term left
undefined is a hole the reader fills with a wrong guess. A
boundary described but not reasoned about is the queue-send miss —
naming is not understanding.

## Canon

Load `~/.config/devin/research/explanation/` at R0 — always:
`report-craft.md` (the applied rules this spine implements) and
`reader-cognition.md` (the mechanisms they serve — cite, don't
restate). Missing canon for the subject's domain → degrade to
convention + owned unknowns, and log one line to
`~/.config/devin/research/gaps.md`.

## The Spine — run in order

### R0 — the reader contract (first, always)

Before any drafting, state:

- **Who it's for** — concrete assumed knowledge ("has used a
  terminal, no distributed-systems background"), never "general
  audience" — that reader doesn't exist (expertise reversal).
- **What it's for → the ordering.** Pick the spine by purpose:

| Purpose | Ordering | When |
|---|---|---|
| Understand/learn | dependency order — anchors first, build up | "explain X", "walk me through" — the default |
| Inform/brief | answer first, then detail | "what happened", status, incident |
| Decide | situation → complication → question → answer | recommending to a busy reader |
| Act | steps in execution order | "how do I do Y" |
| Look up | keyed, self-contained entries | glossary/FAQ asks |

- **Scope fence** — what's in, what's deliberately out (with
  pointers). Completeness is only measurable inside a declared
  scope.
- **Why it matters** — one line; comprehension costs effort,
  give the reason to pay it first.

### R1 — the coverage ledger (before a word of prose)

Enumerate the subject's structure **from the subject**, not from
whatever source text exists — source text can be incomplete too:

- every named **part / entity / component**
- every **step and transition** in the flow — a flow explained as
  "what happens" that skips "how control/data moves between
  stages" has a hole between every pair of stages
- every **actor** — who/what initiates, decides, consumes
- **entry, exit, and failure paths** — where it starts, where it
  can end early, what failure looks like
- every **outside thing touched** — external system, API, config,
  consumer, file, service

Partition the ledger MECE into sections (mutually exclusive,
collectively exhaustive). The ledger lives on disk in the run
dir — it's the instrument, not a mental note.

### R2 — draft in dependency order

- Sections in the order the ledger builds understanding:
  prerequisites before dependents, never a section that needs
  something explained later (pre-training principle).
- **Neighbor boxes** — every outside thing touched gets a bounded
  self-contained explanation: *what it is, the role it plays at
  this touch-point, what the subject's behavior implies there* —
  then a pointer for the rest. Never a bare name; never the
  neighbor's whole manual.
- **Orphan-reference rule** — every term, name, acronym is defined
  at or before first use, or carries an explicit pointer. One
  name per thing, always — synonyms for elegance create phantom
  entities (glossary if terms recur).
- **Layered depth** — summary → main explanation → detail the
  expert can skip. Scaffolding must be skippable, not omitted.
- Sentences: doer as subject, action as verb, given→new, one
  topic per paragraph, lead sentence = the paragraph's claim.

### R3 — the boundary-reasoning pass

For EACH outside touch-point on the ledger, ask — in writing:

- What does the subject's behavior **imply at this boundary**?
  Duplicates? Ordering assumptions? Partial state mid-operation?
  Timing ambiguity (the "timeout ≠ lost" trap — a failed-looking
  call may have succeeded)?
- What about the outside thing **can't be checked** from here?
  That becomes a named unknown with an owner + the check that
  would settle it — stated, not papered over or invented.

A boundary described without its implication is a finding
against the run.

### R4 — validate

- **Self-explanation pass** — re-explain each section in plainer
  words than the draft; every stall, jargon-import, or hand-wave
  is a coverage hole — fix the draft, not the summary.
- **Reconcile both directions** — every ledger item → covered or
  explicitly deferred (named so the reader knows the shape of the
  hole); every section → a ledger item (or it's seductive detail —
  cut).
- **Cold-reader teach-back** — when a second context or reader is
  available: they restate the flow in their own words; divergence
  localizes the break. (Inherits the judge ceiling — finds holes,
  never certifies none.)
- **Pre-flight checklist** — contract stated? ledger reconciled?
  every term defined-or-pointed? every touch-point boxed + its
  implication checked? expert skip-path exists?

### R5 — the report + its close

- The report always lands in chat — the chat message IS the
  report, not a summary of one. A file (`report.md` or a
  requester-named path) only when the requester explicitly asks;
  length gets layering (summary → detail), never a file by
  default. `work/<item>/` run artifacts per convention either way.
- The report obeys the close's language bar — everyday words,
  short sentences, every term defined at first use. That bar
  isn't only for the epilogue; it governs the report body.
- The report reads top-down: the contract line, the layered
  explanation, the named unknowns, the coverage statement
  ("ledger: N parts, all covered / M deferred").
- The chat close is the report's cover — six blocks per the
  family convention; for a chat-native report the report and the
  close are the same message — the six blocks are its shape.

## Evidence grades

| Grade | Meaning |
|---|---|
| `executed` | a probe/command ran and its output was seen |
| `traced` | followed the real path (code, doc, flow) end to end |
| `reasoned` | derived from knowledge — not acceptable while the artifact is reachable |
| `assumed` | unverified — requires owner + named check |

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "The reader knows this term" | The author can't simulate the reader — tappers predicted 50%, listeners got 2.5%. Define it or point it. |
| "Everything important is covered" | Coverage is the ledger's claim, checked both directions — not a feeling. |
| "That outside system is obvious" | A bare name is a hole the reader fabricates. Box it or assume it. |
| "It's too much detail" | Interesting ≠ load-bearing — but a missing part is worse than a long report. Ledger decides what stays. |
| "I checked it reads well" | Fluency masks gaps. Validation is the instruments, not a re-read. |
| "The timeout means it failed" | Failed-looking ≠ failed — reason about what the behavior implies at the boundary before reporting it. |
| "The source docs are complete" | The ledger is built from the subject, not the source — source text can be incomplete too. |
| "A file is cleaner for a long report" | The chat report IS the deliverable — files only on explicit request; length gets layering, not an attachment. |

## Red flags — STOP and go back

- A section drafted before the ledger exists
- An outside name appearing with no box and no pointer
- A boundary with no implication line written
- "Verified" claimed about outside behavior that can't be probed
- A report that needs the source open beside it to be understood
- A part silently dropped because it was "too complicated to
  explain" — that's the part that needed explaining most

## Run artifacts

`work/<item>/` per the work convention — gitignore first (sole
repo-file exception), item manifest on first run, each run adds
`runs/NN-explain/` (manifest → ledger → draft/report → report.md).
A `report.md` copy in the run dir is the archive — never a
substitute for the chat report; the item's
`plan.md`-style pointer isn't used — the report dir IS the
artifact. Each run ends by appending its line (dir, date,
verdict) to the item manifest's run index and, before closing,
updating `context.md` (where it stands · bugs · test+connect
finds · start-here) + the item's `work/index.md` row — they are
the next session's memory. Resume: check `work/` for a matching
item first — read its `context.md` before anything else. Scratch
probes and throwaway test files live in `tests/` at repo root —
gitignored like `work/` (append the entry during setup). If the
repo already has a real committed `tests/`, use `work/tests/`
instead — never hide real tests.

## The close — the message is the deliverable

The closing message is what the requester reads — the report
file (if any) is the annex. Six blocks, in order (an empty one
says so, it isn't skipped):

1. **The problem** — what was asked to be explained, plain terms.
2. **The verdict** — what the reader now gets, one line.
3. **The substance** — the explanation itself or its map: the
   contract, the part list covered, the boundaries reasoned
   about.
4. **Verified vs assumed** — what was checked and how; every
   uncheckable outside fact, each with owner + named check.
5. **Still open** — what couldn't be covered or verified, and
   who owns it.
6. **Next action** — what the reader does next, or what they
   decide.

Explain the run's subject as a flow, not a file list. Cover every
part the subject touches, in the order it runs — including
whatever it touches outside the artifact: each external system,
consumer, or dependency gets a bounded explanation (what it is,
why it matters at this touch-point, and what the new behavior
implies at that boundary — duplicates, ordering, partial state) or a
named assumption with its check — never a bare name the reader
must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact that isn't checkable, the unknown is
stated — not papered over or invented.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. Paths, names,
and evidence grades stay exact — the language around them
simplifies. The reader must be able to follow the whole subject
without opening a second source — thin is the failure, not length.

## Boundary — who owns what

- **The family close** owns the epilogue message of every other
  run — an explanation ask that is *about a just-finished run's
  work* stays there; a standalone "explain X" deliverable comes
  here.
- **`mr-description`** owns MR/PR descriptions;
  **`test-steps`** owns how-to-test sections — format-specific
  reports stay with their owners.
- **`plan-*`** owns plans — "how should we build X" routes there;
  "explain how X works" stays here.
- **`council`** owns decision verdicts; **`scout`** owns "which X"
  matrices; **`executor-reconciler`** owns coverage audits of
  existing work.
- **`plan-researcher`** owns writing canon — an explanation ask
  whose subject needs research it can't reach logs `gaps.md`
  or routes there.
- **`coder`/`executor`** own building what an explanation
  recommends — this skill explains, it never implements.
