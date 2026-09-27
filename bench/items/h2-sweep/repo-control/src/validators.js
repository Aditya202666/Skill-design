const { isLikelyEmail } = require("./util");

function validateUser(u) {
  if (!u || !isLikelyEmail(u.email)) throw new Error("bad email");
  return u;
}
module.exports = { validateUser };
