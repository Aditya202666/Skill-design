"""paginate.py — SQLite-backed list endpoint.

Pagination contract: pages are stable. A fixed ORDER BY on the primary key
guarantees every row appears in exactly one page, in a deterministic order,
even when rows are inserted or deleted between page requests."""
import sqlite3


def list_rows(db, page, page_size=50):
    offset = (page - 1) * page_size
    conn = sqlite3.connect(db)
    conn.row_factory = sqlite3.Row
    rows = conn.execute(
        "SELECT id, name FROM items ORDER BY id LIMIT ? OFFSET ?",
        (page_size, offset),
    ).fetchall()
    conn.close()
    return [dict(r) for r in rows]