function isLikelyEmail(s) {
  return typeof s === "string" && s.indexOf("@") > 0;
}
module.exports = { isLikelyEmail };
