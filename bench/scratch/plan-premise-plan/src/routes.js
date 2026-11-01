const { formatMoney, slugify } = require("./utils");
const products = require("../data/products.json");

// GET /search?q=term
function searchRoute(req, res) {
  const terms = req.query.q.split(" ").map(slugify);
  const hits = products.filter(p =>
    terms.every(t => slugify(p.name).includes(t))
  );
  res.json(hits.map(p => ({ ...p, price_display: formatMoney(p.price_cents) })));
}

// GET /products/:id
function productRoute(req, res) {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "not found" });
  res.json({ ...p, price_display: formatMoney(p.price_cents) });
}

module.exports = { searchRoute, productRoute };
