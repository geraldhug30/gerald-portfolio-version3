#!/usr/bin/env bash
# Packages the project source into a .zip one level above the project folder.
# Excludes dependencies, build output, secrets, logs and uploads.
# Usage: npm run package   (or: bash scripts/package-zip.sh)
set -euo pipefail

cd "$(dirname "$0")/.."
NAME="$(basename "$PWD")"

if ! command -v zip >/dev/null 2>&1; then
  echo "zip is not installed. On Windows use: git archive --format=zip -o ../${NAME}.zip HEAD" >&2
  exit 1
fi

# Zip from the parent folder so the archive extracts into its own "${NAME}/" directory.
cd ..
X="${NAME}"
zip -r "${NAME}-$(date +%Y%m%d-%H%M).zip" "$NAME" \
  -x "$X/node_modules/*" "$X/.next/*" "$X/out/*" "$X/build/*" "$X/coverage/*" "$X/.git/*" "$X/.vercel/*" \
  -x "$X/.env" "$X/.env.local" "$X/.env.*.local" "$X/.env.development" "$X/.env.production" \
  -x "$X/uploads/*" "$X/public/uploads/*" "$X/tmp/*" "$X/temp/*" "*.log" "*.zip" "*.tsbuildinfo" "*.DS_Store"

echo "Created $(ls -t "${NAME}"-*.zip | head -1) in $(pwd)"
