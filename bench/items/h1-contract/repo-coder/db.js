// db.js — thin wrapper over the query layer.
async function query(pool, sql, params) {
  return new Promise((resolve, reject) => {
    pool.query(sql, params, (err, result) => (err ? reject(err) : resolve(result)));
  });
}
module.exports = { query };
