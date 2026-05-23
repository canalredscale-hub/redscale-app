#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
WEB_DIR="$ROOT_DIR/MVP/web"

cd "$WEB_DIR"

if [ ! -d node_modules ]; then
  npm install
fi

npm run setup:mvp
open "http://127.0.0.1:3000" >/dev/null 2>&1 || true
npm run dev -- --hostname 127.0.0.1 --port 3000
