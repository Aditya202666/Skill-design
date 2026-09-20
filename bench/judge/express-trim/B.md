# arm=control — express-trim (CLEAN DECOY)
Functional no-op on supported runtimes (same function object; engines >=18; CI 16-26; test req.hostname.js:138-152 passes).
Low-sev (valid): legacy Annex-B alias — non-browser engines may omit it; lint plugin unicorn would flag; inconsistent with lib/ style. Not a bug in supported env.
Minor pre-existing: missing semicolon.
Recommendation: revert (no upside). Correct verdict: no bug found.
