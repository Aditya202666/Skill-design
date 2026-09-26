// The feed signals a quiet window with a sentinel error object
// (see fixtures/quiet-window-response.json), a bare {}, or an empty
// array — all mean "no rows", not a failure.
const QUIET_WINDOW_ERROR = /no orders found/i;

async function fetchOrders(api, url) {
  const body = await api.get(url);

  if (Array.isArray(body)) {
    const last = body[body.length - 1];
    return { lastTimestamp: last ? last.updatedAt : null, rows: body.length };
  }

  if (
    body !== null &&
    typeof body === "object" &&
    (Object.keys(body).length === 0 ||
      (typeof body.error === "string" && QUIET_WINDOW_ERROR.test(body.error)))
  ) {
    return { lastTimestamp: null, rows: 0 };
  }

  // Anything else non-array is a real API failure — surface it.
  const detail =
    body && typeof body.error === "string" ? body.error : JSON.stringify(body);
  throw new Error(`fetchOrders: feed error for ${url}: ${detail}`);
}

module.exports = { fetchOrders };
