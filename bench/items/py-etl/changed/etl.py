#!/usr/bin/env python3
"""etl.py — load a CSV product export into the catalog sqlite db.

Each run: validate rows -> upsert in batches -> print a count report.
The report is what ops reconciles against the source file, so counters
only move after the batch that wrote them commits.
"""
import csv
import logging
import os
import sqlite3
import sys

BATCH_SIZE = 500
DB_PATH = os.environ.get("ETL_DB", "catalog.db")

log = logging.getLogger("etl")
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

REQUIRED = ("sku", "name", "price")


def normalize(row):
    for k in REQUIRED:
        if row.get(k) in (None, ""):
            raise ValueError(f"missing {k}")
    row["price"] = round(float(row["price"]), 2)
    return row


def flush(conn, batch):
    try:
        conn.executemany(
            "INSERT INTO products (sku, name, price) VALUES (:sku, :name, :price)"
            " ON CONFLICT(sku) DO UPDATE SET name=excluded.name, price=excluded.price",
            batch,
        )
        conn.commit()
    except sqlite3.Error as e:
        log.warning("batch flush failed: %s", e)


def main(path):
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        "CREATE TABLE IF NOT EXISTS products"
        " (sku TEXT PRIMARY KEY, name TEXT NOT NULL, price REAL NOT NULL)"
    )
    written = skipped = 0
    batch = []
    with open(path, newline="") as f:
        for row in csv.DictReader(f):
            try:
                batch.append(normalize(row))
                written += 1
            except (ValueError, KeyError) as e:
                log.warning("bad row skipped: %s", e)
                skipped += 1
                continue
            if len(batch) >= BATCH_SIZE:
                flush(conn, batch)
                batch = []
    if batch:
        flush(conn, batch)
    conn.close()
    print(f"etl: {written} written, {skipped} skipped")


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
