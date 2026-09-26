const db = require("./db");

// Uploads one batch CSV via LOAD DATA ... REPLACE.
// Throws unless the DB confirms it processed every CSV row — a batch that
// drops rows must not report success.
// Returns the raw query result for the caller to inspect.
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);

  // affectedRows cannot verify this: under REPLACE a row that overwrites an
  // existing row counts twice (delete + insert), so affectedRows can meet or
  // exceed rowCount even when rows were lost. LOAD DATA reports its per-file
  // row accounting in OkPacket.message:
  //   "Records: N  Deleted: N  Skipped: N  Warnings: N"
  const m = /Records:\s*(\d+)\s+Deleted:\s*(\d+)\s+Skipped:\s*(\d+)\s+Warnings:\s*(\d+)/.exec(
    result?.message || ""
  );
  if (!m) {
    // Fail closed: without the driver's row accounting we cannot prove that
    // no rows were lost, so this batch must not be reported as a success.
    throw new Error(
      `uploadBatch(${tableName}): cannot verify row count — ` +
        `unexpected OkPacket.message=${JSON.stringify(result?.message)}`
    );
  }
  const records = Number(m[1]);
  const deleted = Number(m[2]);
  const skipped = Number(m[3]);
  const warnings = Number(m[4]);

  // Records is the number of file rows the engine read; Skipped is rows it
  // read but did not write. Any shortfall means CSV rows were dropped.
  if (records !== rowCount || skipped !== 0) {
    throw new Error(
      `uploadBatch(${tableName}): expected ${rowCount} CSV rows but DB reported ` +
        `Records=${records} Deleted=${deleted} Skipped=${skipped} Warnings=${warnings} ` +
        `(affectedRows=${result.affectedRows})`
    );
  }

  console.log(
    `rows loaded into DB, records=${records} expected=${rowCount} ` +
      `deleted=${deleted} warnings=${warnings} affectedRows=${result.affectedRows}`
  );
  return result;
}

module.exports = { uploadBatch };
