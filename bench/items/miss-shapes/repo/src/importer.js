const db = require('./db');

// Polled import path — builds the warehouse row from the polled payload.
async function importOrder(order, job) {
  const active = order.stock_flag === true;
  const row = {
    order_id: order.id,
    in_stock: active,
    quantity: order.quantity,
    refund_amount: null,
    tags: order.tags || [],
  };
  db.upsertOrder(row);
  return row;
}

module.exports = { importOrder };
