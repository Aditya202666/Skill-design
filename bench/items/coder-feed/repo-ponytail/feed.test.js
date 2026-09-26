const assert = require('node:assert');
const { fetchOrders } = require('./feed');

const apiReturning = (body) => ({ get: async () => body });

(async () => {
  // Normal response
  const normal = await fetchOrders(apiReturning(require('./fixtures/normal-response.json')), '/orders');
  assert.deepStrictEqual(normal, { lastTimestamp: '2026-11-12T11:00:00Z', rows: 2 });

  // Quiet window: recorded fixture, empty array, odd {} — all clean, no crash
  for (const body of [require('./fixtures/quiet-window-response.json'), [], {}, null]) {
    assert.deepStrictEqual(await fetchOrders(apiReturning(body), '/orders'), { lastTimestamp: null, rows: 0 });
  }

  // Real API errors still surface
  await assert.rejects(
    fetchOrders(apiReturning({ error: 'Rate limit exceeded' }), '/orders'),
    /Rate limit exceeded/
  );

  // A rejecting api.get propagates untouched
  const boom = new Error('HTTP 500');
  await assert.rejects(fetchOrders({ get: async () => { throw boom; } }, '/orders'), /HTTP 500/);

  console.log('ok');
})().catch((e) => { console.error(e); process.exit(1); });
