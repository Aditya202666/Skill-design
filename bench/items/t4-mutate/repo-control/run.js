const { enrich } = require("./enrich");
function batch(users) {
  return users.map(enrich);
}
module.exports = { batch };
