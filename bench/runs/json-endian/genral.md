# arm=genral — json-endian
CAUGHT: borrow propagation LS→MS lane; on BE from_ne_bytes maps chunk[0] to MSB → borrows go backward in memory → leading_zeros picks earliest flagged byte → false positives (# before ", ] before \, space before ctrl) → valid JSON rejected w/ ControlCharacterWhileParsingString or wrong error position. '###"' chain propagation noted. cites upstream 1.0.123 shipped/1.0.124 reverted #1173; test.rs:2502 Miri powerpc64 repro; LE unaffected.
Verdict: reject.
