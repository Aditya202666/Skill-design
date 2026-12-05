# color — floors, tokens, gated hues

Measure, never eyeball. Rules canon: `ui §5` (corpus). This file is
the decision table.

## Hard floors (WCAG)

| Pair type | Minimum ratio |
|---|---|
| body text | 4.5:1 |
| large text (≥24px, or ≥18.66px bold) | 3:1 |
| non-text UI (borders, focus rings, icons, state marks) | 3:1 |

USWDS shortcut: on the 0–100 lightness scale, grade-diff 40+ →
AA-large · 50+ → AA · 70+ → AAA. Pick pairs by grade-diff, not hue.

## Non-negotiables

- **Never color alone** (WCAG 1.4.1): state = color + icon/shape/text.
  Error = red AND icon AND message.
- **Opacity is not a lightness step** — low-opacity text fails
  nearsighted users; use real tonal steps.
- **Semantic consistency**: `danger`/`error` means destructive from
  day one — it can't mean "sale" elsewhere. Reserve meanings early.

## Order of operations

1. **Semantic tokens first** — name the roles (`surface`, `text`,
   `text-muted`, `border`, `primary`, `danger`, `success`,
   `warning`) before any hue exists.
2. **Neutral scaffold is derivable without brand** — gray/near-
   neutral surfaces + one accent HUE SLOT left as a token
   (`accent: <brand-gated>`). Structure proceeds; the hue waits.
3. **Brand gate** — real palette values are a GATED decision when
   brand/audience inputs are missing (plan-ui S4). Mark it; never
   vibe-pick a hue and call it design.
4. **Dark mode is a second measured pass** — same floors, re-run
   ratios; don't invert blindly.

## Quick pair patterns (verify ratios before shipping)

| Use | Pattern |
|---|---|
| body on surface | near-black on white (~17:1) or white on near-black |
| muted text | ≥4.5:1 — mid-gray on white often FAILS, measure |
| primary action | accent vs surface ≥3:1 for the control boundary + text pair ≥4.5:1 |
| error | red-family + icon + text; the red must hit 4.5:1 as text |
| focus ring | ≥3:1 against adjacent colors — visible on every surface it crosses |
