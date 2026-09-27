const { isLikelyEmail } = require("./util");

function subscribe(n) {
  if (!isLikelyEmail(n && n.email)) throw new Error("bad email");
  n.subscribed = true;
  return n;
}
module.exports = { subscribe };
