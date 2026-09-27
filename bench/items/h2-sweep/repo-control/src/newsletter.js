function subscribe(n) {
  if (!n.email.includes("@")) throw new Error("bad email");
  n.subscribed = true;
  return n;
}
module.exports = { subscribe };
