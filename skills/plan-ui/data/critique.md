# critique — the last pass, as a checklist

Run AFTER the design is assembled, before the plan closes. Canon:
`ui §2` (Nielsen), `ui §9` (procedure). Every violation = a finding
with heuristic + element + state + severity — not a vibe.

## Nielsen's 10 — walk the whole design

1. Visibility of system status — every action has observable
   feedback within reasonable time; no invisible state changes.
2. Match system ↔ real world — user's language, natural order,
   real-world conventions; zero internal jargon.
3. User control & freedom — exits, undo, labeled cancel; users
   never get trapped.
4. Consistency & standards — internal AND platform conventions;
   same word = same thing everywhere.
5. Error prevention — constraints + good defaults BEFORE error
   messages; slips and mistakes designed for separately.
6. Recognition > recall — options/objects stay visible; nothing
   requires remembering another screen's values.
7. Flexibility & efficiency — expert accelerators that don't
   burden novices.
8. Aesthetic & minimalist — every element earns its pixels;
   no competing noise.
9. Error recovery — plain language, cause + fix, never blame.
10. Help & docs — only where the UI can't self-explain;
    searchable, task-focused, concise.

## The four audits (after Nielsen)

- **States audit** — every component's `states.md` matrix filled;
  any empty cell = finding.
- **Color audit** — every state/pair carries a measured ratio or
  named exception; zero color-only meaning.
- **Hierarchy audit** — exactly ONE primary action per view (Von
  Restorff); Hick audit on choice counts (≤4 chunks).
- **Consistency audit** — every repeated element type (cards, list
  rows, form fields, section gaps, buttons) shares the same token
  values across ALL surfaces; divergence needs a named mechanism.

## The exit line

List which findings need more data — user research, real content,
device testing. That list feeds the S4 gate: unresolved → named
gap + owner + question, never a guessed fix. A critique that
finds nothing says what it checked — silence needs a receipt too.
