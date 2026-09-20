# arm=genral — atomic-write
CAUGHT CRITICAL ×2: truncate-at-open → torn reads (even w/o crash); crash mid-write destroys last-good snapshot (os.replace gone). Extra: ENOSPC path destroys existing file; shared tmp race pre-existing; suggests unique tmp + fsync.
