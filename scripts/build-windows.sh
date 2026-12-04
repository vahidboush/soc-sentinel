#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Run on a Windows machine with Flutter installed (or let GitHub Actions
# do it — see .github/workflows/ci.yml and release-windows.yml).
# Builds the Release folder only; packaging into the single setup .exe
# (Inno Setup, packaging/windows-installer.iss) and the portable zip
# happens in the release workflow — see docs/WINDOWS.md.
set -e
cd "$(dirname "$0")/.."
flutter build windows --release
echo "Windows build: build/windows/x64/runner/Release/"
