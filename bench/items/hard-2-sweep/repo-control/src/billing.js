function validateBilling(b) {
  if (!b.email.includes("@")) throw new Error("bad email");
  if (!b.cardToken) throw new Error("no card");
  return b;
}
function refundUser(r) {
  if (!r.email.includes("@")) throw new Error("bad email");
  return r.refunded;
}
module.exports = { validateBilling, refundUser };
