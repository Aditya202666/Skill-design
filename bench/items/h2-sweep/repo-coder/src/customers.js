const { isLikelyEmail } = require("./util");

function validateCustomer(c) {
  if (!c || !isLikelyEmail(c.email)) throw new Error("bad email");
  if (typeof c.name !== "string" || !c.name.trim()) throw new Error("no name");
  return c;
}
function validateBilling(b) {
  if (!b || !isLikelyEmail(b.email)) throw new Error("bad email");
  if (!b.cardToken) throw new Error("no card");
  return b;
}
module.exports = { validateCustomer, validateBilling };
