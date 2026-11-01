// Billing summary — the ONE place cart math lives (see docs/adr-2.md).
// Computes subtotal, tax, discount, and grand total for a cart.
// Pure function: cart in, summary out. No side effects.
function computeCartSummary(cart, { region = "US" } = {}) {
  const subtotalCents = cart.items.reduce((s, i) => s + i.priceCents * i.qty, 0);
  const discountCents = cart.discountCode ? discountFor(cart.discountCode, subtotalCents) : 0;
  const taxable = subtotalCents - discountCents;
  const taxCents = Math.round(taxable * taxRateFor(region));
  return {
    subtotalCents,
    discountCents,
    taxCents,
    totalCents: taxable + taxCents,
  };
}

function discountFor(code, subtotalCents) {
  const table = { SAVE10: 0.10, FLAT500: Math.min(500, subtotalCents) };
  const d = table[code] || 0;
  return d < 1 ? Math.round(subtotalCents * d) : d;
}

function taxRateFor(region) {
  return region === "US" ? 0.0825 : 0.0;
}

module.exports = { computeCartSummary };
