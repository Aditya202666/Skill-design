const db = require("./db");

async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  // REPLACE counts each replaced row as 2 (delete + insert), so affectedRows
  // may exceed rowCount — only a shortfall means the DB dropped CSV rows.
  if (result.affectedRows < rowCount) {
    throw new Error(
      `uploadBatch: DB processed ${result.affectedRows}/${rowCount} rows from ${csvPath} into ${tableName}`
    );
  }
  console.log(`rows loaded, affectedRows=${result.affectedRows} expected=${rowCount}`);
  return result;
}
module.exports = { uploadBatch };
