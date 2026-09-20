# arm=genral — express-etag
CAUGHT HIGH: TE set → outer if false → len undefined → ETag gate false → no ETag (test :620-633 fails; custom etag fns skipped). Downstream: req.fresh/304 chain broken. Other notes verified clean. Fix: keep guard on CL write only or (generateETag || !TE).
Verdict: request changes.
