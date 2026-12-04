#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
set -e
cd "$(dirname "$0")/.."
export PATH="$HOME/workspace/tools/flutter/bin:$PATH"
flutter build linux --release
echo "Linux build: build/linux/x64/release/bundle/"
