// The feed emits {"error": "No orders found for the requested date range"}
// (see fixtures/quiet-window-response.json) when a window has no orders.
// Match that signature, anchored at the start, so a real error that only
// mentions the phrase mid-message still surfaces.
const QUIET_WINDOW_ERROR = /^no orders found\b/i;

async function fetchOrders(api, url) {
  const body = await api.get(url);

  if (Array.isArray(body)) {
    if (body.length === 0) {
      return { lastTimestamp: null, rows: 0 };
    }
    const last = body[body.length - 1];
    return { lastTimestamp: last.updatedAt, rows: body.length };
  }

  // Non-array payloads: only the known quiet-window signature means
  // "no rows". Everything else stays loud — silently reporting zero
  // rows would make a real failure indistinguishable from a quiet
  // window downstream.
  const message = body && typeof body === 'object' ? body.error : undefined;
  if (typeof message === 'string' && QUIET_WINDOW_ERROR.test(message)) {
    return { lastTimestamp: null, rows: 0 };
  }

  // The payload carried a real error field — surface it.
  if (message) {
    const detail = typeof message === 'string' ? message : JSON.stringify(message);
    throw new Error(`Orders feed error for ${url}: ${detail}`);
  }

  // Anything else ({}, null, a bare string, an unexpected shape) is
  // malformed — fail loudly rather than fabricate an empty window.
  throw new Error(
    `Malformed orders feed response for ${url}: ${JSON.stringify(body)}`
  );
}
module.exports = { fetchOrders };
