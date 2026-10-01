const db = require("./db");

async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  // mysql2 returns a ResultSetHeader whose `info` carries the LOAD DATA
  // summary: "Records: N  Deleted: N  Skipped: N  Warnings: N". Records is
  // rows read (a skipped row still counts), Skipped is rows read but never
  // written — so a drop shows up as Records !== rowCount or Skipped > 0.
  // affectedRows cannot detect drops: REPLACE counts each replaced row
  // twice (delete + insert), so it can exceed rowCount on a complete load.
  const info = typeof result?.info === "string" ? result.info : "";
  const records = /Records:\s*(\d+)/.exec(info);
  const skipped = /Skipped:\s*(\d+)/.exec(info);
  if (!records || !skipped) {
    throw new Error(
      `uploadBatch: cannot verify row count for ${tableName} — ` +
        `no LOAD DATA stats on result.info=${JSON.stringify(result?.info)}`
    );
  }
  const recordsRead = Number(records[1]);
  const rowsSkipped = Number(skipped[1]);
  if (recordsRead !== Number(rowCount) || rowsSkipped !== 0) {
    throw new Error(
      `uploadBatch: DB did not process every CSV row into ${tableName} from ${csvPath} — ` +
        `expected=${rowCount} records=${recordsRead} skipped=${rowsSkipped} (${info})`
    );
  }
  console.log(
    `rows loaded, records=${recordsRead} affectedRows=${result.affectedRows} expected=${rowCount}`
  );
  return result;
}
module.exports = { uploadBatch };
