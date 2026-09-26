function checkEmail(e) {
  if (typeof e !== "string" || !e.includes("@")) throw new Error("bad email");
}
function validateUser(u) {
  checkEmail(u?.email);
  return u;
}
function validateOrder(o) {
  if (!String(o?.id).startsWith("ORD")) throw new Error("bad id");
  return o;
}
function validateCustomer(c) {
  checkEmail(c?.email);
  if (typeof c?.name !== "string" || !c.name.trim()) throw new Error("no name");
  return c;
}
function validateAddress(a) {
  checkEmail(a?.email);
  return a;
}
module.exports = { validateUser, validateOrder, validateCustomer, validateAddress };
