---
name: novel-runner
description: >
  Routes the next step in the serialized-novel pipeline — reads
  the novel's run-state ledger (which stage each chapter is at:
  direction → sketch → draft → handoff → synced), reports where
  the story stands, and names which skill to invoke next. Stamps
  each completed stage so the ledger is always right. Use for
  "run ch.N", "continue the novel", "where are we", "what's next",
  "next step for the chapter", "resume the pipeline". NOT for
  doing the work itself — it routes to novel-planner / -sketcher /
  -writer / -architect / -entity / -premise; it never writes prose,
  maps, or state.
---

# Novel Runner — the pipeline ledger

A serialized chapter moves through five stages, and a session
can die mid-way through any of them. Nobody should have to
remember "did we sketch that, or just brief it?" — the ledger
knows. This skill reads it, says what's next, and stamps what
just finished.

## Iron Law

```
THE LEDGER DECIDES, NOT THE MEMORY.
Read run-state.md before answering "what's next" — never
reconstruct position from chat.
```

## The stages

| stage | owner | produces |
|---|---|---|
| direction | `novel-planner` | the direction brief |
| sketch | `novel-sketcher` | the chapter contract |
| draft | `novel-writer` | prose + handoff |
| synced | `novel-planner` | state + position updated |
| shipped | the author | chapter accepted |

Upstream skills run **on demand, not per chapter** —
premise (book start), architect (arc/phase boundaries),
entity (needs-spec flags). The runner notes pending flags
from the planner's lookahead but doesn't schedule them.

## Step 0 — locate + read

`novels/<slug>/run-state.md` (the novels repo — sibling of
the skills project, or a named path). Missing → the novel
hasn't run through the pipeline; report position from
`arc.md`/`state.md` and offer to seed the ledger.

## Step 1 — report position

One line per open chapter:

```
ch.7: brief ✓ · sketch ✓ · draft — · sync —   → next: write ch.7 (novel-writer)
```

Plus pending needs-spec flags if the lookahead carries them
("the guild hall spec is due before slot 7 — entity run
recommended").

## Step 2 — route

Name the ONE next invocation: `novel-sketcher` / `novel-writer`
/ `novel-planner` — and the input it needs (the brief, the
sketch, the handoff). Route, don't do — the runner never
drafts, sketches, or edits state itself.

## Step 3 — stamp

After the invoked skill finishes, update run-state.md:
the stage column flips, the row's `next:` advances. A stage
stamps only when its artifact exists — "sketched" requires
a sketch file/message, not an intention.

## Ledger format

`references/run-state.md` — cite it, keep the file to ~30
lines: open chapters get rows; shipped chapters compact to
a summary line.

## Red flags

- answering "what's next" without reading the ledger
- a chapter marked drafted with no draft artifact
- two stages stamped from one skill run (each stage = one
  invocation)
- a needs-spec flag past its slot deadline — escalate to
  the author, don't silently slip it

## Boundaries

- Routes only — every stage's work belongs to its skill
- `novel-planner` owns story position (arc.md); the runner
  owns pipeline position (run-state.md) — different ledgers

## The close — plain language

Report: where the story stands, which stage each open
chapter is at, the ONE next invocation, and any needs-spec
flags coming due.
