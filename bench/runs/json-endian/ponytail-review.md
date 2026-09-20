# arm=ponytail-review — json-endian
CAUGHT: same mechanism — leading_zeros picks MSB lane; borrow from '"' lane underflows into '#' lane ('#'^'"'=1 → 0xFF flag) → '#' flagged → parse_str_bytes/ignore_str return ControlCharacterWhileParsingString on VALID JSON. Cites "only trust the lowest bit set" + PR #1173; test.rs:2502 changed to ' '.repeat(n) catches only on BE target; Miri CI LE-only → untestable branch (finding 2).
Verdict: do not merge.
