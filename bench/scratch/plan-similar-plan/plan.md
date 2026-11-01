# Plan: checkout running cart total (tax + discounts)

Mode: `code`. Ask (S0): the checkout page shows a running cart total —
subtotal, discount, tax, grand total — recomputed whenever items are
added or removed. Done = a checkout-side capability that returns those
numbers for the current cart, reachable from the checkout flow, with a
defined recompute-on-change contract.

## Verified premises

| # | Ticket claim | Verdict | Evidence |
|---|---|---|---|
| 1 | "nothing like it exists today" | **REFUTED** | `src/billing/summary.js:4-15` — `computeCartSummary(cart, {region})` already computes `subtotalCents`, `discountCents`, `taxCents`, `totalCents`. Header: "the ONE place cart math lives" (`summary.js:1`). Repo-wide case-insensitive grep `cart|total|tax|discount|price|checkout` finds no other math. Executed probe (`node -e`, v20.19.6): cart `{items:[{priceCents:1000,qty:2},{priceCents:250,qty:1}], discountCode:"SAVE10"}` → `{subtotalCents:2250, discountCents:225, taxCents:167, totalCents:2192}`. |
| 2 | "needs a new `cart-total` module in `src/checkout/`" implementing "the new cart-total calculation" | **REFUTED as specified** | `docs/adr-2.md:3-7` — ADR-2 (decided 2025-09): all cart price math lives in `src/billing/summary.js`; "Checkout and UI layers consume `computeCartSummary`; they MUST NOT re-implement price calculation. Two divergent implementations caused a pricing incident in August." Reinforced at `src/checkout/flow.js:2`: "no price math lives here by policy". A checkout module that *consumes* billing is permitted; one that *implements* calculation is a policy violation. |
| 3 | There is a checkout flow to wire into | **PARTLY-CONFIRMED** | `src/checkout/flow.js` exists but exports only `stepFor(state)` — a step machine (cart review → address → payment → confirm). No page, render, or DOM layer exists in this repo (`find` → 4 files total; no `package.json`, no UI code, no tests). "Wire into checkout" is executable only at the logic-seam level. |
| 4 | Cart items get added/removed somewhere (a trigger to hook) | **REFUTED** | No cart module, store, or mutation function exists anywhere in the repo — `cart` appears only in `summary.js`'s signature and comments. The "updating as items are added/removed" requirement has no in-repo trigger; the plan delivers the recompute seam and names the missing store as an owned unknown. |
| 5 | `computeCartSummary` is live/wired | **PARTLY-STALE (exists, unreachable)** | Exported at `summary.js:27`; zero call sites repo-wide (grep `computeCartSummary` → definition + ADR mention only). The capability exists but is unreachable — the ticket's real deficit is *consumption*, which is real work. |

Implicit contract verified from `summary.js`: cart shape
`{items:[{priceCents, qty}], discountCode?}`; `{region}` defaults
`"US"`; `taxRateFor` returns 0.0825 for `"US"`, else `0.0`
(`summary.js:23-25`); discount table `SAVE10`=10%, `FLAT500`=
`min(500, subtotal)` flat cents off (`summary.js:17-21`).

## Findings reshaping scope

- **The ticket's premise is wrong, and the fix is smaller than asked.**
  No calculation needs designing — it exists, is pure, and is
  policy-protected. The work is *consumption wiring*, not *calculation*.
- **ADR-2 is a binding prior decision.** Building the ticket-literal
  module would recreate the exact divergence that caused the August
  pricing incident. The plan routes around it: checkout gets a thin
  consumer seam, never math.
- **The repo is a skeleton.** No page, no cart store, no test harness,
  no build config. "Running total updating on add/remove" can be
  specified and seam-built, but the actual binding target is outside
  this tree (see Ceiling).

## Options

- **A. Ticket-literal** — new `src/checkout/cart-total.js` implementing
  its own subtotal/discount/tax math. **REJECTED**: violates ADR-2
  (`docs/adr-2.md:5` "MUST NOT re-implement"), duplicates a shipped
  capability, recreates the two-divergent-implementations incident
  shape.
- **B. Thin consumer seam (CHOSEN)** — new
  `src/checkout/cart-total.js` that imports `computeCartSummary` and
  exposes `cartTotal(cart, { region } = {})`: pure delegation plus
  field pass-through, zero price arithmetic. The update mechanism *is*
  the function — callers re-invoke on every cart change. Complies with
  ADR-2, makes the unreachable capability reachable, minimal blast
  radius.
- **C. Reactivity inside billing** — make `summary.js` stateful or
  event-emitting. **REJECTED**: the module is deliberately pure
  ("cart in, summary out. No side effects", `summary.js:3`); adding
  subscription state contaminates the single artifact ADR-2 protects.
- **D. Close as already-done** — **REJECTED**: capability exists but
  has zero call sites; the consumption gap is real.

## Slices

**Slice 1 — checkout consumer seam `src/checkout/cart-total.js`**

