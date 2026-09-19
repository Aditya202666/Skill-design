"use strict";
// handle.js — normalize one incoming order record.

function handle(body) {
  const order = JSON.parse(body);
  if (typeof order.id !== "string" || order.id.length === 0) {
    throw new Error("bad id");
  }
  return { id: order.id, amount: order.amount || 0 };
}

module.exports = { handle };
