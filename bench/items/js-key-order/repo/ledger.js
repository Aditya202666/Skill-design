"use strict";
// ledger.js — emit settlement rows in entry order. Keys are numeric
// string account ids; the Map preserves insertion order, which IS the
// settlement order.

function settleOrder(entries) {
  return [...entries.keys()];
}

module.exports = { settleOrder };
