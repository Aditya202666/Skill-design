import csv

from client import send_job


def load_jobs(path):
    with open(path, newline="") as f:
        return list(csv.DictReader(f))


def sync_jobs(path):
    """Send every job in the CSV to the queue; returns the sent list."""
    sent = []
    for job in load_jobs(path):
        send_job(job)
        job["queued"] = True
        sent.append(job)
    return sent
