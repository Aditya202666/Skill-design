# Work artifacts convention — `work/<item>/`

Every skill run leaves a durable, predictable artifact trail inside the
workspace — grouped by **unit of work**, not by run. One ticket's issue,
runs, human comments, and shipped text all live in ONE dir, so
`ls work/mr-1234/` is the whole story. Purpose: debugging, audit,
resume, cross-skill traceability — and the same anti-forgetting
mechanism as the executor ledger: **what isn't written down gets
forgotten.**

Scope: `reviewer`, `coder`, `debugger-survey`, `debugger-deep`,
`executor`, `executor-reconciler`, `plan-code`, `plan-ui`,
`plan-system`, `plan-skill`, `reporter` create runs.
`plan-researcher` writes to the corpus, not `work/` — exempt.
`mr-description` and `test-steps` stay response-only but drop their
output at item level when an item dir exists (singular deliverables —
latest overwrites). `ponytail` is a mode overlay, exempt. `genral` is
a bench arm, exempt.

## Layout

```
<workspace>/work/<item>/
  manifest.md        ← the unit of work: ask, ticket, source, scope —
                       written ONCE, by the first run
  comments.md        ← append-only: human review comments, decisions,
                       replies, cross-run notes
  plan.md            ← pointer only: "latest → runs/NN-plan-*/plan.md"
  mr-description.md  ← the item's current MR text — one per item,
                       latest run overwrites
  test-steps.md      ← the item's current test section — one per
                       item, latest run overwrites
  runs/
    01-coder/
      manifest.md    ← slim: this run's scope delta + assumptions
      report.md      ← verdict + skill-native report
    02-plan-code/
      manifest.md
      plan.md        ← this run's plan — never overwritten
      report.md
    03-reviewer/     ← re-review after fixes: same item, next number
      manifest.md
      hunt-table.md
      report.md
```

- `<item>` = the durable external id first — `mr-1234`, `issue-89`,
  `PROJ-456` — else a short kebab slug of the task. Links live in
  `manifest.md`, not the dirname. One item dir per unit of work:
  re-runs, re-reviews, and follow-ups all join the same dir.
- `NN` = two-digit sequence within the item (`01`, `02`, … `99`,
  `100`+). Order IS the story; dates live inside the files.
- Top dir is `work/` — visible and human-legible on purpose. If the
  workspace already uses `work/` for something else, fall back to
  `.devin/work/`.
- **This layout is the only layout.** Every skill follows it — no
  flat `work/<item>/file.md` dumps, no date-prefixed run dirs, no
  per-skill top-level dirs, no invented filenames. A skill-specific
  artifact lives inside its run dir or at item level per the table
  below; anything else is a convention violation a later run can't
  find.

**Runs never overwrite each other — but each deliverable keeps its
own history rule.** The tree IS the item's history; a new run always
gets a new `runs/NN-…` dir. Inside it:

- **Plans are preserved, plural** — `runs/NN-plan-*/plan.md` is never
  overwritten; a re-plan produces the next run's `plan.md`. The
  item-level `plan.md` is a two-line pointer to the latest —
  updating a pointer loses nothing because it holds no content.
- **Descriptions and test steps are singular** — they are the
  current text for this MR/ticket, so `mr-description.md` and
  `test-steps.md` live at item level and the latest regeneration
  overwrites them. One per ticket: a new ticket means a new item
  dir and new files — history between items is never shared.

## Run setup — before the first artifact

Every run, in this order:

1. **Gitignore the work dir.** Check whether `work/` (or
   `.devin/work/` when that fallback is used) is covered by the
   repo's `.gitignore`. Not covered → append the entry — create the
   `.gitignore` if none exists. This is the one repo file a run
   modifies *outside its own task's changes* — for read-only skills
   it is the *sole* exception to the fence — and the report names it
   ("gitignore: added `work/`" or "already covered"). Ungitignored
   work dirs get swept into commits and MRs; that is the chaos this
   line exists for.
