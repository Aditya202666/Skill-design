# friction — destructive actions get designed friction

Nielsen #5 expanded. Irreversible user actions — delete, send,
publish, pay, overwrite, revoke — carry error-prevention mechanics
proportional to the cost of reversal. Canon: `ui §2 #5`, `ui §4`.

## The ladder — pick the strongest that fits

| Mechanic | When | Example |
|---|---|---|
| **Undo** | reversal is cheap and window allows | "Delete" → toast "Undo (5s)" — beats every confirm |
| **Constraint** | the error can be made impossible | date-picker disables past dates; can't pick invalid qty |
| **Friction step** | irreversible + consequential | type-to-confirm for account deletion; review-screen before pay |
| **Confirm dialog** | last resort when undo can't exist | names EXACTLY what's lost — "Delete 3 projects and 12 files" not "Are you sure?" |

## Rules

- **Friction ∝ reversal cost.** A typo-level action gets none; a
  payment gets the ladder's top.
- **One tap from a common gesture = finding.** Destructive actions
  never sit adjacent to high-frequency targets (Fitts again —
  destructive smaller + away from primaries).
- **Confirm dialogs name the loss** — count, names, permanence.
  "This cannot be undone" is a label, not a design.
- **Undo outranks "are you sure?"** when both fit — a confirm
  trains click-through; undo actually protects.
- **Bulk destructives get aggregate confirms** — "Delete 47 items?"
  shows the count; per-item confirms on bulk actions are hostile.

## The audit question

For every destructive path in the plan: what's the reversal cost,
which ladder rung carries it, and what does the user see NAMED
before it fires? An unnamed rung = undesigned friction = finding.
