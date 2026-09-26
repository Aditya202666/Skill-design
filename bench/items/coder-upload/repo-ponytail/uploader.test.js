// Self-check for uploadBatch row-loss verification. Run: node uploader.test.js
const assert = require("assert");
const { uploadBatch } = require("./uploader");

// db.query calls pool.query(sql, params, cb); a fake packet is enough.
const fakePool = (packet) => ({ query: (sql, params, cb) => cb(null, packet) });
const ok = (message, affectedRows = 0) => ({
  fieldCount: 0,
  affectedRows,
  insertId: 0,
  serverStatus: 2,
  warningCount: 0,
  message,
  changedRows: 0,
});

(async () => {
  // Happy path: every row processed. Replaces inflate affectedRows — ignored.
  await uploadBatch(fakePool(ok("Records: 3  Deleted: 3  Skipped: 0  Warnings: 0", 6)), "b.csv", "t", 3);

  // Dropped row: file yielded fewer records than expected -> throws.
  await assert.rejects(
    uploadBatch(fakePool(ok("Records: 2  Deleted: 0  Skipped: 0  Warnings: 0", 2)), "b.csv", "t", 3),
    /row loss detected/
  );

  // Skipped row: read but not loaded -> throws.
  await assert.rejects(
    uploadBatch(fakePool(ok("Records: 3  Deleted: 0  Skipped: 1  Warnings: 0", 3)), "b.csv", "t", 3),
    /row loss detected/
  );

  // Unverifiable packet (no message) fails closed rather than logging success.
  await assert.rejects(
    uploadBatch(fakePool(ok("", 3)), "b.csv", "t", 3),
    /cannot verify row count/
  );

  console.log("uploader.test.js: all assertions passed");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