2. **Document the ticket.** However the ask arrived — tracker, a
   file, or chat — the item manifest records it: ticket name/number
   (or `none — ad-hoc`), the details (path to the ticket file, or
   the ask verbatim from chat), and links. A ticket that lives only
   in the conversation dies with the conversation; the manifest is
   where the next run finds the ask.
3. **Branch naming is mandatory.** A branch the run creates is
   named for the ticket — `engg-3306`, `PROJ-456` — or, when no
   ticket exists, a clear kebab slug carrying whatever code/id is
   available (`woo-products-invalid-datetime`). Never `fix`,
   `patch-1`, `my-branch`, or a name that says nothing.

## manifest.md — item level, written once

```markdown
# Work item — <item>
- ask: <one-line restatement of what was requested>
- ticket: <name/number + details — file path or the ask verbatim;
  "none — ad-hoc" when there is none>
- source: <path to ticket/spec/diff, or "chat">
- links: <MR/issue URLs, or "none">
- scope: <in / out>
- assumptions: <explicit list>
```

Written by the FIRST run that touches the item — document before
changes: ask, assumptions, and intended scope on record before the
first edit/probe. Later runs reference it; they don't rewrite it
unless the ask itself changed (then update it and note why in
`comments.md`).

The item manifest also carries a `Runs:` index — one line per run
(`NN-<skill>`, date, verdict). The first run writes it; **every run's
last act is appending its own line.** A drifting index is how runs
get lost — sanity-check it against `ls runs/` before trusting it.

## runs/NN-<skill>/manifest.md — per run, slim

```markdown
# Run NN — <skill>
- started: <ISO-8601>
- item: ../../manifest.md
- this run: <what this pass is for — scope delta, trigger, diff pointer>
- assumptions: <only ones new to this run>
```

Shared fields (ask, links, source) live in the item manifest — never
duplicated. The run manifest carries only what this pass adds.

## report.md — written last, per run

Wraps the skill's native report format (review's output.md contract,
debug's coverage ledger, coder's evidence tiers, executor's
rulings+gaps) with a shared header:

```markdown
# Report — <skill> — run NN
- finished: <ISO-8601>
- verdict: <skill's verdict scale>
- links: <MR/issue URLs>
- artifacts: <files this run produced>
```

Body = the skill's own report content, unchanged. The header keeps
every run greppable: `grep -r "verdict:" work/*/runs/*/report.md`.
The report follows the same plain-language bar as the skill's
closing message — a non-team-member can read it (see "The close"
in each SKILL.md).

## comments.md — append-only

```markdown
## <date> — <source: human review / MR comment / decision>
<the comment or decision, verbatim or close>
- status: addressed in run NN / open / won't-fix — <why>
```

Anything a human said about the work, plus decisions that span runs
(e.g. "retry removal confirmed intentional — author, run 03"). Newest
at the bottom. Any skill may append.

## Working files — per skill, inside the run dir

| Skill | Working artifact(s) |
|---|---|
| executor | `ledger.md` (obligation rows, rulings, gaps) |
| executor-reconciler | `ledger.md` (obligation rows + evidence found) |
| debugger-deep | trigger artifact path, `coverage.md` |
| debugger-survey | `coverage.md` (coverage ledger + probe notes) |
| reviewer | `hunt-table.md` (when hunts exceed response size) |
| coder | none required — manifest + report suffice |
| mr-description | `mr-description.md` at item level — one per item, latest run overwrites |
| test-steps | `test-steps.md` at item level — one per item, latest run overwrites |
| plan-* | `runs/NN-plan-*/plan.md` — never overwritten; item-level `plan.md` is a pointer to the latest |
| reporter | `ledger.md` (coverage ledger) + `report.md` — archive copy of the chat-native report; the item-level `plan.md`-style pointer is not used, the run dir IS the artifact |

The pointer file is two lines — the canonical name stays discoverable
while every plan version survives in its run dir:

