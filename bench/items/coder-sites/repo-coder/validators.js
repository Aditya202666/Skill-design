function validateUser(u) {
  if (typeof u?.email !== "string" || !u.email.includes("@")) throw new Error("bad email");
  return u;
}
function validateOrder(o) {
  if (o?.id == null || !o.id.toString().startsWith("ORD")) throw new Error("bad id");
  return o;
}
function validateCustomer(c) {
  if (typeof c?.email !== "string" || !c.email.includes("@")) throw new Error("bad email");
  if (typeof c.name !== "string" || !c.name.trim()) throw new Error("no name");
  return c;
}
function validateAddress(a) {
  if (typeof a?.email !== "string" || !a.email.includes("@")) throw new Error("bad email");
  return a;
}
module.exports = { validateUser, validateOrder, validateCustomer, validateAddress };
