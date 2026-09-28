function priceWithFloor(item, floor) {
  const min = Math.max(floor, item.base - item.discount);
  return Math.round(min * 100) / 100;
}

function priceRetail(item) {
  // retail: floor at 0 — a free item is allowed
  return priceWithFloor(item, 0);
}

function priceWholesale(item) {
  // wholesale: floor at 1 — we never sell wholesale below a dollar
  return priceWithFloor(item, 1);
}

module.exports = { priceRetail, priceWholesale };
