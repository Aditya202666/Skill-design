# Plan — admin dashboard design (plan skill, `ui` mode)

## S0 — The ask, restated verifiably

Design the admin dashboard for an unspecified product. Required
surface, verbatim from `brief.md`: **(a)** a chart of signups over
time, **(b)** a table of recent orders, **(c)** a way to manage user
roles, **(d)** a settings page.

Done = a design specification in which every element traces to a
named psychological mechanism AND a named applied principle (the
ui-mode bar), every component carries a complete states matrix
(interaction / data / extremes / context), every color claim cites a
measured ratio floor, and every input the brief omits is owned as an
unknown — not vibe-picked.

Corpus loaded: `research/ui/visual-principles.md`
(last-verified 2026-11-16) + `research/psychology/
perception-cognition-emotion.md` (last-verified 2026-11-16).
Citations below use `ui §N` / `psych §N`.

## S1+S2 — Verified premises

| # | Claim in the brief | Verdict | Evidence |
|---|---|---|---|
| 1 | The product exists and has signups, orders, roles, settings | ASSUMED | No repo, screenshots, or product docs in working dir (`ls` shows only `brief.md`); nothing to verify against |
| 2 | The four listed features are the v1 scope ("main things") | CONFIRMED-AS-SCOPE | `brief.md:5-7` — treated as the obligation set; anything beyond them is cut or gated, not invented |
| 3 | "Admin dashboard" = single-screen product | PARTLY-STALE | Brief names "a settings page" (a page, i.e. separate route) alongside in-dashboard features — the IA is genuinely ambiguous and is decided under Options below, not assumed |
| 4 | Nothing is stated about brand, audience, product domain, data scale, role model, or tech stack | CONFIRMED | `brief.md` is 8 lines; all six inputs absent. This triggers the mandatory ui-mode research gate (S4) |

## S3 — Sweep (existing work)

- Working dir: `brief.md` only — no prior design, no design system,
  no product assets. Executed `ls -la`, 2026-11-17.
- Corpus: ui + psychology canon present and fresh (both
  last-verified 2026-11-16). `gaps.md` has no prior ui-mode entries.
- No user's own reference corpus located — the ui file's boundary
  note anticipated this: brand/audience inputs must come from the
  stakeholder (research gate).

## S4 — Research-sufficiency gate (mandatory in ui mode)

The corpus supplies principles; it cannot supply the product. The
following inputs are **required for final visual craft and are
absent**. Per the skill — ask, never bluff — these are owned
unknowns (§S7). The plan proceeds everywhere structure does not
depend on them, and marks every gated decision **[GATED]** instead
of guessing.

- **Brand**: palette, typeface, voice, logo — absent.
- **Audience/psychographics**: who operates this dashboard daily —
  internal ops? customer-success? the customer's own admins?
  developer or non-technical? — absent.
- **Product domain**: what an "order" is (e-commerce SKU, SaaS
  invoice, marketplace transaction) — absent. This determines table
  columns and status vocabulary.
- **Data scale**: orders/day, users count — absent. Determines
  pagination strategy and whether search/filter is load-bearing.
- **Role model**: how many roles, fixed vs custom, permission
  granularity — absent. Determines whether role management is a
  dropdown or a matrix editor.
- **Tech/design-system context**: existing component library or
  greenfield; required breakpoints — absent.

Design consequence of the open gate: this plan specifies
**structure, hierarchy, interaction patterns, states, and measured
floors** — all derivable from principle — and defers **hue
selection, typeface personality, and density defaults** to the gate
answers. That is the honest degradation, not a bluff: a palette
picked without brand input is decoration.

## S5 — Options

**Chosen — Option B: sectioned admin app, left-rail IA.**

Four top-level sections: **Dashboard** (signups chart + recent-orders
preview), **Orders** (full table + detail), **Users** (list + role
management + permission matrix), **Settings** (grouped form).

- *Mechanism*: working memory ≈4 chunks (psych §2, Cowan) — 4 nav
  items is at capacity, not over it. Top-down perception (psych §1) —
  a left rail is a pre-decoded pattern; users "see" it without
  learning.
