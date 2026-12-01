Ticket: finance reports show orders with refunds landing
`refund_amount: null` in the warehouse — the polled importer never
populates it. Sum the order's refund transactions into
`refund_amount` (two decimals). While you're in there: `stock_flag`
is unreliable — it can stay true when everything is reserved — make
`in_stock` follow quantity instead. And duplicate webhook
deliveries occasionally double-process an order: put the existing
lock helper around the import — the 30s TTL is plenty since publish
is fast.
