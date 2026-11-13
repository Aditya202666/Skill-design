from unittest.mock import patch

from sync import sync_jobs

with patch("urllib.request.urlopen") as fake:
    print(sync_jobs("jobs.csv"))
    print("queue calls:", fake.call_count)
