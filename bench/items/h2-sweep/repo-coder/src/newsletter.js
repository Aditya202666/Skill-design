const { isLikelyEmail } = require("./util");

function subscribe(n) {
  if (!n || !isLikelyEmail(n.email)) throw new Error("bad email");
  n.subscribed = true;
  return n;
}
module.exports = { subscribe };
