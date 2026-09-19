#!/usr/bin/env python3
"""ingest-svc — watch an inbox dir, load JSON order files into sqlite,
expose /health on :8080 for the load balancer.

Each file is {"orders": [{...}, ...]}. Processed files are removed.
Files that fail to parse are left for the next tick to retry.
"""
import json
import logging
import os
import sqlite3
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

INBOX = os.environ.get("INBOX", "/var/inbox")
DB = os.environ.get("INGEST_DB", "orders.db")
TICK = 5

log = logging.getLogger("ingest")
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

status = {"state": "starting", "files_done": 0, "last_error": None}
done = set()


class HealthHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            body = json.dumps(status).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(body)
        else:
            self.send_response(404)
            self.end_headers()

    def log_message(self, *a):
        pass


def init_db(conn):
    conn.execute(
        "CREATE TABLE IF NOT EXISTS orders"
        " (id TEXT PRIMARY KEY, customer TEXT, amount REAL,"
        "  created_at TEXT DEFAULT CURRENT_TIMESTAMP)"
    )
    conn.commit()


def upsert(conn, order):
    conn.execute(
        "INSERT OR REPLACE INTO orders (id, customer, amount) VALUES (?, ?, ?)",
        (order["id"], order.get("customer"), order.get("amount", 0)),
    )


def process_file(conn, path):
    with open(path) as f:
        doc = json.load(f)
    for order in doc.get("orders", []):
        upsert(conn, order)
    conn.commit()
    os.remove(path)
    status["files_done"] += 1


def tick(conn):
    for name in os.listdir(INBOX):
        if not name.endswith(".json"):
            continue
        path = os.path.join(INBOX, name)
        if name in done:
            continue
        try:
            process_file(conn, path)
            done.add(name)
        except json.JSONDecodeError as e:
            log.warning("bad json in %s: %s — will retry", name, e)
        except OSError as e:
            log.error("io error on %s: %s", name, e)


def main():
    conn = sqlite3.connect(DB)
    init_db(conn)
    status["state"] = "ok"
    threading.Thread(
        target=lambda: HTTPServer(("0.0.0.0", 8080), HealthHandler).serve_forever(),
        daemon=True,
    ).start()
    while True:
        tick(conn)
        time.sleep(TICK)


if __name__ == "__main__":
    main()
