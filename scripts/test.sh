#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
set -e
cd "$(dirname "$0")/.."
export PATH="$HOME/workspace/tools/flutter/bin:$PATH"
python3 -c "import json,glob; [json.load(open(f)) for f in glob.glob('assets/data/*.json')]; print('JSON valid:', len(glob.glob('assets/data/*.json')), 'files')"
flutter analyze
flutter test
echo "ALL TESTS PASSED"
