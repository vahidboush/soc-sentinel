#!/usr/bin/env bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Verifies the Samim font files are the expected ones (SHA-256) in every
# place they must exist: the source folder, the Android assets, and the
# Windows project Assets. Run after any font change, re-generation of
# windows/, or `npx react-native-asset`.
# Usage: ./scripts/verify-fonts.sh
set -u
cd "$(dirname "$0")/.."
declare -A EXPECTED=(
  [Samim.ttf]=05c7163a85f534d4162eb9cd65a0b9650ee55d754e7000736e5e297b774bb59c
  [Samim-Bold.ttf]=b14a43607588f1d8f64a9eb7f70b7fc91e52484f6c93c47d0b59ea14aa3a7d79
  [Samim-Medium.ttf]=00b91524be48d2f1db7eb3067fe12a3dafb71ff69c0fc043fd6181a5809edf61
)
fail=0
for name in "${!EXPECTED[@]}"; do
  for dir in app/assets/fonts app/android/app/src/main/assets/fonts app/windows/ComSocsentinelSocsentinel/Assets; do
    f="$dir/$name"
    if [ ! -f "$f" ]; then echo "  MISSING $f"; fail=1; continue; fi
    got=$(sha256sum "$f" | cut -d' ' -f1)
    if [ "$got" = "${EXPECTED[$name]}" ]; then echo "  OK   $f"; else echo "  BAD HASH $f ($got)"; fail=1; fi
  done
done
[ "$fail" -eq 0 ] && echo "verify-fonts: all Samim files present and correct" || { echo "verify-fonts: FAILED"; exit 1; }
