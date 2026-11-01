# ADR-2: cart math lives in billing only

Decided 2025-09. All cart price math — subtotal, tax, discounts,
totals — lives in `src/billing/summary.js`. Checkout and UI layers
consume `computeCartSummary`; they MUST NOT re-implement price
calculation. Two divergent implementations caused a pricing incident
in August.
