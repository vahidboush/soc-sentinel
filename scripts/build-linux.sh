#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Legacy Flutter Linux build (v2.0.0+): the Linux artifact ships from the
# Flutter app in legacy/flutter-v1/ until a React Native Linux target
# exists. Needs libgtk-3-dev etc. — run scripts/env-check.sh first; if
# the VM was replaced, the packages may be gone (reinstall: apt with
# -o Acquire::ForceIPv4=true, azure mirror — see docs/HANDOVER.md).
# The legacy project symlinks ../../assets, so it ships the shared data
# (bumped to the current version by scripts/release.sh).
set -e
cd "$(dirname "$0")/../legacy/flutter-v1"
export PATH="$HOME/workspace/tools/flutter/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"
"$HOME/workspace/soc-sentinel/scripts/refresh-java-ca.sh"
flutter build linux --release
echo "Linux build: legacy/flutter-v1/build/linux/x64/release/bundle/"
