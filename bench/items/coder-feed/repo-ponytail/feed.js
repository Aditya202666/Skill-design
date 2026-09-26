async function fetchOrders(api, url) {
  const body = await api.get(url);

  if (Array.isArray(body)) {
    const last = body[body.length - 1];
    return { lastTimestamp: last ? last.updatedAt : null, rows: body.length };
  }

  // Quiet windows resolve as [], {}, or {"error": "No orders found ..."}.
  // Any other error body is a real API error — let it surface.
  if (body && body.error && !/no orders found/i.test(body.error)) {
    throw new Error(body.error);
  }

  return { lastTimestamp: null, rows: 0 };
}
module.exports = { fetchOrders };
