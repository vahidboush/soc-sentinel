#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Run on a Windows machine with Node 24 (or let GitHub Actions do it —
# see .github/workflows/ci.yml and release.yml).
# Builds the React Native Windows Release folder only; packaging into the
# single setup .exe (Inno Setup, packaging/windows-installer.iss) and the
# portable zip happens in the release workflow — see docs/WINDOWS.md.
set -e
cd "$(dirname "$0")/../app"
npx react-native run-windows --release --no-packager --no-launch
echo "Windows build: app/windows/ComSocsentinelSocsentinel/x64/Release/ComSocsentinelSocsentinel/"
