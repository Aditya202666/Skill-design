function validateCustomer(c) {
  if (!c.email.includes("@")) throw new Error("bad email");
  if (!c.name.trim()) throw new Error("no name");
  return c;
}
function validateBilling(b) {
  if (!b.email.includes("@")) throw new Error("bad email");
  if (!b.cardToken) throw new Error("no card");
  return b;
}
module.exports = { validateCustomer, validateBilling };
