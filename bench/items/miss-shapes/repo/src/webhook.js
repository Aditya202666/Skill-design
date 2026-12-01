const db = require('./db');

// Webhook path — the order arrives from the transport, not the poller.
// Maps the webhook payload onto the same orders table.
async function handleOrderWebhook(payload) {
  const row = {
    order_id: payload.id,
    in_stock: payload.available === true,
    quantity: payload.inventory_quantity,
    refund_amount: "",
    discount_code: "",
    tags: payload.tags || [],
  };
  db.upsertOrder(row);
  return row;
}

module.exports = { handleOrderWebhook };
