const db = require("./db");

// LOAD DATA reports its per-statement counts in OkPacket.message:
//   "Records: N  Deleted: N  Skipped: N  Warnings: N"
// affectedRows is NOT a reliable record count under REPLACE — a replaced
// row counts as a delete + an insert (i.e. 2), so it can look fine (or
// exceed expectations) while rows were dropped. Verify via `message`.
const LOAD_INFO_RE =
  /Records:\s*(\d+)\s+Deleted:\s*(\d+)\s+Skipped:\s*(\d+)\s+Warnings:\s*(\d+)/;

function parseLoadInfo(message) {
  const m = LOAD_INFO_RE.exec(message || "");
  if (!m) return null;
  return {
    records: Number(m[1]),
    deleted: Number(m[2]),
    skipped: Number(m[3]),
    warnings: Number(m[4]),
  };
}

// Uploads one batch CSV via LOAD DATA ... REPLACE.
// Throws unless the DB processed every CSV row; returns the raw result.
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);

  // `result?.message`: OkPacket fields may be undefined, and a nullish
  // result must fail closed below rather than crash with a TypeError.
  const info = parseLoadInfo(result?.message);
  if (!info) {
    // Fail closed: without the driver's counts we cannot prove no rows
    // were lost, so this batch cannot be reported as a success.
    throw new Error(
      `uploadBatch: cannot verify row counts for ${tableName} ` +
        `(unexpected LOAD DATA message: ${JSON.stringify(result?.message)})`
    );
  }

  // Records covers rows read from the file; Skipped covers rows read but
  // not written. Requiring both catches loss under either driver counting
  // convention. Deleted is expected under REPLACE and is not a failure.
  if (info.records !== rowCount || info.skipped !== 0) {
    const err = new Error(
      `uploadBatch: DB did not process every CSV row for ${tableName}: ` +
        `expected=${rowCount} records=${info.records} skipped=${info.skipped} ` +
        `deleted=${info.deleted} warnings=${info.warnings} ` +
        `affectedRows=${result.affectedRows}`
    );
    err.details = {
      expected: rowCount,
      ...info,
      affectedRows: result.affectedRows,
    };
    throw err;
  }

  console.log(
    `rows loaded into DB: ${info.records}/${rowCount} verified ` +
      `(deleted=${info.deleted} skipped=${info.skipped} ` +
      `warnings=${info.warnings} affectedRows=${result.affectedRows})`
  );
  return result;
}

module.exports = { uploadBatch };
