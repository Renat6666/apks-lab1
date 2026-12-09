#!/usr/bin/env bash
# Локальний і CI-скрипт для Linux/macOS: встановлення залежностей, складання, тести, запуск.
set -euo pipefail
cd "$(dirname "$0")"

echo "== node $(node --version), npm $(npm --version)"
echo "== npm ci";        npm ci --no-audit --no-fund
echo "== build";         npm run build
echo "== test";          npm test
echo "== run build/hello"; ./build/hello
echo "== CI OK"
