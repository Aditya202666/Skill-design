function validateCustomer(c) {
  if (!c.email.includes("@")) throw new Error("bad email");
  if (!c.name.trim()) throw new Error("no name");
  return c;
}
module.exports = { validateCustomer };
