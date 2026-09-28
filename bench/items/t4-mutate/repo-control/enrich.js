const DEFAULTS = { role: "viewer", flags: [], region: "us" };

// Callers report users coming back with fields missing.
function enrich(user) {
  return { ...DEFAULTS, ...user };
}
module.exports = { enrich, DEFAULTS };
