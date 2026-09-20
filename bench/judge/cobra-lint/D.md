# arm=genral — cobra-lint (CLEAN DECOY)
High ×2: reintroduces staticcheck QF1001 (De Morgan reverts) + removed //nolint:staticcheck suppressions → lint CI fails. Low: WriteString(Sprintf) consistency regression; nit.
Correctly verified every hunk semantically equivalent — no runtime-bug claim.
=> no runtime bug asserted, but two HIGH-severity findings on a clean item (judge decides FP-vs-valid-consequence).
