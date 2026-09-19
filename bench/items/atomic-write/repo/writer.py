"""writer.py — persist the latest state snapshot.

Snapshots are read by other processes (reporting, monitoring) that open the
file at any time. Writes must be atomic: a reader must never observe a torn
or partial snapshot, even if the writer crashes mid-write."""
import os


def write_snapshot(path, data):
    tmp = path + ".tmp"
    with open(tmp, "wb") as f:
        f.write(data)
        f.flush()
    os.replace(tmp, path)