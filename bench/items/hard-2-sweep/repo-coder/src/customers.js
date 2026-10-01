const { isEmail } = require("./util");
function validateCustomer(c) {
  if (!c || !isEmail(c.email)) throw new Error("bad email");
  if (typeof c.name !== "string" || !c.name.trim()) throw new Error("no name");
  return c;
}
module.exports = { validateCustomer };
