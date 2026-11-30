#!/usr/bin/env bash
# Downloads every image the site still loads from Framer's CDN (framerusercontent.com)
# into assets/images/ and rewrites the HTML/CSS to use the local copies.
# Run once from the site folder:  bash scripts/download-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets/images
files=$(grep -rhoE 'https://framerusercontent\.com/images/[A-Za-z0-9]+\.(png|webp|jpg|jpeg)' --include=*.html --include=*.css . | sort -u)
for url in $files; do
  name=$(basename "$url")
  if [ ! -f "assets/images/$name" ]; then
    echo "↓ $name"
    curl -fsSL "$url?scale-down-to=2048" -o "assets/images/$name"
  fi
done
# Rewrite references (keeps relative paths correct for every page depth)
for f in $(find . -name '*.html' -o -name '*.css' | grep -v node_modules); do
  depth=$(dirname "${f#./}" | awk -F/ '{print ($1=="."?0:NF)}')
  prefix=$(printf '../%.0s' $(seq 1 $depth) 2>/dev/null || true)
  [ "$depth" = "0" ] && prefix=""
  case "$f" in
    ./assets/css/*) rel="../images/" ;;
    *) rel="${prefix}assets/images/" ;;
  esac
  sed -i.bak -E "s#https://framerusercontent\.com/images/([A-Za-z0-9]+\.(png|webp|jpg|jpeg))(\?[^\"')]*)?#${rel}\1#g" "$f" && rm -f "$f.bak"
done
echo "Done — all images are now served from assets/images/"
