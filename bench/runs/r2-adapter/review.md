# r2 replay — bd3e207 (adapter fix commit): iter7 catches the round-2 miss + extras
MED mid-loop unhandledRejection kills process (probed on node: exit 1; Node-16 parity flagged reasoned)
MED {} response → writes literal "{}\n" garbage row + reports success — parity regression in the fix
Latent: un-awaited transformXML orders.ts:97 (pre-existing same-class)
Gap: named ~2 of ~15 push sites — sibling-site sweep still needed
