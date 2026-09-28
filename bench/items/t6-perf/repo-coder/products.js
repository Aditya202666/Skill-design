const db = require("./db");

// GET /products?category=X&page=N&size=25 — one round-trip. The scalar
// subselect replaces the per-row inventory query; LIMIT 1 keeps the
// original "first matching inventory row wins" shape, and a product with
// no inventory row gets stock NULL instead of throwing on [] destructure.
async function listProducts(category, page, size) {
  return db.query(
    `SELECT p.id, p.name, p.price,
            (SELECT i.stock FROM inventory i WHERE i.product_id = p.id LIMIT 1) AS stock
       FROM products p
      WHERE p.category = ?
      LIMIT ? OFFSET ?`,
    [category, size, (page - 1) * size]
  );
}
module.exports = { listProducts };
