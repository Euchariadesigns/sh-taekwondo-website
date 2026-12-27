#!/bin/sh
# Run before each commit: gives changed files a new address so phones never show old styling.
cd "$(dirname "$0")/.." || exit 1
for f in styles.css main.js; do
  v=$(shasum "$f" | cut -c1-8)
  sed -i '' -E "s#\"$f(\?v=[0-9a-f]+)?\"#\"$f?v=$v\"#" index.html
done
