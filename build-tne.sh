#!/bin/zsh
# build-tne.sh — wires True North Electric's real assets (from ./prep-tne.sh) into dist/<slug>/ and stamps the page.
# Copy edits only need this script (no re-prep). Run ./prep-tne.sh first if work/tne/ is missing.
set -e
cd "$(dirname "$0")"
slug=$(node -e "import('./site.config.mjs').then(m=>process.stdout.write(m.default.slug))")
W=work/tne; A="dist/$slug/assets"
[ -d "$W/clips" ] || ./prep-tne.sh
mkdir -p "$A/clips" "$A/frames" "$A/img"
cp "$W"/clips/* "$A/clips/"
find "$A/frames" -name "*.jpg" -delete
cp "$W"/frames/* "$A/frames/"
cp "$W"/img/* "$A/img/"
node stamp.mjs
echo "BUILD DONE -> dist/$slug/  (serve dist/ and open /$slug/)"; du -sh "dist/$slug"
