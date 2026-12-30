#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
node build.mjs
node test.js
node --test test/*.cjs
git diff --quiet && git diff --cached --quiet || { echo "Сначала закоммитьте изменения выпуска"; exit 1; }
tag="v$(node -p 'require("./extension/manifest.json").version')"
git fetch origin main
git merge-base --is-ancestor origin/main HEAD
git tag "$tag"
git push --atomic origin HEAD:main "refs/tags/$tag"
