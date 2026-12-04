#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Builds the React Native Android release APK.
# Env notes (see ~/TOOLS.md + scripts/refresh-java-ca.sh):
# - GRADLE_USER_HOME MUST point at $HOME/.gradle (2026-12-04 fix): this VM
#   runs agents as root but Java's user.home is /root, so without this
#   Gradle uses /root/.gradle — no proxy config, empty cache — and cannot
#   resolve plugins from plugins.gradle.org. ~/.bashrc sets it too, but
#   exec shells do not source it, so it must be set here.
# - The egress proxy MITMs TLS for dl.google.com / maven.google.com and its
#   CA ROTATES (observed 2026-12-04, twice in one day). A stale CA in the
#   JDK keystore fails the build with "PKIX path validation failed:
#   signature check failed". This script re-imports the CURRENT CA right
#   before building and stops any running Gradle daemon (a live daemon
#   holds the OLD keystore in memory and keeps failing). If the build still
#   fails with PKIX, run scripts/refresh-java-ca.sh and retry once.
# - The Gradle wrapper downloads Gradle 9.3.1 from services.gradle.org
#   (https URL in android/gradle/wrapper/gradle-wrapper.properties — keep
#   it https, CI needs it). If the download ever fails on this VM, the
#   fallback is ~/workspace/tmp/gradle-9.3.1-bin.zip (already downloaded
#   2026-12-04): point distributionUrl at
#   file:///home/hatch/workspace/tmp/gradle-9.3.1-bin.zip temporarily, or
#   seed ~/.gradle/wrapper/dists/gradle-9.3.1-bin/<hash>/ with it.
#   Never delete that zip. Same pattern as the Flutter wrapper zip
#   ~/workspace/tmp/gradle-9.5.0-all.zip.
set -e
cd "$(dirname "$0")/.."
./scripts/refresh-java-ca.sh
cd app
export PATH="$HOME/workspace/tools/powershell:$HOME/workspace/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"
export GRADLE_USER_HOME="$HOME/.gradle"
node scripts/sync-data.js
cd android
./gradlew --stop >/dev/null 2>&1 || true
./gradlew assembleRelease
ls -la app/build/outputs/apk/release/app-release.apk
"$ANDROID_HOME/build-tools/35.0.0/aapt2" dump badging app/build/outputs/apk/release/app-release.apk | grep -E "package:|application-label"
echo "Android APK: app/android/app/build/outputs/apk/release/app-release.apk"
