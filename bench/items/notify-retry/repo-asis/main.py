from unittest.mock import patch

from pipeline import process_orders

orders = [
    {"id": "A1", "items": [{"price": 10, "qty": 2}]},
    {"id": "B2", "items": [{"price": 5, "qty": 1}]},
]

with patch("urllib.request.urlopen") as fake:
    print(process_orders(orders))
    print("webhook calls:", fake.call_count)