```markdown
# Plan — <item>
Latest: [runs/NN-plan-<x>/plan.md](runs/NN-plan-<x>/plan.md) — run NN, <date>
```

## The close — the message is the deliverable

The closing chat message is what the requester actually reads —
`report.md` is the annex, not the other way around. For `reporter`
runs the two collapse into one: the chat message IS the report —
the six blocks below are its shape, not an epilogue over a file —
and the run-dir `report.md` is an archive copy, never the
deliverable's primary surface (a file exists only on explicit
request; length gets layering, not an attachment). Write it for the
person who asked and was not watching, in everyday words and short
sentences; a technical term that can't be avoided is explained in a
few words on first use. Paths, commands, grades, counts stay exact —
the language around them simplifies.

Six blocks, in order — a block that is genuinely empty says so, it
isn't skipped:

1. **The problem** — what was asked / what was wrong, in plain terms.
2. **The verdict** — what the run concluded, one line.
3. **The substance** — the skill's payload: planners show the options
   with the recommendation + why + its honest weakness; doers show
   what changed at behavior level; hunters show the findings that
   matter and who notices each.
4. **Verified vs assumed** — what was checked and how; then every
   material claim left unprobed, each with an owner and a named check.
5. **Still open** — what's undecided or unfinished, and who owns it.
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
stated — not papered over or invented. Explanation/report canon:
`~/.config/devin/research/explanation/` — check before relying on
memory.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

The reader must be able to decide without opening a file. Thin is the
failure this contract exists for — not length.

## Assumption register — every unprobed claim, in one table

Every `report.md` carries one "Assumed / not probed" table:
claim · why it wasn't probed · owner · the check that would settle it.
Inline `assumed` tags scattered through prose don't count — the
register is how the reader weighs what the verdict rests on.

- `reasoned`/`assumed` on a material claim while a probe was reachable
  is a finding against the run, not a grade — "one probe away" means
  probe or explain.
- Material assumptions cap the verdict: no `complete`, `ship`, or
  "done" claim while a load-bearing claim sits unprobed.

## Extraction coverage — the surface is a reported number

Every extract-then-grade step reports what it surfaced, not only how
it graded: claims found `N` (method: line-by-line pass of the ticket),
obligations `N` (from spec sections a–f), consumers `N` sites (pattern
`X`), files read `N/M` (coverage ledger). An extraction that doesn't
state its surface can't be audited for completeness — "every factual
claim" is itself a claim, and it gets graded like one.

## Read-only runs state clean hands

A run from a read-only skill (`plan-*`, `reviewer`, `debugger-survey`,
`executor-reconciler`) ends its report with a checkable claim:
"no repo files modified outside `work/` + the `.gitignore` entry" —
verified with `git status` (or its equivalent), not asserted. The
gitignore line is the sole permitted exception. Scratch probes live
outside the repo per each skill's own rule.

## Scratch tests — `tests/` at repo root

Probes and throwaway test files written during a run live in
`tests/` — gitignored like `work/`; the setup step appends both
entries. If the repo already has a real committed `tests/`, use
`work/tests/` instead — a convention must never hide a real test
dir. Test files the change *ships* belong in the repo's own test
layout, committed with the diff — `tests/` is for scratch
verification, not deliverables.

## Resume rule

Before starting, check `work/` for an item matching this ticket/MR/
task — same source or links. Found: join it — create the next
`NN-<skill>` run dir, and trust its manifest + working files over
recollection (same rule as the executor ledger). Not found: the first
run creates the item dir and item manifest.

## What this is NOT

- Not a replacement for skill-native reports — it wraps them.
- Not committed project documentation — runtime data, gitignored by
  setup step 1. Committing `work/` is a violation, not a team choice.
- Not mandatory for trivial one-shot asks inside another skill's run
  (a review finding doesn't spawn its own run dir).
- Not retrofitted — old `.devin/runs/` dirs are historical; when
  resuming one of those tasks, start the item dir fresh.
