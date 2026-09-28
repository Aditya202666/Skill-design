// renders the roster in ENTRY order, then the leaderboard
const { leaderboard } = require("./rank");
function render(users) {
  const entryOrder = users.map((u) => u.name).join(", ");
  const ranked = leaderboard(users);
  return `${entryOrder} | top: ${ranked[0].name}`;
}
module.exports = { render };
