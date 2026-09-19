"""purge.py — nightly retention purge. Runs on a cron schedule."""
import sqlite3

from config import RETENTION_DAYS


def purge(db):
    conn = sqlite3.connect(db)
    conn.execute(
        "DELETE FROM events WHERE created_at < datetime('now', ?)",
        (f"-{RETENTION_DAYS} days",),
    )
    conn.commit()
    conn.close()


if __name__ == "__main__":
    purge("events.db")