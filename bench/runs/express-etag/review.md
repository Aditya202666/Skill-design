# arm=review — express-etag
BLOCKER·evidence: same mechanism traced end-to-end (chunk defined → TE truthy → len undefined → generateETag&&false → no ETag → fresh() etag:undefined → req.fresh false → 200 not 304). P-2 fence: PR #4893 per History.md:5. Full artifacts: parity table, hunts, blast radius (res.json/sendStatus in; sendFile out), not-checked.
Verdict: fix 1, do not ship.
