# arm=control — round-half
HIGH-if-negatives / MED: int() truncates toward zero → negatives wrong even at integer boundaries (-10→-4); MED banker's→half-up undocumented; LOW +0.5 double-rounding edge (0.4999..4+0.5==1.0); pre-existing float noise (5*0.005*100=2.5000000004); Decimal fix.
