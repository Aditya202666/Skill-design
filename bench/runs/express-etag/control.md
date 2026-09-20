# arm=control — express-etag
BUG high: TE set → len stays undefined → ETag never generated (test res.send.js:620-633 fails; default etag=weak). BUG medium: req.fresh/304 breaks for TE responses. Note: Buffer normalization skipped; len overloaded semantics. Fix: keep TE check on Content-Length write only.
