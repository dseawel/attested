#!/usr/bin/env bash
# Build every chapter of Mark into public/data.
# Needs ATTESTED_SOURCES pointing at a folder containing clones of:
#   transcriptions/  SR/  bsb-data/
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ATTESTED_SOURCES:?Set ATTESTED_SOURCES to the folder with the source clones}"
for ch in $(seq 1 16); do
  python3 pipeline/build.py "$ch"
done
# Parallels (Matthew, Mark, Luke): passages + Greek overlap
python3 pipeline/parallels.py