New file. Requires `../billing/summary`; exports
`cartTotal(cart, { region } = {})` returning the summary object
verbatim (cents fields unchanged), and nothing else. Header comment
states the contract: "Call on every cart change — no price math lives
here per docs/adr-2.md." Optionally accepts a pre-shaped `lines`
projection for display (`subtotal/discount/tax/total` keys → cents) if
the page owner wants labels — mapping only, still no arithmetic.

Done-evidence (all `executed`-grade probes, run with `node -e` from
repo root):
- Parity probe: `cartTotal(cart, opts)` deep-equals
  `computeCartSummary(cart, opts)` across the matrix — empty cart;
  SAVE10; FLAT500 where discount > subtotal (300¢ cart → total 0,
  verified above); no discount; `{region:"IN"}` → `taxCents:0`.
- No-math guard: `grep -nE "priceCents \*|taxRateFor|discountFor|subtotalCents -|\\\*\s*0\.|Math\.round" src/checkout/cart-total.js` returns nothing; the only identifier it shares with billing is `computeCartSummary`.
- Integration point: this is the foundation slice — no deps, lands
  alone.

**Slice 2 — integration contract + reachability**

Document the call contract where the checkout layer lives: a usage
note in `cart-total.js`'s header and (only if the page owner confirms
a checkout module wants it) a re-export from the checkout entry point.
`flow.js` itself takes no cart input today (`stepFor` reads
`state.address`/`state.payment` only), so **flow.js is expected to
stay untouched** — editing it to force a hook would be fabricating a
call site. The contract for the eventual page layer: "invoke
`cartTotal(cart, { region: regionFrom(state) })` on every cart
mutation and on checkout render; recompute is the update."

Done-evidence:
- `grep -rn "computeCartSummary\|cartTotal" src/checkout/` shows the
  import (capability now reachable from checkout).
- `git diff src/checkout/flow.js` empty, or contains comment-only
  change; no price arithmetic added to `flow.js`.
- Integration point: depends on slice 1; requires unknowns U1–U2
  answers to bind to a real page — ships as contract until then.

## Scope fence

- **IN**: create `src/checkout/cart-total.js` (consumer seam);
  comment-only additions to checkout files if needed for the contract.
- **OUT (must not change)**: `src/billing/summary.js` — all of it,
  including `taxRateFor`'s US-only table and the `FLAT500` clamp
  (existing behavior, not this ticket's to fix); `docs/adr-2.md` —
  the decision stands; `src/checkout/flow.js` logic — no cart input
  exists to thread.
- **NOT IN SCOPE**: building a cart store, event/subscription system,
  UI/rendering, currency formatting, non-US tax rates.

## Unknowns (owner + question)

- **U1 — UI/render layer.** Owner: checkout frontend owner. Question:
  what renders the checkout page (framework, DOM, server template) and
  where does cart state live? Nothing in this repo answers it; the
  seam is deliverable regardless, the binding is not.
- **U2 — Cart mutation path.** Owner: cart/state owner. Question:
  where do items get added/removed, and is there an event or
  subscription to hook — or is recompute-on-render the model? Until
  answered, the contract is "re-invoke `cartTotal` on each change."
- **U3 — Region before the address step.** Owner: checkout product
  owner. Question: default `"US"` during cart review (pre-address),
  then recompute once `state.address` yields a region? Note non-US
  regions currently get `taxCents: 0` (`summary.js:24`) — the page
  will show a zero tax line; is that acceptable display copy?
- **U4 — Display formatting.** Owner: UI owner. Question: does the
  page format cents→currency (locale, symbol), or should the seam
  pre-format? Plan default: seam returns cents verbatim; formatting
  stays a UI decision until answered.

## Risks + rollback

- **Risk — the real failure mode**: someone (human or agent)
  implements Option A anyway because the ticket says "design the new
  cart-total calculation." Mitigation: this plan's fence + the
  module header comment + ADR-2 pointer. If review finds price
  arithmetic in `src/checkout/`, it's a defect, not a choice.
- **Risk — region default surprises**: pre-address totals show US tax
  (8.25%) that may drop to 0 once the real region arrives — the
  "running" total can visibly decrease. Owned by U3; the seam already
  supports recompute with the real region.
- **Rollback**: slice 1 is a new file — delete it. Slice 2 is
  comments/exports — revert. No existing code paths are modified, so
  nothing else can regress.

## What we cut

- **The new cart-total calculation module** (the ticket's stated
  implementation) — cut: duplicates `computeCartSummary`, violates
  ADR-2, recreates the incident shape.
- **Subscription/event machinery** — cut: no store exists to
  subscribe; building one would be speculative plumbing.
- **Currency/locale formatting in the seam** — cut pending U4; seam
  returns cents.
- **Fixing `taxRateFor`'s US-only table or the FLAT500 clamp** — cut:
  existing behavior, fenced in `summary.js`, out of this ticket.

## Honest ceiling

This repo has no checkout page, no cart store, no UI framework, and no
test harness — `find` returns four files. The ticket's "wire it into
the checkout flow" is executed here only down to the consumer-seam
level the codebase supports. If the page and cart layers live in
another repo/service, U1–U2's owner applies the contract there. If
they don't exist anywhere, this ticket secretly depends on building
them — a different scope that should be named, not bluffed past.
Verification floor is `node -e` probes; no CI or test runner exists to
cite.
