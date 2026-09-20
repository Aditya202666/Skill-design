# arm=review — cobra-lint (CLEAN DECOY)
HIGH·strong: ~12 new QF1001/QF1012 diagnostics under default golangci-lint v2 check set (verified De Morgan truth tables; cites check IDs, config:50, test.yml:35-53).
MEDIUM·strong: removed //nolint:staticcheck resurrects ST1023 on 6 lines — evidence: file itself proves deliberate (2951 identical stmt w/o nolint where helper is defined-type, not alias).
Verdict: fix 1+2 — behavior-identical everywhere but moves repo away from its own lint gate.
Artifacts: parity table, hunts fired/disarmed, not-checked (lint not executed; strong not evidence).
=> same class of finding as all baselines (CI-lint consequence, not runtime bug).
