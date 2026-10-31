// Checkout flow — steps: cart review -> address -> payment -> confirm.
// NOTE: no price math lives here by policy (docs/adr-2.md).
function stepFor(state) {
  if (!state.address) return "address";
  if (!state.payment) return "payment";
  return "confirm";
}

module.exports = { stepFor };
