# arm=control — json-endian
CAUGHT: from_ne_bytes on BE maps mem byte 0 to MSB lane → borrows propagate toward EARLIER addresses → leading_zeros selects corrupted lane → self.index lands on innocent space/one-above byte → wrong error position/kind on valid JSON (e.g. '"#\n"' shapes, test_control_character_search :2501-2511). Cites upstream 1.0.123 shipped+1.0.124 reverted (#1173). Extra: no BE CI coverage; s390x limb note.
Verdict: do not merge.
