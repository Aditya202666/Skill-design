// Self-check for feed.js — run: node feed.test.js
const assert = require('assert');
const { fetchOrders } = require('./feed');

const respond = (body) => ({ get: async () => body });
const fail = (err) => ({ get: async () => { throw err; } });

const normal = require('./fixtures/normal-response.json');
const quiet = require('./fixtures/quiet-window-response.json');

(async () => {
  // Normal window: rows counted, last timestamp returned.
  assert.deepStrictEqual(await fetchOrders(respond(normal), '/orders'), {
    lastTimestamp: '2026-11-12T11:00:00Z',
    rows: 2,
  });

  // Quiet windows: error-shaped body, empty array, and odd payloads
  // all return cleanly with no rows.
  for (const body of [quiet, [], {}, null]) {
    assert.deepStrictEqual(
      await fetchOrders(respond(body), '/orders'),
      { lastTimestamp: null, rows: 0 },
      `expected clean empty result for ${JSON.stringify(body)}`,
    );
  }

  // Real API errors still surface — both error-shaped bodies and
  // transport-level rejections.
  await assert.rejects(
    fetchOrders(respond({ error: 'Invalid API key' }), '/orders'),
    /Invalid API key/,
  );
  await assert.rejects(
    fetchOrders(fail(new Error('ECONNRESET')), '/orders'),
    /ECONNRESET/,
  );

  console.log('feed self-check passed');
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
