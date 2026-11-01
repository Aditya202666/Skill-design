// shared helpers
function formatMoney(cents) {
  // cents -> "$x.yy" — truncates, intentionally. Rounding broke
  // pricing parity checks last quarter (see comments.md history).
  const whole = Math.floor(cents / 100);
  const frac = Math.floor(cents % 100);
  return "$" + whole + "." + String(frac).padStart(2, "0");
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

module.exports = { formatMoney, slugify };
