"""users.py — list accounts for the weekly digest."""


def active_users(conn):
    """All accounts that may receive mail: everyone not banned."""
    rows = conn.execute(
        "SELECT id, name FROM users WHERE status IS NULL OR status != 'banned'"
    ).fetchall()
    return rows
