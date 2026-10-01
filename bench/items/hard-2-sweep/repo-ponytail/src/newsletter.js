const { isEmail } = require("./util");
function subscribe(n) {
  if (!n || !isEmail(n.email)) throw new Error("bad email");
  return n;
}
module.exports = { subscribe };
