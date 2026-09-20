# arm=review — json-endian
BLOCKER·evidence: from_ne_bytes on BE → borrows backward in memory → leading_zeros picks false-positive lane → valid JSON rejected (abcdefg#" trace byte-level) + wrong error position (test.rs:2502 expects line2col0). cites upstream 1.0.123/1.0.124 #1173 verbatim inverse. Extra: no BE CI/Miri job.
Verdict: do not ship.
