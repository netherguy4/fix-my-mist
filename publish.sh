#!/bin/bash
# Проверить, собрать, закоммитить, запушить. Архивы в магазины загружаются вручную.
set -e
cd "$(dirname "$0")"

node test.js
node --test test/*.cjs
node build.mjs
git add -A
git diff --cached --quiet || git commit -q -m "${1:-обновление правок}"
git push
echo "архивы для магазинов: $PWD/dist"
