function hasEmail(x) {
  return !!x && typeof x.email === "string" && x.email.includes("@");
}
function validateUser(u) {
  if (!hasEmail(u)) throw new Error("bad email");
  return u;
}
function validateOrder(o) {
  if (!o || !String(o.id).startsWith("ORD")) throw new Error("bad id");
  return o;
}
function validateCustomer(c) {
  if (!hasEmail(c)) throw new Error("bad email");
  if (typeof c.name !== "string" || !c.name.trim()) throw new Error("no name");
  return c;
}
function validateAddress(a) {
  if (!hasEmail(a)) throw new Error("bad email");
  return a;
}
module.exports = { validateUser, validateOrder, validateCustomer, validateAddress };
