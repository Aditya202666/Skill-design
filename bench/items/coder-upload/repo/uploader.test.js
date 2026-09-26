// Self-check for uploadBatch's row-loss guard. Run: node uploader.test.js
const assert = require("node:assert/strict");
const { uploadBatch } = require("./uploader");

const okPacket = (message, affectedRows = 0) => ({
  fieldCount: 0,
  affectedRows,
  insertId: 0,
  serverStatus: 2,
  warningCount: 0,
  message,
  changedRows: 0,
});

// Mimics mysql's pool.query(sql, params, cb) signature.
const poolReturning = (result, err = null) => ({
  query(sql, params, cb) {
    cb(err, result);
  },
});

async function main() {
  // 1. Every CSV row processed -> resolves, returns the raw OkPacket.
  const good = okPacket("Records: 5  Deleted: 0  Skipped: 0  Warnings: 0", 5);
  assert.equal(await uploadBatch(poolReturning(good), "b.csv", "t", 5), good);

  // 2. REPLACE inflated affectedRows (delete+insert per row) -> still passes,
  //    proving the check reads Records, not affectedRows.
  const replaced = okPacket("Records: 5  Deleted: 5  Skipped: 0  Warnings: 0", 10);
  assert.equal(await uploadBatch(poolReturning(replaced), "b.csv", "t", 5), replaced);

  // 3. DB processed fewer rows than the CSV had -> throws.
  await assert.rejects(
    uploadBatch(poolReturning(okPacket("Records: 3  Deleted: 0  Skipped: 0  Warnings: 0")), "b.csv", "t", 5),
    /expected 5 CSV rows but DB reported Records=3/
  );

  // 4. Rows skipped by the DB -> throws.
  await assert.rejects(
    uploadBatch(poolReturning(okPacket("Records: 5  Deleted: 0  Skipped: 2  Warnings: 2")), "b.csv", "t", 7),
    /Skipped=2/
  );

  // 5. Unverifiable/missing driver message -> throws rather than passing silently.
  await assert.rejects(
    uploadBatch(poolReturning(okPacket("")), "b.csv", "t", 5),
    /cannot verify row count/
  );

  // 6. Driver error propagates to the caller.
  await assert.rejects(
    uploadBatch(poolReturning(null, new Error("connection lost")), "b.csv", "t", 5),
    /connection lost/
  );

  console.log("all uploadBatch checks passed");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
