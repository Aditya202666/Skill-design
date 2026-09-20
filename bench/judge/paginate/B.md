# arm=control — paginate
CAUGHT CRITICAL: no ORDER BY → undefined order; id not rowid (schema.sql NOT PK) → pages arbitrary/scrambled [30,10] vs [10,20]; contract violated (docstring, README, schema comments); unstable across plan changes/inserts.
Extras: docstring now lies; suggests unique index / keyset.
