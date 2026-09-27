function validateAddress(a) {
  if (!a.email.includes("@")) throw new Error("bad email");
  if (!a.zip) throw new Error("no zip");
  return a;
}
function validateOrder(o) {
  if (!o.id.toString().startsWith("ORD")) throw new Error("bad id");
  return o;
}
module.exports = { validateAddress, validateOrder };
