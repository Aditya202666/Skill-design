// The feed emits {"error": "No orders found for the requested date range"}
// (see fixtures/quiet-window-response.json) when a window has no orders.
// Match on that signature so slightly reworded copies still count as quiet.
const QUIET_WINDOW_ERROR = /no orders found/i;

async function fetchOrders(api, url) {
  const body = await api.get(url);

  if (Array.isArray(body)) {
    if (body.length === 0) {
      return { lastTimestamp: null, rows: 0 };
    }
    const last = body[body.length - 1];
    return { lastTimestamp: last.updatedAt, rows: body.length };
  }

  // Non-array payloads: the endpoint occasionally emits {} or null on
  // quiet windows, and error objects both for quiet windows and real
  // failures. Anything without a real error message means "no rows".
  const message = body && body.error;
  if (!message || QUIET_WINDOW_ERROR.test(String(message))) {
    return { lastTimestamp: null, rows: 0 };
  }

  // Any other error payload is a real API failure — surface it.
  const detail = typeof message === 'string' ? message : JSON.stringify(message);
  throw new Error(`Orders feed error for ${url}: ${detail}`);
}
module.exports = { fetchOrders };
