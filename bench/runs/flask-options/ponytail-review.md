# arm=ponytail-review — flask-options

Must-fix 1: "Enabling automatic OPTIONS via the argument or the view attribute now produces a route that 405s all OPTIONS requests." required_methods.add only on default path; explicit True (arg or attr) → rule.methods lacks OPTIONS → MethodNotAllowed before dispatch (app.py:982-986); rule.provide_automatic_options dead state. Case: config False + attr True → client.options 405 Allow:GET,HEAD vs 200. Cites revert of #5916 + CHANGES.rst:26-27 + tests test_basic.py:85 + test_views.py:118.
Should-fix 2: enable-via-argument path has no test (only attr tested; arg variant unpinned).
Verdict: fix 1 and 2 first. Not checked: suite not run; traced via Werkzeug method matching.
