#!/usr/bin/env bash
# Rebuild the three pages, then their PDFs, all three at once (Git Bash, Node and Edge).
set -euo pipefail
cd "$(dirname "$0")"
node build.mjs
here="$(cygpath -m "$PWD")"
jobs=()
for language in en fr nl; do
  page="index.$language.html"
  [ "$language" = en ] && page="index.html"
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless --disable-gpu --no-pdf-header-footer \
    --user-data-dir="$(cygpath -m "$(mktemp -d)")" --print-to-pdf="$here/sankey-tutorial.$language.pdf" \
    "file:///$here/$page" &
  jobs+=($!)
done
for job in "${jobs[@]}"; do wait "$job"; done
