# arm=review — mi-one
BLOCKER·evidence ×2 (order swapped vs control): (1) eager msg repr shadows too_long (tests :809-819,:4425-4435). (2) falsy exc swallowed by or-truthiness (tests :794-807,:4415-4423) + falsy non-exc secondary + pyi contract. Full artifacts: parity, matrix, hunts, neighbor strictly_n verified, B-3.
Verdict: fix 1+2, do not ship.
