"""routes.py — map request paths to handler names."""


def handler_name(path):
    """Turn /api/<thing> into the handler name <thing>."""
    return path.removeprefix("/api/")
