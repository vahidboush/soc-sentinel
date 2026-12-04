#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Runs every check that must pass before a release: JSON validity, sync,
# TypeScript, ESLint, Jest, Metro bundle.
set -e
cd "$(dirname "$0")/.."
python3 -c "import json,glob; [json.load(open(f)) for f in glob.glob('assets/data/*.json')]; print('JSON valid:', len(glob.glob('assets/data/*.json')), 'files')"
./scripts/verify-fonts.sh
cd app
node scripts/sync-data.js
npx tsc --noEmit
npx eslint src __tests__ --max-warnings 25
npx jest
npx react-native bundle --platform android --dev false \
  --entry-file index.js \
  --bundle-output /tmp/soc-sentinel-android.bundle \
  --assets-dest /tmp/soc-sentinel-android-assets
ls -la /tmp/soc-sentinel-android.bundle
echo "ALL TESTS PASSED"
