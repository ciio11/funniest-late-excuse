"""Funniest excuse for being late — entry program.

Running this program writes the one-line excuse to
/output/entry.txt, which is the file the bounty judges read.
"""

import os
from pathlib import Path

EXCUSE = (
    "Sorry I'm late; my bed filed a formal objection "
    "and I had to hear it out."
)

OUTPUT_DIR = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))


def write_entry(directory: Path = OUTPUT_DIR) -> Path:
    """Write the excuse as UTF-8, creating the output folder if needed."""
    directory.mkdir(parents=True, exist_ok=True)
    path = directory / "entry.txt"
    path.write_text(EXCUSE + "\n", encoding="utf-8")
    return path


def check_entry() -> None:
    """Guard the brief's hard limits before anything is written."""
    if not 1 <= len(EXCUSE) <= 200:
        raise ValueError(f"line must be 1-200 characters, got {len(EXCUSE)}")
    if "\n" in EXCUSE or not EXCUSE.strip():
        raise ValueError("line must be a single non-empty line")


if __name__ == "__main__":
    check_entry()
    written = write_entry()
    print(f"wrote {len(EXCUSE)} characters to {written}")
    print(EXCUSE)
