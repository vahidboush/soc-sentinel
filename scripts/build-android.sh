#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
set -e
cd "$(dirname "$0")/.."
export PATH="$HOME/workspace/tools/flutter/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"
mkdir -p build/debug-info
flutter build apk --release --obfuscate --split-debug-info=build/debug-info
echo "Android APK: build/app/outputs/flutter-apk/app-release.apk"
