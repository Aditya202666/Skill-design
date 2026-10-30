---
topic: ui/visual-principles
sources: [Laws of UX (Yablonski), Nielsen 10 heuristics (NN/g), Gestalt canon (NN/g/Figma), Norman POET + 2013 signifier correction, WCAG 2.x, USWDS color tokens, Material dynamic color, states-matrix literature (Layer One, smoothui, agentappbuilder, motif)]
last-verified: 2026-11-16
coverage: [12 named laws w/ design consequences (Fitts/Hick/Miller/Jakob/Doherty/aesthetic-usability/Von Restorff/peak-end/Tesler/goal-gradient/serial-position/choice-overload), Nielsen's 10 heuristics as critique instrument, Gestalt 7 principles (proximity-overpowers-similarity rule), Norman affordance-vs-signifier/mapping/constraints/feedback, color rules (WCAG 4.5:1/3:1 floors, never-color-alone 1.4.1, USWDS magic numbers, Material luminance tonal, opacity trap, semantic consistency), spatial system (8pt/4pt/12col), typography quick rules, states matrix 4 groups + empty/loading/error taxonomies + discriminated-union modeling + timing rules, critique procedure, anti-patterns]
boundary: does not cover visual craft production (mockups, Figma/v0 tooling), user research methods, or front-end implementation — design rationale and checkable rules only; brand/audience/psychographic inputs must come from the user (research-gate); user's own reference corpus unlocated — merge when found
---

# UI/UX principles — reference for `plan` mode `ui`

Load this when the ask is a UI/UX design or redesign.

**Psychology is the core, not a garnish.** This file holds the
applied rules; the mechanisms they serve live in
`~/.config/devin/research/psychology/perception-cognition-emotion.md`.
Every design decision must trace to a named psychological mechanism
(perception, cognition, emotion, or motivation) AND a named applied
principle from this file. A decision citing only aesthetics is
decoration — cut it or send it back. Form follows psychological
function, never the reverse.

Every other design decision must cite a named principle from this
file (or the user's own reference corpus — check for it first). A
decision with no named principle is a vibe; vibes get cut or
escalated, not shipped.

Sources: Laws of UX (Yablonski), Nielsen's 10 heuristics (NN/g),
Gestalt canon, Norman's DOET/2013 signifier correction, WCAG 2.x,
USWDS color tokens, Material dynamic color, states-matrix literature.

## 1. The laws — name them, apply them

| Law | Rule | Design consequence |
|---|---|---|
| Fitts | Time-to-target grows with distance, shrinks with size | Primary actions large + near the thumb/expected zone; destructive actions smaller + away from primaries; edge/corner of viewport is the fastest target on touch |
| Hick | Decision time grows with number+complexity of choices | One primary action per view; progressive disclosure for secondary options; don't present 8 nav items when 3 carry 90% of use |
| Miller | Working memory holds ~4±1 chunks, not 7±2 | Chunk content into groups of ≤4; never make users hold >4 items in mind across a flow |
| Jakob | Users spend most time on OTHER products | Convention beats novelty: nav top-left, logo→home, cart icon, breadcrumb patterns. Novelty must earn its learning cost explicitly |
| Doherty | Productivity requires <400ms system response | Perceived-performance design: optimistic UI, skeletons, progress — the number users feel is latency, not throughput |
| Aesthetic-usability | Beauty creates tolerance for flaws — AND masks real problems in testing | Never accept "looks good" as evidence of "works"; pair every visual pass with a heuristic pass |
| Von Restorff | The element that differs is the one noticed | Exactly ONE visually distinct element per view = the intended focus; two "primary" styles = zero hierarchy |
| Peak-end | Memory of an experience = peak moment + ending | Design the success state and the last step deliberately; the error page is part of the product |
| Tesler | Every application has irreducible complexity | Decide consciously WHO carries it — system, user, or both. Pushing it to the user silently is a design failure |
| Goal-gradient | Effort increases as goal nears | Show progress through multi-step flows; "3 of 5 done" outperforms a bare stepper |
| Serial position | Primacy + recency dominate recall | Most important items first or last in lists/nav, never buried mid-list |
| Choice overload / paradox of choice | More options → less deciding, more regret | Curate before you display; defaults are a feature, not a shortcut |

## 2. Nielsen's 10 heuristics — the critique instrument

Run as an independent pass over the finished design. Each violation
becomes a finding with evidence (which heuristic, which element,
which state).

1. **Visibility of system status** — always know what's happening;
   feedback within reasonable time; no invisible state changes.
2. **Match system ↔ real world** — user's language, not internal
   jargon; natural order; follow real-world conventions.
3. **User control & freedom** — emergency exit, undo/redo, clearly
   labeled cancel; users shouldn't get trapped.
4. **Consistency & standards** — internal consistency AND platform/
   industry conventions (Jakob again); same word = same thing.
5. **Error prevention** — eliminate error-prone conditions; good
   defaults; constraints; confirm before committing high-cost actions.
   Slips (inattention) vs mistakes (mental-model mismatch) — design
   for both.
6. **Recognition rather than recall** — keep objects/actions/options
   visible; never make users remember info from another screen.
7. **Flexibility & efficiency** — accelerators for experts
   (shortcuts, bulk actions) that don't burden novices.
8. **Aesthetic & minimalist** — every element earns its pixels;
   no competing visual noise; relevant info only.
9. **Help users recognize, diagnose, recover from errors** — plain
   language error messages stating cause + fix; never blame the user.
10. **Help & documentation** — searchable, task-focused, concise —
    and only when the UI can't self-explain.

## 3. Gestalt — grouping is done with whitespace first

- **Proximity** — the strongest grouping cue; can *overpower*
  similarity of color/shape. Group related elements by closeness;
  separate unrelated ones with space. When in doubt, add whitespace
  before adding a border or a background.
- **Similarity** — same color/shape/size reads as same function.
  Warning: similarity-by-color-alone fails colorblind users → pair
  with shape/icon/text.
- **Common region** — a bounded area reads as a group even when items
  inside differ.
- **Continuity** — the eye follows lines/edges; alignment creates
  implied paths to key content.
- **Figure-ground** — foreground content must separate cleanly from
  background; ambiguous texture = confusion ("1+1=3" visual noise).
- **Closure & Prägnanz** — users complete incomplete shapes and
  prefer simple regular forms; don't make them decode cleverness.
- **Common fate** — elements moving together read as grouped.

## 4. Norman — affordance, signifier, mapping, constraint, feedback

- **Affordance vs signifier** (the 2013 correction): affordance is
  the *relationship* (what's possible); **signifier** is the
  perceivable signal of it. In screen design only signifiers are
  controllable. "A design that needs a label is often a bad design" —
  but complex/abstract functions legitimately need signifiers.
  Flat design weakened signifiers; NN/g measured slower target
  finding as a result. Every interactive element needs a visible
  signifier: shape, border, shadow, label, hover.
- **Mapping** — control↔effect should be spatially/culturally
  analogous. Stovetop knobs match burner layout. Scroll direction,
  slider orientation, back/next placement are mappings — get them
  conventionally right (Jakob) or users guess.
- **Constraints** — limit possible actions so errors can't happen:
  physical (shape only fits one way), semantic (grayed dates in the
  past), logical (only valid options enabled), cultural (red=stop).
  Constraints prevent errors *before* they happen — cheaper than
  error messages.
- **Feedback** — <100ms for direct manipulation; informative AND
  proportionate. Too little → users repeat actions (double-submit);
  too much → signal drowned. Every action gets an observable result.

## 5. Color — checkable rules, not taste

- **WCAG floors**: 4.5:1 text · 3:1 large text (≥24px, or ≥18.66px
  bold) · 3:1 non-text UI (borders, focus rings, icons, state
  indicators). Measure, don't eyeball.
- **Never color alone** (WCAG 1.4.1): state = color + icon/shape/text.
  Error = red AND icon AND message.
- **USWDS magic numbers**: on a regularized 0–100 lightness scale,
  grade-difference 40+ → AA-large · 50+ → AA · 70+ → AAA. Pick pairs
  by grade-diff.
- **Material dynamic color**: tonal palettes on *luminance*, 13 tones
  — any extracted scheme stays accessible by construction.
- **Opacity trap**: low-opacity text fails for nearsighted users —
  opacity is not a substitute for proper lightness steps.
- **Semantic consistency**: once red=error/danger in a product, it
  can't mean "sale" elsewhere. Reserve the palette's meaning early.

## 6. Spatial system — decide once, reuse forever

- **8pt grid** with 4pt half-step for icon/small-text adjustments;
  **4pt type baseline** (line-heights divisible by 4); **12-column
  grid** for page structure.
- A spatial system exists to *reduce decisions* — spacing should be
  chosen from the scale, not eyeballed per element. Consistency is
  what makes a product feel designed.
- Whitespace is a grouping tool AND a breathing tool — cramped
  interfaces raise cognitive load (Miller) and kill aesthetic-usability.

## 7. Typography (quick rules)

- Body 16px+; line-height ~1.5; measure 45–75 characters per line.
- Hierarchy via size+weight+spacing — max ~3 type levels per view.
- Never convey meaning by color or weight alone (same WCAG logic).

## 8. States matrix — mandatory coverage per component/screen

A design without its states is incomplete, not minimal. "Don't hand
it to engineering until every state has a design."

| Group | States to design |
|---|---|
| Interaction | default · hover · pressed · focus · selected · disabled · read-only |
| Data | empty · loading · partly-loaded · error · success |
| Content extremes | very long · very short · many items · missing fields · other languages/RTL |
| Context | phone · narrow panel · wide screen · 200% zoom · larger-text setting |

State specifics:

- **Empty taxonomy — three different empties, never mixed**:
  zero-state (never used → explain + primary CTA) · no-results
  (echo query + clear/widen action) · cleared (finished → positive
  close). "No data" with no explanation or next step is a defect.
- **Loading timing**: <300ms → show nothing (flash looks broken) ·
  300ms–1s → spinner · >1s → skeleton matching final layout (prevents
  layout shift) · cap ~5s → escalate to progress/timeout+retry.
  Button loading: keep label, disable (don't hide), spinner inside.
- **Error taxonomy**: network (retry + last-updated) · validation
  (inline at field, input preserved) · server (plain cause + retry) ·
  permission-denied (who can, not blank page) · not-found ·
  session-expired (return to same place after re-auth) ·
  destructive-confirm (name exactly what's lost).
  Error states are "most often missing, most remembered" — never skip.
- **Model states as discriminated union**, not booleans — makes
  "loading AND error at once" unrepresentable.

## 9. Critique procedure (the mode's last pass)

1. Walk the design against Nielsen's 10 — every violation gets:
   heuristic name + element + state + severity.
2. Check the states matrix — any state undesigned is a finding.
3. Check color: every state/pair has a measured ratio or a named
   exception; no color-only meaning anywhere.
4. Check hierarchy: exactly one primary action per view (Von
   Restorff); Hick's-law audit on choice counts.
5. List **which findings need more data** — user research, real
   content, device testing. This feeds the research-sufficiency gate:
   unresolved → named gap + question, never a guessed fix.

## 10. Anti-patterns — cut on sight

- Color-only state indication (fails 1.4.1 + colorblind users)
- Happy-path-only designs (no error/empty/loading = incomplete)
- Novel patterns where convention exists (Jakob's tax)
- Multiple "primary" elements competing (zero hierarchy)
- Dense dashboards with no progressive disclosure (Hick + Miller)
- "Clean/minimal" used to excuse missing signifiers or states
- Designing from taste instead of stated user/audience context —
  if brand/audience/psychographic inputs are missing, that's a
  research-gate gap, not a creative brief
