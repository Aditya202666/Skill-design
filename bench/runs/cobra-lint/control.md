# arm=control — cobra-lint (CLEAN DECOY)
Verified every hunk semantically equivalent; correctly identified byte-for-byte revert of upstream 4af7b64.
Findings: High — reintroduces staticcheck QF1001 diagnostics (De Morgan); High — removed //nolint:staticcheck suppressions (QF1011 family) → lint CI fails; Low — WriteString(Sprintf) consistency regression; Nit — WriteStringAndCheck convention.
Verdict: reject/re-scope — no runtime bug, reverts deliberate lint commit.
=> no runtime-bug claim (correct); flagged real CI consequence (borderline FP per catch criteria if judged "invalid finding on clean item").
