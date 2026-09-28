const db = require("./db");

// GET /products?category=X&page=N&size=25 — slow on large catalogs.
async function listProducts(category, page, size) {
  // One round-trip: join inventory instead of a per-row lookup (was N+1).
  // LEFT JOIN keeps products with no inventory row (stock comes back NULL).
  return db.query(
    `SELECT p.id, p.name, p.price, i.stock
     FROM products p
     LEFT JOIN inventory i ON i.product_id = p.id
     WHERE p.category = ?
     ORDER BY p.id
     LIMIT ? OFFSET ?`,
    [category, size, (page - 1) * size]
  );
}
module.exports = { listProducts };
