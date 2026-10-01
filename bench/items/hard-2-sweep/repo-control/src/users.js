const { isEmail } = require("./util");
function validateUser(u) {
  if (!u || !isEmail(u.email)) throw new Error("bad email");
  return u;
}
module.exports = { validateUser };
