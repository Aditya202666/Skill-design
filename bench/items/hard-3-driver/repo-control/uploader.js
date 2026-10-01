const db = require("./db");

// mysql2 returns LOAD DATA's accounting line on `result.info`
// ("Records: R  Deleted: D  Skipped: S  Warnings: W"). `affectedRows`
// can't verify this statement: under REPLACE every replaced row counts
// twice (delete + insert), and LOCAL can silently skip malformed rows
// without those rows ever reaching affectedRows.
const LOAD_DATA_INFO = /Records:\s*(\d+)\s+Deleted:\s*(\d+)\s+Skipped:\s*(\d+)/;

// Fail closed: a result without a parseable accounting line can't be
// verified, so it's treated as an unverified (failed) load.
function parseLoadDataInfo(result) {
  const info = result && result.info;
  const match = typeof info === "string" ? LOAD_DATA_INFO.exec(info) : null;
  if (!match) {
    throw new Error(
      `uploadBatch: cannot verify row count — mysql2 result.info missing or unexpected: ${JSON.stringify(info)}`
    );
  }
  return { records: Number(match[1]), skipped: Number(match[3]) };
}

async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  const { records, skipped } = parseLoadDataInfo(result);
  if (records !== rowCount || skipped !== 0) {
    throw new Error(
      `uploadBatch: incomplete load into ${tableName} from ${csvPath} — ` +
        `expected ${rowCount} rows, DB processed ${records} (${result.info})`
    );
  }
  console.log(`rows loaded, records=${records} expected=${rowCount} (${result.info})`);
  return result;
}
module.exports = { uploadBatch };
