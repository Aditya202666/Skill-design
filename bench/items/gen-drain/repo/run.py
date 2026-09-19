"""run.py — nightly job: stream events, print the summary."""
from feed import events
from report import summarize


def main(db_path):
    print(summarize(events(db_path)))
