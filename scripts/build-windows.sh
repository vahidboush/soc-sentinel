#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Run on a Windows machine with Flutter installed.
set -e
cd "$(dirname "$0")/.."
flutter build windows --release
echo "Windows build: build/windows/x64/runner/Release/"
