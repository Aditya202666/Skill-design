// The orders table sink — every writer builds a row and upserts.
// Upsert merges fields: a key absent in the new row keeps its stored value;
// a key written as "" overwrites whatever was stored.
const rows = new Map();

exports.upsertOrder = (row) => {
  const prev = rows.get(row.order_id) || {};
  rows.set(row.order_id, { ...prev, ...row });
  return rows.get(row.order_id);
};

exports.getOrder = (id) => rows.get(id);
exports._reset = () => rows.clear();
