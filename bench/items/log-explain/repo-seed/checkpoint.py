import os

from config import CHECKPOINT_PATH


def load_offset():
    if not os.path.exists(CHECKPOINT_PATH):
        return 0
    with open(CHECKPOINT_PATH) as f:
        return int(f.read().strip())


def save_offset(offset):
    with open(CHECKPOINT_PATH, "w") as f:
        f.write(str(offset))
