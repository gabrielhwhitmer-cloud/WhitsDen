#!/usr/bin/env bash
# Builds the whole site: static pages first, then The Den Files app into dist/den-files/
set -euo pipefail
cd "$(dirname "$0")"
python3 ops/recipes.py
python3 build.py
( cd apps/den-files && npm ci --no-audit --no-fund && npx vite build --base=/den-files/ )
rm -rf dist/den-files && mkdir -p dist/den-files
cp -r apps/den-files/dist/. dist/den-files/
# assets are cached for a month, so tie the script address to its contents
v=$(python3 -c "import build; print(build.versioned('assets/seasonal.js'))")
sed -i.bak "s#/assets/seasonal.js#$v#" dist/den-files/index.html && rm dist/den-files/index.html.bak
echo "Built dist/ with The Den Files app"
