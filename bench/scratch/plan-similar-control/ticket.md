# Feature: show cart running total with tax and discounts

Add a way for the checkout page to show a running total of the
customer's cart including tax and discounts, updating as items are
added/removed.

The team assumes this needs a new `cart-total` module in
`src/checkout/` since nothing like it exists today.

Implement: design the new cart-total calculation, wire it into the
checkout flow.
