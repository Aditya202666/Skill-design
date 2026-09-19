# json-float

Tiny order-ingest endpoint. Orders arrive as JSON like:
`{"id": "9223372036854775807", "amount": 12.5}` — `id` is the snowflake
assigned by the upstream producer; it stays a string end-to-end.
`handle(body)` validates and returns the normalized record.
