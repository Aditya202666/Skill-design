"""prices.py — compute order totals with a per-tier discount table."""
DISCOUNT_TABLE = {
    "standard": 0.0,
    "silver": 0.05,
    "gold": 0.10,
}
TAX_RATE = 0.2


def line_total(unit_price, qty, tier):
    """Total for one order line: qty x price, tier discount applied."""
    discount = DISCOUNT_TABLE.get(tier, 0.0)
    gross = unit_price * qty
    net = gross - (gross * discount)
    return net


def order_total(lines):
    """Sum all line totals, then apply the flat tax rate."""
    subtotal = 0.0
    for unit_price, qty, tier in lines:
        subtotal += line_total(unit_price, qty, tier)
    total = subtotal + (subtotal * TAX_RATE)
    return total
