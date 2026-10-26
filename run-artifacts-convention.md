# Run artifacts convention — `.devin/runs/`

Every verification-skill run leaves a durable, predictable artifact
trail inside the workspace. Purpose: debugging, audit, resume,
cross-skill traceability — and the same anti-forgetting mechanism as
the executor ledger: **what isn't written down gets forgotten.**

Scope: `reviewer`, `coder`, `debugger-survey`, `debugger-deep`,
`executor`, `executor-reconciler`. Text-producing skills (`mr-description`,
`test-steps`) stay response-only — their output IS the deliverable.
`ponytail` is a mode overlay, exempt. `genral` is a bench arm,
exempt.

## Layout

```
<workspace>/.devin/runs/<YYYY-MM-DD>-<skill>-<slug>/
  manifest.md      ← FIRST, before any work
  <working>.md     ← skill-specific (ledger, hunt-table, coverage…)
  report.md        ← LAST, the skill's native verdict + evidence
```

- `<skill>` = skill name. `<slug>` = short kebab task id; include the
  MR/issue id when the task is about one (e.g. `mr-1234`), details
  like links live in `manifest.md`, not the dirname.
- Repos may gitignore `.devin/runs/` — artifacts are local runtime
  data, not project config.

## manifest.md — written before work

```markdown
# Run manifest — <skill>
- started: <ISO-8601>
- ask: <one-line restatement of what was requested>
- source: <path to ticket/spec/diff, or "chat">
- links: <MR/issue URLs, or "none">
- assumptions: <explicit list>
- scope: <in / out>
```

This is the "document before changes" step: undocumented work gets
documented first — ask, assumptions, and intended scope on record
before the first edit/probe.

## report.md — written last

Wraps the skill's native report format (review's output.md contract,
debug's coverage ledger, coder's evidence tiers, executor's
rulings+gaps) with a shared header:

```markdown
# Report — <skill> — <slug>
- finished: <ISO-8601>
- verdict: <skill's verdict scale>
- links: <MR/issue URLs>
- artifacts: <files this run produced>
```

Body = the skill's own report content, unchanged. The header makes
every run greppable: `grep -r "verdict:" .devin/runs/`.

## Working files — per skill

| Skill | Working artifact(s) in run dir |
|---|---|
| executor | `ledger.md` (obligation rows, rulings, gaps) |
| executor-reconciler | `ledger.md` (obligation rows + evidence found) |
| debugger-deep | trigger artifact path, `coverage.md` |
| debugger-survey | `coverage.md` (coverage ledger + probe notes) |
| reviewer | `hunt-table.md` (when hunts exceed response size) |
| coder | none required — manifest + report suffice |

## Resume rule

Before starting, check `.devin/runs/` for a prior run of this task —
same skill + overlapping slug/source. Trust its manifest and working
files over recollection (same rule as the executor ledger).

## What this is NOT

- Not a replacement for skill-native reports — it wraps them.
- Not committed project documentation — runtime data, gitignore-able.
- Not mandatory for trivial one-shot asks inside another skill's run
  (a review finding doesn't spawn its own run dir).
