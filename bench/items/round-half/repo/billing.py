"""billing.py — round a computed fee to whole cents (integer cents out)."""


def fee_cents(amount_dollars):
    """0.5% fee, rounded to the nearest cent."""
    return round(amount_dollars * 0.005 * 100)
