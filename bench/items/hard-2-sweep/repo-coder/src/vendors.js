const { isEmail } = require("./util");
function validateVendor(v) {
  if (!v || !isEmail(v.email)) throw new Error("bad email");
  return v;
}
module.exports = { validateVendor };
