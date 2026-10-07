// Upstream feed — paged order records.
async function fetchOrders() {
  return [
    { id: 1, email: "a@x.com", total: 120.5, updatedAt: "2024-06-01T10:00:00Z" },
    { id: 2, email: "b@x.com", total: 0,     updatedAt: "2024-06-01T11:00:00Z" },
    { id: 3, email: "c@x.com", total: 44,    updatedAt: "2024-06-02T09:00:00Z" },
    { id: 1, email: "a@x.com", total: 120.5, updatedAt: "2024-06-01T10:00:00Z" },
  ];
}
module.exports = { fetchOrders };