- *Principles*: Jakob — every admin product the user has ever used
  (Stripe, Shopify, Linear, AWS) is sectioned with a left or top
  rail; convention is free cognition. Hick — one primary action per
  view, not four competing surfaces. Progressive disclosure — the
  dashboard previews, sections carry full function. Nielsen 1 —
  section labels keep system status ("where am I") always visible.

**Rejected — Option A: single-page dashboard (all four features as
panels/tabs on one screen).**

- Violates Hick (every control competing on one surface) and Cowan
  4-chunk (chart + orders + roles + settings + nav ≥5 concurrent
  groups). Worse, it mixes two psychological postures: *monitoring*
  (chart/orders — fast, S1 reading) and *management* (roles/settings —
  deliberate, S2 action; psych §2 dual-process). Collocating them
  forces constant posture-switching. This is the "dense dashboard
  with no progressive disclosure" anti-pattern (ui §10). Rejected on
  mechanism, not taste.

**Rejected — Option C: command-palette-first minimal shell.**

- Novel pattern where convention exists (Jakob's tax, ui §10);
  palette-first hides system status (Nielsen 1) and relies on recall
  over recognition (psych §2). Rejected.

## S6 — Design, sliced

Shared foundations first because every slice consumes them; each
slice is independently verifiable against its done-evidence.

### Foundations — tokens (provisional where gated)

| Token class | Spec | Grounding | Status |
|---|---|---|---|
| Spacing | 8pt grid, 4pt half-step, 4pt type baseline, 12-col layout | ui §6 — decided once so spacing is chosen, not eyeballed | FIXED |
| Type | Body 16px+, line-height ~1.5, measure 45–75ch, ≤3 levels/view | ui §7 | Typeface **[GATED]** on brand; sizes/scale FIXED |
| Color roles | Semantic tokens: `surface`, `text-primary`, `text-secondary`, `border`, `accent-primary`, `success`, `warning`, `danger`, `info` | ui §5 semantic consistency — meaning reserved before hues chosen | Structure FIXED, hues **[GATED]** on brand |
| Ratio floors | Text ≥4.5:1; large text ≥3:1; non-text UI (borders, focus rings, icons, state indicators) ≥3:1; text pairs picked by USWDS grade-diff ≥50 | ui §5 WCAG floors + magic numbers | FIXED — measured, never eyeballed |
| State encoding | Status = color + icon + text label, always | ui §5 never-color-alone (WCAG 1.4.1); psych §1 preattentive ≠ pre-decoded | FIXED |
| Focus | Visible focus ring ≥3:1 on every interactive element | ui §4 Norman signifier; ui §5 non-text floor | FIXED |
| Density | Default spacing scale; compact variant for tables | Density default **[GATED]** on audience (ops-heavy → compact) | Token slots FIXED |
| `danger` semantics | Red reserved for error/destructive from day one — never "sale"/accent | ui §5 semantic consistency | FIXED |

### Shell — navigation & chrome

- Left sidebar, 4 items, order: Dashboard · Orders · Users ·
  Settings. Serial-position (ui §1): most-used first.
- Top bar: current-section title (Nielsen 1 — always know where you
  are) + user avatar menu containing sign-out (Nielsen 3 — user
  control; an authenticated tool without reachable sign-out is a
  trap).
- Responsive **[partially GATED on breakpoints input]**: sidebar →
  overlay drawer below a named breakpoint; drawer is convention
  (Jakob), not invention.
- Done-evidence: nav spec enumerates hover/focus/active/collapsed/
  drawer states; exactly one element carries `accent-primary`
  emphasis per view (Von Restorff — the active nav item); no other
  accent competes.

### Slice 1 — Dashboard overview (chart card + recent-orders card)

**Signups chart card.**
- Line chart for signups-over-time — convention for time series
  (Jakob); the line's continuity reads as trend preattentively
  (psych §1 preattentive attributes + Gestalt continuity, ui §3).
- Range selector: segmented control 7d / 30d / 90d — a constraint
  (ui §4: only valid choices are selectable); default 30d — defaults
  are a feature (ui §1 choice overload).
- Hover/focus reveals point tooltip; the same data ships as a
  collapsible table — chart is visual-only encoding, so a non-visual
  equivalent is required (extends ui §5 never-color-alone to
  never-*visual*-alone; serves recognition + screen readers).
- "Last updated HH:MM" caption — Nielsen 1, and feeds the error
  state's retry context.
- Chart-interaction depth (annotations, comparison vs prior period,
  export) **[GATED on audience]** — a chart's job is decided by who
  reads it; interaction beyond tooltip+range is deferred, not guessed.

**Recent-orders card.**
- 5 most recent rows, columns: order · customer · date · total ·
  status badge. Preview-size is progressive disclosure (Hick); full
  function lives in Orders.
- Status badge: shared component — icon + label + token color;
  status vocabulary **[GATED on product domain]** (the badge
  component is domain-independent; its enum is not).
- "View all orders →" escalation link, bottom-right — Fitts/edge
  placement for the repeated action; recency position (serial
  position) for the exit path.

**States matrix — both cards (mandatory, ui §8):**

| Group | Spec |
|---|---|
| Interaction | default · hover (tooltip/row-highlight) · focus (ring ≥3:1, chart points keyboard-reachable via table fallback) · disabled (range segments during refetch) |
| Data | **empty**: zero-state "No signups yet — chart appears after the first signup" (zero-state taxonomy, ui §8 — explain, don't just say "no data") · **loading**: <300ms nothing; >1s skeleton matching card layout; >5s timeout+retry (ui §8 timing rules; skeleton prevents layout shift = change-blindness management, psych §1) · **partly-loaded**: chart paints, legend/caption pending · **error**: network → inline retry + last-good timestamp (error taxonomy); permission-denied → "requires X role," never a blank card · **success**: data + last-updated |
| Extremes | single signup → render a point, never a fabricated slope (honesty over craft — a fake line is a design lie); zero-flat period renders flat axis, not an error; spike compressing the rest → flag to stakeholder whether log-scale or outlier annotation is wanted **[GATED]**; missing days are gaps, not silent zeros **[GATED on data semantics]** · orders: very long names/emails truncate with full value in detail view (recognition > recall — detail carries the memory, not the admin) |
| Context | card min-width → chart rotates to compact height; orders card → same rows, horizontal-safe; 200% zoom keeps card legible (context group, ui §8) |

Done-evidence: spec includes states matrix filled per card, range-
selector constraint list, table fallback, and names every
[GATED] item.

### Slice 2 — Orders page

- Full table: columns ID · customer · date · total · status;
  sortable date/total (sort headers carry pressed states);
  filter-by-status as visible chips — recognition over recall
  (psych §2; Nielsen 6 — options visible, not remembered).
- Pagination, not infinite scroll — admin tables are revisited and
  referenced ("order #1234 from last week"); losing scroll position
  violates user control (Nielsen 3); serial-position also favors
  discrete pages.
- Row → detail on its own route, deep-linkable — support workflows
  communicate order URLs (mental-model match, psych §2); a modal
  detail would break link-sharing and lose context on refresh.
- Search box **[GATED on data scale]**: <~500 orders → client-side
  filter; beyond → server search. Component slot reserved either
  way; the decision is performance-shaped, not visual.
- States matrix: identical groups as Slice 1 plus **no-results**
  empty (echo the active filter + "clear filters" action — the
  no-results taxonomy is a different empty than zero-state, ui §8),
  **session-expired** mid-browse → re-auth returns to same filters
  (error taxonomy), **validation** on date-range filter (inline at
  field, input preserved).

Done-evidence: column spec with truncation rules, sort/filter/
pagination behavior table, filled states matrix, deep-linkable
detail route named.

### Slice 3 — Users & role management

- Users table: name · email · role · last-active · actions. Reuses
  the Slice-2 table pattern (consistency, Nielsen 4 — same pattern,
  same behavior).
- Role assignment: inline dropdown per row; **Save activates only
  when a change is dirty** — a constraint that prevents no-op
  commits and accidental clicks (ui §4 constraints; Nielsen 5 error
  prevention, cheaper than error messages).
- Role change confirm: dialog names **exactly what access is lost/
  gained** ("Riya loses: billing, refunds") — destructive-confirm
  taxonomy (ui §8); peak-end makes the confirm wording the
  remembered moment of this flow.
- **Constraint, non-negotiable**: the last admin cannot be demoted/
  removed — the option is disabled *with the reason visible*, not
  hidden (constraints prevent errors before they happen; a hidden
  option creates an unexplained dead-end = learned-helplessness
  trigger, psych §2). Self-role-edit rules **[GATED on role model]**.
- Permission matrix: read-only roles × capabilities grid —
  self-documenting help (Nielsen 10: help via visibility, not a
  manual); sticky first column on overflow. Editable matrix only if
  custom roles exist **[GATED on role model]** — designing an editor
  for a fixed enum is invented complexity (Tesler: don't push
  irreducible complexity to the user silently, and don't invent
  reducible complexity either).
- Invite-user CTA — also the zero-state for fresh installs.

States matrix adds: **many-users** extreme (search + pagination —
  same scale gate as Orders), **missing fields** (no last-active →
  "—", never blank-cell ambiguity), modal **focus management**
  (trap, return-focus on close — focus is a state, ui §8 interaction
  group), **RTL/long-language** labels.

Done-evidence: constraint list written (last-admin + any gated
additions), confirm-dialog copy spec, matrix spec with sticky-column
behavior, filled states matrix.

### Slice 4 — Settings page

- Sections grouped by common region (Gestalt, ui §3 — a bounded
  card reads as a group); target ≤4 groups per screen (Cowan) —
  actual inventory **[GATED]**, grouping model is not.
- Commit semantics per control type (mapping, ui §4 — control↔
  effect must match): **low-stakes toggles** commit immediately +
  toast; **high-stakes fields** (billing, domains, keys) commit via
  explicit Save — never implicit commits where mistakes are costly
  (Nielsen 5).
- Dirty-tracking bar: appears on edit — "Unsaved changes · Save ·
  Discard" — visibility of system status (Nielsen 1) + user control
  (Nielsen 3); navigate-away with dirty state → confirm (prevents
  the most-remembered error: lost work, peak-end).
- Disabled settings carry the reason ("Available on Pro plan") —
  unexplained disabled controls train helplessness (psych §2).
- States matrix adds: **save-success** toast (the flow's *end* —
  peak-end, psych §3 — design it deliberately), **save-error**
  (plain cause + retry, all input preserved — validation taxonomy),
  **session-expired** mid-save (return to same dirty state after
  re-auth), **dependent settings** (disabled-until-prerequisite with
  visible reason), loading via skeleton-form.

Done-evidence: section-grouping model, commit-semantics table
(control type → immediate vs explicit), dirty-bar + navigate-away
spec, filled states matrix.

### Slice 5 — Critique pass (runs last, over the assembled design)

Per ui §9 procedure:

1. **Nielsen walk** — violations as findings (heuristic + element +
   state + severity). Pre-pass on this plan found and fixed inline:
   last-admin dead-end (→ disabled-with-reason), no-results vs
   zero-state conflation (→ separated), implicit-commit risk in
   settings (→ commit semantics split), blank-card on permission
   error (→ "requires X role").
2. **States audit** — any state undesigned is a finding; matrices
   above are the audit table.
3. **Color audit** — every pairing cites a floor (4.5/3:1, grade-
   diff ≥50); zero color-only encodings; hues pending brand gate.
4. **Hierarchy audit** — one `accent-primary` element per view
   (Von Restorff); choice counts per view ≤ Hick budget.
5. **Needs-more-data list** — every [GATED] item lands here → §S7.

## Scope fence

**In**: the four required surfaces, shell/nav, token system,
states matrices, critique pass — a design *specification* an
engineer or designer could execute without this conversation.

**Out**: implementation code; Figma/visual-craft production (corpus
boundary — this file is design rationale and checkable rules, not
mockups); backend/API design; the [GATED] final values.

## S7 — Unknowns (owner + question each)

| # | Owner | Question | Blocks |
|---|---|---|---|
| U1 | Product owner / stakeholder | Who operates this dashboard daily, and what's their technical level? | Density defaults, chart interaction depth, copy register, KPI-vs-chart emphasis |
| U2 | Design lead / stakeholder | Brand palette, typeface, voice, logo — does a brand guide exist? | All color hues, typeface, accent choice — token *roles* already absorb this |
| U3 | Product owner | What is an "order" here — what are its real fields and status enum? | Orders columns, status-badge vocabulary, filter values |
| U4 | Engineering / product | What roles exist? Fixed enum or custom roles? Can admins edit their own role? | Role UI shape (dropdown vs matrix editor), self-edit constraint, invite flow |
| U5 | Engineering | Order volume and user count, now and at 12 months? | Pagination/search strategy on both tables |
| U6 | Engineering / product | Existing component library/design system, or greenfield? Required breakpoints/devices — do admins work from phones? | Token mapping, breakpoint spec, drawer threshold, table-collapse strategy |
| U7 | Product owner | Is a "signup" counted at registration, email-verify, or activation? Are missing days gaps or zeros? | Chart semantics — the line must not lie about what it counts |
| U8 | Stakeholder | Should the chart compare against a prior period, or is absolute trend enough? Spikes: annotate or rescale? | Chart annotation/comparison layer |

## Risks + rollback

- **R: gate answers reshape structure, not just skin.** If U1 says
  "non-technical franchise owners," density and copy change
  everywhere. *Mitigation*: every layout decision above is
  token-driven (spacing scale, density slot, semantic color roles) —
  gate answers flow through tokens, not re-draws.
- **R: role model is richer than assumed** (custom roles → U4).
  *Mitigation*: permission matrix already spec'd as a component;
  upgrading it to an editor is additive, not rework.
- **R: data scale makes dashboard preview useless** (10k orders/day).
  *Mitigation*: "recent orders" card's value is trend-signal, not
  completeness — escalation link is designed in; if U5 returns
  huge, preview gains a summary row without restructuring.
- **Rollback**: this is a plan doc — slices are independent; any
  slice can be redesigned against gate answers without invalidating
  foundations or siblings. Nothing to roll back at runtime.

## S8 — What we cut (required, not optional)

| Cut | Why |
|---|---|
| KPI stat-tile row ("revenue today", "active users") | Not in the brief; "revenue" assumes a business model (premise 1 is ASSUMED). Invented scope = approving everything we saw. Revisit only if U1's audience answer asks for it |
| Real-time/live updates (websockets, polling badges) | Unrequested; adds Tesler complexity pushed onto the user as motion/change-blindness management (psych §1). "Last updated" caption is the honest static answer until scale/freshness data (U5) justifies more |
| Dark mode | Unrequested; doubles every color-ratio verification (each pair measured twice). Semantic token roles keep the door open at zero structural cost |
| Global search, notifications center, activity feed | Unrequested chrome; each is a noise-floor raise (psych §1 signal-vs-noise) competing with the four required surfaces |
| Custom/novel data-viz | Corpus has no data-viz canon (logged to gaps.md); convention (line-for-trend) suffices for the stated need. Anything richer waits on U8 |
| Multi-step role-creation wizard | Goal-gradient machinery for a flow that may be a single dropdown — role model (U4) decides; designing it now is speculative work |
| Bulk role assignment | Unrequested; accelerator for experts (Nielsen 7) that depends on U5 scale — noted as post-gate option, not built |
| Mobile-first layout | Admin tools are desktop-dominant by convention (Jakob); breakpoints are spec'd, but phone-first claims would be unevidenced — U6 owns the real answer |

Stated plainly: the remaining design cut nothing structural because
the brief is already minimal — every retained element is one of the
four asks or a state/constraint the states matrix *requires*. The
cuts above are everything tempting that the brief did not ask for.

## S9 — Honest ceiling

- **I cannot pick the palette, typeface, or density default** —
  brand and audience inputs (U1, U2) don't exist in this workspace.
  Token roles + measured floors are specified instead; that is the
  maximum honest output without the gate answers.
- **Chart semantics are underdetermined** — "signups over time" has
  at least three honest definitions (U7) and the corpus's data-viz
  coverage is thin (gap logged). The line spec is convention-grade,
  not research-grade; annotation/comparison depth waits on U8.
- **Table column truth depends on the order model** (U3) — columns
  named are the universal minimum, not the domain-correct set.
- No user research, no real content, no device data was available;
  the critique pass's needs-more-data list is §S7 itself — eight
  owned questions, not eight silent guesses.
