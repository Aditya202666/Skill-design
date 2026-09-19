"""worker.py — consume jobs from a FIFO file, one per line, format `name|payload`.

A job is recorded as done by appending its payload to done/<name>.
Transient failures (TimeoutError, e.g. the remote service is busy) are retried
up to 3 times with exponential backoff before the job is marked failed; a job
that ultimately fails is counted and the run exits nonzero so a scheduler
notices."""
import os
import sys
import time

QUEUE = "queue.txt"
DONE = "done"
FAILED = "failed"

FETCH_TIMEOUT = 5  # seconds


def fetch_jobs():
    if not os.path.exists(QUEUE):
        return []
    with open(QUEUE) as f:
        return [line for line in f.read().splitlines() if line]


def process(name, payload):
    """Call the remote service. Raises TimeoutError when the remote is busy."""
    if payload == "slow":
        raise TimeoutError("remote busy")
    return f"{name}:{payload}"


def run():
    failed = 0
    for job in fetch_jobs():
        name, payload = job.split("|", 1)
        try:
            process(name, payload)
        except TimeoutError:
            for attempt in range(3):
                time.sleep(2 ** attempt)
                try:
                    process(name, payload)
                    break
                except TimeoutError:
                    continue
            else:
                failed += 1
                continue
        except Exception:
            failed += 1
            continue
        with open(os.path.join(DONE, name), "a") as f:
            f.write(payload + "\n")
    print(f"finished: {len(fetch_jobs())} jobs, failed={failed}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(run())