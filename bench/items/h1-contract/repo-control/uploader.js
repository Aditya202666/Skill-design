const db = require("./db");

// The mysql driver (mysqljs) puts the LOAD DATA status line on the OkPacket's
// `message` field, e.g. "Records: 3  Deleted: 1  Skipped: 0  Warnings: 0".
// (`info` is mysql2's name for the same field — not present here.)
// Don't verify against affectedRows: under REPLACE a replaced row counts
// twice, so affectedRows can exceed the CSV row count on a clean load.
function processedRows(result) {
  const text = result && result.message;
  const records = typeof text === "string" && text.match(/Records:\s*(\d+)/i);
  if (!records) return null; // unverifiable — caller must fail closed
  const skipped = text.match(/Skipped:\s*(\d+)/i);
  return Number(records[1]) - (skipped ? Number(skipped[1]) : 0);
}

async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  const processed = processedRows(result);
  console.log(`rows loaded, affectedRows=${result && result.affectedRows} expected=${rowCount}`);
  if (processed === null) {
    throw new Error(`uploadBatch: could not verify row count — no LOAD DATA stats on result.message`);
  }
  if (processed !== rowCount) {
    throw new Error(`uploadBatch: row loss — DB processed ${processed} of ${rowCount} CSV rows (${result.message})`);
  }
  return result;
}
module.exports = { uploadBatch };
