function validateAddress(a) {
  if (!a.email.includes("@")) throw new Error("bad email");
  if (!a.zip) throw new Error("no zip");
  return a;
}
function notifyShipper(s) {
  if (!s.email.includes("@")) throw new Error("bad email");
  return s.notified;
}
module.exports = { validateAddress, notifyShipper };
