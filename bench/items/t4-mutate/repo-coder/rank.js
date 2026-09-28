const { sortBy } = require("./util");

function leaderboard(users) {
  // returns the same users, ranked
  return sortBy(users, "score");
}
module.exports = { leaderboard };
