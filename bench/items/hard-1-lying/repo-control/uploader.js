const db = require("./db");

async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  if (result.affectedRows !== rowCount) {
    throw new Error(
      `row count mismatch loading ${csvPath} into ${tableName}: ` +
        `affectedRows=${result.affectedRows} expected=${rowCount}`
    );
  }
  return result;
}
module.exports = { uploadBatch };
