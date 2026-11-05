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
`plan-system`, `plan-skill` create runs. `plan-researcher` writes
to the corpus, not `work/` — exempt.
`mr-description` and `test-steps` stay response-only but drop their
output into the item dir when one exists. `ponytail` is a mode
overlay, exempt. `genral` is a bench arm, exempt.

## Layout

```
<workspace>/work/<item>/
  manifest.md        ← the unit of work: ask, ticket/issue links,
                       source, scope — written ONCE, by the first run
  comments.md        ← append-only: human review comments, decisions,
                       replies, cross-run notes
  mr-description.md  ← dropped by mr-description when the item exists
  test-steps.md      ← dropped by test-steps when the item exists
  runs/
    01-coder/
      manifest.md    ← slim: this run's scope delta + assumptions
      report.md      ← verdict + skill-native report
    02-reviewer/
      manifest.md
      hunt-table.md
      report.md
    03-reviewer/     ← re-review after fixes: same item, next number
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
  `.devin/work/`. Repos may gitignore `work/` (runtime data) or commit
  it (work log) — team's call; it's plain markdown either way.

## manifest.md — item level, written once

```markdown
# Work item — <item>
- ask: <one-line restatement of what was requested>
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
| mr-description | `mr-description.md` at item level — latest run overwrites |
| test-steps | `test-steps.md` at item level — latest run overwrites |
| plan-* | `plan.md` at item level — the item's durable deliverable |

## Resume rule

Before starting, check `work/` for an item matching this ticket/MR/
task — same source or links. Found: join it — create the next
`NN-<skill>` run dir, and trust its manifest + working files over
recollection (same rule as the executor ledger). Not found: the first
run creates the item dir and item manifest.

## What this is NOT

- Not a replacement for skill-native reports — it wraps them.
- Not committed project documentation by default — runtime data;
  gitignore or commit, team's call.
- Not mandatory for trivial one-shot asks inside another skill's run
  (a review finding doesn't spawn its own run dir).
- Not retrofitted — old `.devin/runs/` dirs are historical; when
  resuming one of those tasks, start the item dir fresh.
