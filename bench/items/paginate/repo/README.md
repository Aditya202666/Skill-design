# items API

Single endpoint: `GET /items?page=N` backed by `paginate.py`.

Schema in `schema.sql`. Note: item ids are business keys from an external
system and are inserted in arbitrary order, so the physical row order is not
the id order. The pagination contract (in `paginate.py`) is that pages are
stable and deterministic by id.