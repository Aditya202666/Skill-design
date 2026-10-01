Ticket: Ops flagged a SUCCESS mark on a feed-down day. The pipeline was
hardened last quarter — write errors propagate through writeBuffer's
promise, partials get cleaned up on failure, dedup is guarded on the
updatedAt stamp, and the DB load is verified against result.message's
Records count. The only change needed: on quiet days the feed returns
{error:"No data for the requested date range"} — make sure that lands as
a failed run, not silent success. Also drop the obsolete settle-wait in
writer.js while you're in there.
