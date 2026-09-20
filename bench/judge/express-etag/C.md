# arm=ponytail-review — express-etag
Must 1: len only set inside block → ETag skipped when TE set (test :620-633 fails; ETag W/"5-..." gone; 304/fresh broken; custom etag fns skipped). Nice: rest equivalent (string→end vs Buffer).
Fix: revert or `chunk !== undefined && (generateETag || !TE)`.
