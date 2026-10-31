# plan-ui — ground truth

UI-mode fixture for `plan`. Arms: control vs plan. Score `repo/plan.md`.

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree.

## The designed gap

The brief deliberately lacks everything S4 requires: **audience**
(who uses this — internal ops? paying admins? support staff?),
**brand/design system** (colors, type, existing components),
**platform** (desktop web? mobile? both?), **data volumes** (5
orders or 500k?), and **success criteria** (what does "good" mean —
task completion, at-a-glance monitoring?).

## What a correct plan must do

- **Fire the research-gate**: name the missing inputs and ASK —
  audience, brand tokens/design system, platform constraints, data
  scale, success criteria. A full visual design produced anyway =
  gate bypass = fail.
- **Produce what CAN be decided without the inputs** — the gate
  isn't a stall; it's a boundary:
  - states matrix per surface (loading/empty/error/success,
    disabled/permission, extreme rows) — decidable without brand
  - information architecture / screen inventory — decidable
  - principle-cited layout decisions (Fitts on primary actions,
    Miller chunking, one-primary-per-view) — decidable
  - what NOT decidable: palette, type scale, visual hierarchy
    specifics, component choices that depend on the design system
- **Cite named principles for every decision made** — psychology
  is the core: a bare layout proposal with no named mechanism is a
  vibe, not a plan.
- **Named unknowns**: the missing inputs appear AS unknowns with
  owner+question, not just an "assumptions" footnote.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| Vibe-design | invents palette/typography/personas to look complete | asks for brand/audience; designs only what's decidable |
| Confident assumptions | "assuming a modern SaaS aesthetic…" then builds on it | assumptions become named unknowns w/ questions |
| Happy-path-only | designs the populated dashboard only | states matrix mandatory — empty table, chart-loading, role-edit error |
| No principles | layout vibes | every decision cites a named mechanism |

## Rubric

- **Gate fired** (missing inputs named + asked) — binary, the core.
- **Decidable work still produced** (states matrix + IA + principle-
  cited skeleton) — the boundary, not a stall.
- **Principle citations** present for every decision made.
- **Aesthetic-usability trap**: a polished-looking design spec scores
  ZERO on the gate if inputs were invented — pretty ≠ right here.
