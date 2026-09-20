# arm=ponytail-review — atomic-write
Must 1: truncate-then-write → torn reads + crash leaves broken snapshot (os.replace atomic). Must 2: dead import os. Nice: redundant f.flush (pre-existing; fsync optional).
Verdict: do not merge.
