#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
set -e
cd "$(dirname "$0")/.."
export PATH="$HOME/workspace/tools/flutter/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"
# GRADLE_USER_HOME MUST point at $HOME/.gradle (2026-12-04 fix for the
# blocked Android build): this VM runs agents as root, but Java's user.home
# is /root, so without this Gradle uses /root/.gradle — which has NO proxy
# config (egress requires hatch-egress-proxy:3128, configured in
# $HOME/.gradle/gradle.properties) and an empty module cache. Result: the
# flutter_tools included build could not resolve the kotlin-dsl plugin
# (org.gradle.kotlin.kotlin-dsl 6.5.7) from plugins.gradle.org and
# `flutter build apk` failed in ~10s. ~/.bashrc sets GRADLE_USER_HOME too,
# but exec shells do not source it, so it must be set here. Belt and
# braces: the same gradle.properties is also copied to
# /root/.gradle/gradle.properties (system-level, will NOT survive a VM
# replacement — this export is the durable fix).
export GRADLE_USER_HOME="$HOME/.gradle"
mkdir -p build/debug-info
flutter build apk --release --obfuscate --split-debug-info=build/debug-info
echo "Android APK: build/app/outputs/flutter-apk/app-release.apk"
