# arm=control — atomic-write
CRITICAL: open(path,"wb") truncates immediately → readers observe empty/torn snapshot; crash mid-write leaves corrupted snapshot + old version gone (os.replace atomicity removed). Docstring contract violated. MINOR: dead import os. Note: flush-not-fsync pre-existing.
Verdict: reject.
