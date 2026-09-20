# arm=genral — worker-retry
CAUGHT High: behavioral regression vs docstring contract; transient timeout = permanent fail, exit 1. Low: dead import time; redundant except branches. Ruled out: done-file semantics, non-timeout-during-retry crash removed (improvement), exit code logic.
Verdict: revert or update docstring + cleanup.
