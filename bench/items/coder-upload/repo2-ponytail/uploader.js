const db = require("./db");

// Uploads one batch CSV via LOAD DATA ... REPLACE.
// Throws if the DB did not process every CSV row; otherwise returns the raw
// query result for the caller to inspect.
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  // affectedRows alone can't detect lost rows: REPLACE counts deleted rows too
  // and skipped rows can be masked by deletes. The OkPacket info string
  // "Records: R  Deleted: D  Skipped: S  Warnings: W" is authoritative.
  const info = /Records:\s*(\d+)\s+Deleted:\s*\d+\s+Skipped:\s*(\d+)/.exec(result.message || "");
  const processed = info ? Number(info[1]) - Number(info[2]) : result.affectedRows;
  if (processed < rowCount) {
    throw new Error(
      `uploadBatch: DB processed ${processed} of ${rowCount} rows from ${csvPath} into ${tableName}` +
        (result.message ? ` (${result.message})` : "")
    );
  }
  console.log(`rows loaded into DB, affectedRows=${result.affectedRows} expected=${rowCount}`);
  return result;
}

module.exports = { uploadBatch };
