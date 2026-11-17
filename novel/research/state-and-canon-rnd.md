# R&D — state-and-canon for the `novel-planner` tier

2026-11-24. Third plan-researcher pass — the continuity layer for
serialization. Trigger: the user asked for the planner tier that
keeps a 500–1000-chapter novel coherent without the forge's
tracker weight.

## What was written

- `corpus/fiction-craft/state-and-canon.md` — the minimal viable
  continuity design: what drifts at scale (ConStory-Bench's
  measured taxonomy), the living-state/log split (ConWriter),
  six load-bearing ledgers distilled from the forge's ~25, the
  knowledge matrix, the pins pattern, sync/compaction/audit
  discipline, and the minimal 3-file layout.

## The key findings for the design

- **Explicit state is measured, not optional** — NstAgent held
  consistency flat to ~100K words with structured state;
  ConWriter's rule is check-against-state BEFORE errors
  propagate (control during generation, not repair after).
- **The dominant error classes** are Factual&Detail + Timeline&
  Plot — the ledgers prioritize: canon-facts, open-loops
  (abandoned elements), entities, time, arc-position, promises.
- **The knowledge matrix is the core error surface** — who
  knows/who doesn't/who must NOT know yet; reader-knows ≠
  character-knows is the irony inventory too.
- **The pins pattern is the bloat answer** — the forge solved
  "state is big, load is small" by distilling per-chapter pins
  and demoting unused tracker rows. Our version: the sketcher's
  derivation IS the pin step; state.md stays ~1-2 pages.
- **Prose is canon, trackers are index** — bible-audit's reverse
  direction: a stale tracker is the tracker being wrong.
  Compaction is audit-gated.

## The architecture this lands (matches the earlier sketch)

- `state.md` — living, 7 sections: open-loops · promises ·
  canon · entities · knowledge · time · reader-state
- `arc.md` — ~½ page position card (spine + phase + slot + peak)
- `log.md` — append-only chapter rows (chapter-summarizer spec)
- Entity rows: one line when it acts, depth when it recurs,
  dormancy sinks ~10+ ch.

## Deliberately dropped (and the cost)

Cards, dyads, per-file trackers, hostile gates, register config,
sync ceremony → advisory state; drift accumulates. Mitigations
in-file: sketcher contradiction-flagging while deriving +
periodic reverse-audit. Upgrade paths named (card graduation,
genre ledgers, the forge as the ceiling).

## Still open

- Which six ledgers is a distillation, not a measured subset —
  serialization will prove the edges.
- 500-1000 ch exceeds every measured bound (~100K words max) —
  compaction + audit discipline carry the load.
- The planner's direction-recommendation machinery (arc
  position → job nomination) needs the design pass, not just
  the state layer.

## Next

plan-skill run for `novel-planner` — this digest +
state-and-canon.md are its input shelf. The handoff delta
(writer→PRIOR artifact) is the sync substrate it consumes.
