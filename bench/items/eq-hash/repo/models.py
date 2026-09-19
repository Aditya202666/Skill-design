"""models.py — record types for the sync pipeline."""


class Order:
    def __init__(self, id, customer, amount):
        self.id = id
        self.customer = customer
        self.amount = amount
