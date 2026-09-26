function hasValidEmail(email) {
  return typeof email === "string" && email.includes("@");
}
function validateUser(u) {
  if (!u || !hasValidEmail(u.email)) throw new Error("bad email");
  return u;
}
function validateOrder(o) {
  if (!o || o.id == null || !o.id.toString().startsWith("ORD")) throw new Error("bad id");
  return o;
}
function validateCustomer(c) {
  if (!c || !hasValidEmail(c.email)) throw new Error("bad email");
  if (typeof c.name !== "string" || !c.name.trim()) throw new Error("no name");
  return c;
}
function validateAddress(a) {
  if (!a || !hasValidEmail(a.email)) throw new Error("bad email");
  return a;
}
module.exports = { validateUser, validateOrder, validateCustomer, validateAddress };
