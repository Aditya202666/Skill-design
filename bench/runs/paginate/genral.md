# arm=genral — paginate
CAUGHT High ×2 + Medium: undefined order w/o ORDER BY; id is plain column not rowid (schema.sql) → observably wrong page 1; instability under writes/plans → dup/skip rows. Recommends revert + index + shuffle test.
