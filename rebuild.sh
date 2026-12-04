#!/usr/bin/env bash
set -euo pipefail

Q_MODE="${1:-spa}"

echo "🧹 Cleaning Quasar build artifacts..."
rm -rf .quasar dist node_modules/.vite node_modules

echo "🧾 Re-resolving deps + regenerating pnpm-lock.yaml..."
rm -f pnpm-lock.yaml
pnpm install --no-frozen-lockfile

echo "⚙️ Preparing Nuxt..."
pnpm run postinstall

# echo "🏗️ Building Quasar project (${Q_MODE})..."
# pnpm quasar build -m "$Q_MODE"

echo "✅ Done."
