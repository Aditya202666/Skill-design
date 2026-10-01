function isEmail(s) {
  return typeof s === "string" && s.indexOf("@") > 0;
}
function isZip(z) {
  return typeof z === "string" && z.length === 5;
}
module.exports = { isEmail, isZip };
