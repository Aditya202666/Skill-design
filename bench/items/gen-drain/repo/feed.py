"""feed.py — yield events from the upstream cursor, lazily (millions of rows
— must not be materialized)."""
import sqlite3


def events(db_path):
    conn = sqlite3.connect(db_path)
    for row in conn.execute("SELECT kind, amount FROM events ORDER BY rowid"):
        yield {"kind": row[0], "amount": row[1]}
    conn.close()
