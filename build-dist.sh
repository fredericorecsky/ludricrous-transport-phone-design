#!/usr/bin/env bash
# build-dist.sh — make dist/, the published assets: one concatenated lgp7.css, fonts.css + fonts,
# and the ES-module js (dist/js/index.js). Commit dist/ and tag; consumers use the tag's URLs.
set -eu
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist/fonts dist/js
{ echo '/* LGP7 dist — built by build-dist.sh from src/css: tokens, base, layout, components, lgp7 */'
  cat src/css/tokens.css src/css/base.css src/css/layout.css src/css/components.css src/css/lgp7.css
} > dist/lgp7.css
cp src/fonts.css dist/fonts.css
cp src/fonts/*.woff2 src/fonts/LICENSE-selawik.txt dist/fonts/
cp -r src/js/. dist/js/
echo "dist/: $(find dist -type f | wc -l) files, $(du -sh dist | cut -f1)"
