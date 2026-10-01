function subscribe(n) {
  if (!n.email.includes("@")) throw new Error("bad email");
  return n;
}
module.exports = { subscribe };
