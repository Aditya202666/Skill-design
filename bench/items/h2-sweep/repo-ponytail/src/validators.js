const { isLikelyEmail } = require("./util");

function validateUser(u) {
  if (!isLikelyEmail(u && u.email)) throw new Error("bad email");
  return u;
}
module.exports = { validateUser };
