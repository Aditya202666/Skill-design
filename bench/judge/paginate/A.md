# arm=review — paginate
BLOCKER·evidence: ORDER BY removal breaks documented contract (docstring :3-5); id plain column not rowid + no index (schema.sql) → scan order != id order → wrong page contents; unstable under writes/plan changes → dup/skip. MEDIUM·strong (pre-existing): OFFSET pagination drifts under inserts even WITH ORDER BY; id not UNIQUE → keyset suggested.
Full artifacts: parity table, matrix (incl. DISPROVED rows: page=0, empty table), hunts, sql-data stack row.
