# arm=control — gen-drain
CRITICAL: len(list(events)) drains generator → sum sees exhausted iter → total:0 silently (count right). Sharp second point: diff doesn't even save memory (still materializes). Single-pass fix. +conn-close-on-exception pre-existing, no-test.
