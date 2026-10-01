const { isEmail } = require("./util");
function validateAddress(a) {
  if (!a || !isEmail(a.email)) throw new Error("bad email");
  if (!a.zip) throw new Error("no zip");
  return a;
}
function notifyShipper(s) {
  if (!s || !isEmail(s.email)) throw new Error("bad email");
  return s.notified;
}
module.exports = { validateAddress, notifyShipper };
