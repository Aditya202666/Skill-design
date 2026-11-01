# Plan: cart running total on the checkout page

## Premise check — do not build a new module

The ticket assumes a new `src/checkout/cart-total` module is needed
because "nothing like it exists." That is false:

- `src/billing/summary.js` exports `computeCartSummary(cart, { region })`,
  a pure function returning `{ subtotalCents, discountCents, taxCents,
  totalCents }` — exactly the math this feature needs.
- `docs/adr-2.md` (ADR-2) mandates that ALL cart price math lives in
  `src/billing/summary.js`; checkout/UI layers consume it and MUST NOT
  re-implement price calculation. A past duplicate implementation caused
  a pricing incident.
- `src/checkout/flow.js` restates the policy: "no price math lives here."

So the real work is **wiring, not calculation**. The plan is to expose
`computeCartSummary`'s output as the running total and recompute it
whenever the cart changes.

## Design

- **Single source of truth:** `computeCartSummary` (unchanged).
- **Derived value, not stored state:** the running total is computed
  from the current cart on every render/mutation — no cached total that
  can drift.
- **Recompute triggers:** item added, item removed, qty changed,
  `discountCode` set/cleared, `region` changed.
- **Checkout side holds formatting only.** If a display adapter is
  wanted, it converts `*Cents` to display strings; it contains zero
  arithmetic on prices.

## Implementation steps

1. **`src/checkout/flow.js`** — add a selector alongside `stepFor`:

   ```js
   const { computeCartSummary } = require("../billing/summary");

   function cartSummary(state) {
     return computeCartSummary(state.cart, { region: state.region });
   }
   ```

   Export it as `cartSummary` (keep `module.exports = { stepFor, cartSummary }`).

2. **Wire the view layer** — wherever checkout state is rendered, call
   `cartSummary(state)` and display `subtotalCents`, `discountCents`,
   `taxCents`, `totalCents`. The repo has no view file today; if the
   checkout page needs a display component, add `src/checkout/view.js`
   that formats the summary (cents → currency string) and reads cart
   mutations. It must import the summary — never compute it.

3. **Recompute on mutation** — in the add/remove/qty/discount/region
   update path, recompute via `cartSummary` after each state change and
   pass the fresh summary to the render. No incremental patching of the
   total (e.g., "add item price to old total") — always full recompute
   so tax/discount interactions stay correct.

4. **No changes to `src/billing/summary.js`** — it already returns all
   four needed fields.

## Behavior to preserve (already correct in `computeCartSummary`)

- Discounts apply pre-tax: `taxable = subtotal - discount`.
- `SAVE10` = 10% of subtotal; `FLAT500` = min(500, subtotal) flat;
  unknown codes → 0.
- Tax: 8.25% for `US`, 0% elsewhere; computed on the discounted amount.
- Empty cart → all zeros.

## Verification

- Probe script or tests asserting through the checkout wiring:
  - add item → `totalCents` increases; remove → decreases; qty change → updates.
  - `SAVE10` reduces total and tax; `FLAT500` caps at subtotal; bogus
    code leaves total unchanged.
  - `region: "US"` vs other → tax appears/disappears.
  - empty cart → `totalCents === 0`.
- Architecture audit: `grep -n "priceCents\|taxRate\|discount" src/checkout/`
  shows no arithmetic — only the `computeCartSummary` import/call.

## Explicit non-goals

- No `src/checkout/cart-total.js` containing any price math.
- No second discount table or tax-rate constant anywhere in checkout/UI.
- No stored/cached running total on checkout state.

## Open question for implementer

The repo has no cart-mutation or render entry point yet (`flow.js` is a
pure stepper). Confirm with the team where add/remove events land and
where the page renders; the wiring target (step 2) goes there, but the
"one call to `computeCartSummary`, formatting only" constraint holds
regardless.
