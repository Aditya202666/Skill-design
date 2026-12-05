# scales — name the scale, then the values

"Comfortable spacing" isn't a spec. Every plan names its scales and
draws every value from them — an element outside the scale is a
defect, not a choice. Canon detail: `ui §6–7`.

## Spacing — pick ONE base, multiples only

| Preset | Base | Use |
|---|---|---|
| 4pt grid | 4px base, 8pt primary | default — icon/small-text adjustments use the 4pt half-step |
| 8pt strict | 8px base | dense enterprise UIs |

Token names: `space-1…n` mapping to the base multiples (e.g. on 4pt:
space-1=4, space-2=8, space-3=12, space-4=16, space-6=24, space-8=32,
space-12=48, space-16=64). Page structure rides a 12-column grid.
Every margin/padding/gap in a slice names its token or px — never
"comfortable".

## Type — max ~3 levels per view

| Level | Role | Starting range (verify against brand) |
|---|---|---|
| display/h1 | page title, rare | 24–32px |
| h2/section | section heads | 18–22px |
| body | default reading | 16px+ (never below) |
| small/caption | meta, hints | 13–14px |

Rules: line-height ~1.5 body; measure 45–75 chars/line; 4pt type
baseline (line-heights divisible by 4); hierarchy via size+weight+
spacing — never color or weight alone (WCAG logic applies to type).

## Radius / elevation — one ramp each

| Token | Range | Use |
|---|---|---|
| radius-sm/md/lg | 4 / 8 / 12px (or token equivalents) | inputs·buttons / cards / modals·sheets |
| elevation-0/1/2/3 | none / hairline+soft / card / overlay | flat surfaces / raised cards / dropdowns·dialogs |

Pick the ramp once per product; every component draws from it.
Shadows earn their place on elevation semantics — decorative shadow
on a flat-design system is noise (signal-vs-noise).

## The defect rule

A slice carrying a px value outside the named scale, or an element
repeating a pattern with different spacing than its siblings and no
named mechanism — is a finding in the critique pass, not a style
choice.
