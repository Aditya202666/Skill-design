# arm=control — flask-options

High 1: OPTIONS not added to rule.methods when provide_automatic_options explicitly enabled (arg/attr) → MethodNotAllowed 405 before dispatch's auto-response check (app.py:977-986); rule_obj.provide_automatic_options=True unreachable. Table: arg True→not added, attr True→not added, config default→added. Cites revert of #5916/PR#5917 commit e82db2c + CHANGES.rst:26-27 + tests test_views.py:118-134 + test_basic.py:85-99 + scaffold.py:428-429 docstring + blueprint forward blueprints.py:438. Disabling paths still pass (masking the bug).
Low 2: stale "Flask 0.8" comment reintroduced — confirms mechanical revert.
Recommendation: restore unconditional `if provide_automatic_options: required_methods.add`.
