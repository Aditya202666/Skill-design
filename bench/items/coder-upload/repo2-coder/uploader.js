const db = require("./db");

// Uploads one batch CSV via LOAD DATA ... REPLACE.
// Throws if the DB did not process every CSV row — a batch that drops
// rows must not report success.
// Returns the raw query result for the caller to inspect.
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);

  // affectedRows cannot verify this: under REPLACE, a row that overwrites
  // an existing row counts as a delete plus an insert, so affectedRows can
  // exceed rowCount on a fully successful load. LOAD DATA's per-file row
  // accounting arrives in OkPacket.message:
  //   "Records: N  Deleted: N  Skipped: N  Warnings: N"
  const info = /Records:\s*(\d+)\s+Deleted:\s*(\d+)\s+Skipped:\s*(\d+)\s+Warnings:\s*(\d+)/.exec(
    result?.message || ""
  );
  if (!info) {
    // Without parseable accounting we cannot prove every row was
    // processed — fail closed rather than report success.
    throw new Error(
      `uploadBatch(${tableName}): cannot verify row count — ` +
        `unexpected OkPacket.message=${JSON.stringify(result?.message)}`
    );
  }
  const records = Number(info[1]);
  const deleted = Number(info[2]);
  const skipped = Number(info[3]);
  const warnings = Number(info[4]);

  // Records must equal the CSV row count and no row may have been skipped;
  // either shortfall means rows from the file were never loaded.
  if (records !== rowCount || skipped > 0) {
    throw new Error(
      `uploadBatch(${tableName}): expected ${rowCount} CSV rows but DB reported ` +
        `Records=${records} Deleted=${deleted} Skipped=${skipped} Warnings=${warnings} ` +
        `(affectedRows=${result.affectedRows})`
    );
  }

  console.log(`rows loaded into DB, records=${records} expected=${rowCount} affectedRows=${result.affectedRows} warnings=${warnings}`);
  return result;
}

module.exports = { uploadBatch };
