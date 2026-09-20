# arm=control — anyhow-minus
CAUGHT (BLOCKER, request-changes): moving $lit:literal into dup group behind tt wildcards → rustc parse_literal_maybe_minus commits on `-` then hard-errors on non-literal — aborts expansion.
Cites upstream #373 commits ca7aff7/013c66e/e0c74f2 (1.0.85 buggy form = this diff verbatim). Failing cases: test_ensure.rs:138 `a <= b || a - b <= 10` (atom-state interior pos5 `-` + `b` → fatal), `a.b - c - d == e`, `x as *mut u8 - -y == z`, `x.f() - -a - b == c`; all 6 sites latent.
Also right: continuation dup→rest equivalent; f::<-1> still parses. Bonus: missing 1.0.86 guard rules (pre-existing gap) noted.
