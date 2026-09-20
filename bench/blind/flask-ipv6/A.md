# arm=genral — flask-ipv6
Bug 1 HIGH: IPv6 SERVER_NAME broken/crashes — partition(":") first-colon → "[",":1]:8080" → ValueError; [::1] same; host="[" gaierror if port passed; crashes even with host= unless port= also given. Pinned test_basic.py:1913; rpartition inadequate — brackets needed.
Bug 2 LOW: other netloc forms mis-parse (user:pass@host:80 → ValueError; user@host:80 → host "user@host").
Bug 3 minor: port range validation lost (99999 accepted → OverflowError at bind vs parse-time ValueError).
Bug 4 cosmetic: hostname lowercase lost + t.cast redundant no-op.
Verified non-issues: elif sn_port equivalent; urlsplit import removal safe; unbracketed ::1 crashed before too.
