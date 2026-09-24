# r2 replay — 43e4e04 (saver fix commit): iter7 catches BOTH round-2 misses
HIGH result?.info dead code (executed probe vs mysql@2.18.1 OkPacket — info is mysql2's field, message is mysqljs's)
MED throw-before-cleanup + append retry poison, composed: "fix the .info check → every retry stalls permanently"
Bonus: removed dedup-skip was ALREADY dead (fixRows camelCases updated_at→updatedAt → NaN===NaN) — probed
