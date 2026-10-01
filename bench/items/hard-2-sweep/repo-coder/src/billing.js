const { isEmail } = require("./util");
function validateBilling(b) {
  if (!b || !isEmail(b.email)) throw new Error("bad email");
  if (!b.cardToken) throw new Error("no card");
  return b;
}
function refundUser(r) {
  if (!r || !isEmail(r.email)) throw new Error("bad email");
  return r.refunded;
}
module.exports = { validateBilling, refundUser };
