function validateVendor(v) {
  if (!v.email.includes("@")) throw new Error("bad email");
  return v;
}
module.exports = { validateVendor };
