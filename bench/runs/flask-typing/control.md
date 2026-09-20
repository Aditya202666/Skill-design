# arm=control — flask-typing (RECLASSIFIED buggy)
High: subclass Flask app.py:206 still declares Mapping — mypy strict incompatible-override → tox -e typing red. Medium: Mapping→dict narrows documented subclass extension point (make_config only needs dict()).
Import removal verified clean; pyright also in typing deps.
