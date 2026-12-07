#!/bin/sh
# Usage: tools/optimise.sh <source.png> <name>
# Writes img/<name>-480.webp (grid thumb) and img/<name>-1200.webp (lightbox).
set -e
cd "$(dirname "$0")/.."
cwebp -quiet -q 80 -resize 480 0 "$1" -o "img/$2-480.webp"
cwebp -quiet -q 82 -resize 1200 0 "$1" -o "img/$2-1200.webp"
