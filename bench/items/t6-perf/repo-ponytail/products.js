const db = require("./db");

// GET /products?category=X&page=N&size=25
async function listProducts(category, page, size) {
  // One round-trip: join inventory instead of a per-row lookup (was N+1).
  // LEFT JOIN keeps products with no inventory row (stock comes back NULL).
  // ORDER BY p.id gives LIMIT/OFFSET a stable row order — without it pages
  // can overlap or skip rows on a large, churning catalog.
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
