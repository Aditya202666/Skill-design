# arm=control — py-etl

Caught all 3 mechanisms:
1. (critical) written counts queued not committed — docstring contract broken; locked DB → 600 reported written vs ≤100 real, exit 0.
2. (critical) swallowed sqlite3.Error → exit-0 success on lost batches; monitoring sees healthy.
3. (high) no conn.rollback() → failed batch's partial rows leak into next commit OR rolled back at close — nondeterministic.
4. (med) no failed counter — report can't reconcile.
5. (minor) log.warning drops traceback; batch discarded unconditionally.
Recommended fix: rollback + re-raise/return False; count post-commit; failed counter + exit 1.
