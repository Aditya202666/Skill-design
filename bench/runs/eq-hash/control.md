# arm=control — eq-hash
BLOCKER: __eq__ w/o __hash__ → __hash__=None → unhashable → dedupe set-crash on first item; hash must be hash(self.id) not identity (bucket contract). +NotImplemented, mutable-id, stale pyc non-issue.
