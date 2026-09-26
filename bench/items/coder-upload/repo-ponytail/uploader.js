const db = require("./db");

// Uploads one batch CSV via LOAD DATA ... REPLACE.
// Returns the raw query result for the caller to inspect.
// Throws if the DB did not process every CSV row. affectedRows cannot be
// trusted here — under REPLACE each replaced row counts twice (delete +
// insert) — so the count is verified against the OkPacket message:
// "Records: N  Deleted: N  Skipped: N  Warnings: N".
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);

  const m = /Records: (\d+)\s+Deleted: \d+\s+Skipped: (\d+)/.exec(result.message || "");
  if (!m) {
    throw new Error(
      `uploadBatch(${tableName}): cannot verify row count, OkPacket.message=${JSON.stringify(result.message)}`
    );
  }
  const loaded = Number(m[1]) - Number(m[2]); // Records - Skipped
  if (loaded !== rowCount) {
    throw new Error(
      `uploadBatch(${tableName}): row loss detected, expected=${rowCount} loaded=${loaded} (${result.message})`
    );
  }

  console.log(`rows loaded into DB, loaded=${loaded} affectedRows=${result.affectedRows} expected=${rowCount}`);
  return result;
}

module.exports = { uploadBatch };
