# arm=genral — flask-options
Finding 1 HIGH: OPTIONS not added when explicitly enabled (arg or attr) — table of 3 sources; MethodNotAllowed flow via ctx.py:398-407→app.py:977-978,561-583; dispatch short-circuit dead code (app.py:982-986); internally inconsistent rule; CHANGES.rst:26-27 revert of 5916; scaffold.py:428-429 + api.rst:658-662 contract; views.py:56,134 + blueprints.py:438 affected; tests test_basic.py:85-99 + test_views.py:118-134 fail; cli.py:1059-1069 routes output affected. Fix: keep trailing `if provide_automatic_options:`.
Finding 2 LOW informational: non-bool normalization — harmless/slight improvement, no action.
Verified non-issues: all other combos identical; no UnboundLocalError; comment historically accurate; ruff length fine.
