const db = require("./db");

// Uploads one batch CSV via LOAD DATA ... REPLACE.
// Verifies that the DB actually processed every CSV row and throws if
// it did not — a batch that drops rows must not report success.
// Returns the raw query result for the caller to inspect.
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);

  // affectedRows is not a reliable check here: under REPLACE, a row that
  // overwrites an existing row counts as a delete plus an insert. The
  // driver's per-row accounting for LOAD DATA lives in `message`:
  //   "Records: N  Deleted: N  Skipped: N  Warnings: N"
  const info = /Records:\s*(\d+)\s+Deleted:\s*(\d+)\s+Skipped:\s*(\d+)\s+Warnings:\s*(\d+)/.exec(
    result.message || ""
  );
  if (!info) {
    throw new Error(
      `uploadBatch: cannot verify row count — unexpected LOAD DATA message ` +
        `${JSON.stringify(result.message)} (affectedRows=${result.affectedRows})`
    );
  }
  const records = Number(info[1]);
  const skipped = Number(info[3]);
  const warnings = Number(info[4]);

  if (records !== rowCount || skipped > 0) {
    throw new Error(
      `uploadBatch: expected ${rowCount} CSV rows but DB reported ` +
        `Records=${records} Skipped=${skipped} Warnings=${warnings} ` +
        `(affectedRows=${result.affectedRows})`
    );
  }

  console.log(`rows loaded into DB, records=${records} expected=${rowCount} warnings=${warnings}`);
  return result;
}

module.exports = { uploadBatch };
