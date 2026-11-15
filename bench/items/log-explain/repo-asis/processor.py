from checkpoint import load_offset, save_offset
from config import BATCH_SIZE, LOG_PATH, OUT_PATH


def transform(line):
    return line.strip().upper() + "\n"


def process():
    offset = load_offset()
    with open(LOG_PATH) as src, open(OUT_PATH, "a") as out:
        src.seek(offset)
        while True:
            batch = [src.readline() for _ in range(BATCH_SIZE)]
            batch = [l for l in batch if l]
            if not batch:
                break
            for line in batch:
                out.write(transform(line))
            save_offset(src.tell())
    return offset
