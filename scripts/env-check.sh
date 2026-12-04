#!/usr/bin/env bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Keep-warm check: verifies the WHOLE build/test toolchain in one command.
# Standing rule (owner, 2026-12-04): the build & test environment must ALWAYS
# be running — no waiting. Run this before any build; fix the environment
# first, then build. A scheduled run reports ONLY on failure.
# Usage: ./scripts/env-check.sh [--quiet]
set -u
QUIET="${1:-}"
ok=0
fail=0
check() { # check <name> <command...>
  local name="$1"; shift
  if "$@" >/dev/null 2>&1; then
    ok=$((ok+1)); [ -z "$QUIET" ] && echo "  OK   $name"
  else
    fail=$((fail+1)); echo "  FAIL $name"
  fi
}
echo "SOC Sentinel env-check — $(date -u +%Y-%m-%dT%H:%M:%SZ)"
check "node >= 22" node -e "process.exit(process.versions.node.split('.')[0] >= 22 ? 0 : 1)"
check "npm" npm --version
check "java 17" "$HOME/workspace/tools/java-17/bin/java" -version
check "android sdk" test -d "$HOME/Android/sdk/platform-tools"
check "adb" "$HOME/Android/sdk/platform-tools/adb" version
check "gradle wrapper zip (RN)" test -f "$HOME/workspace/tmp/gradle-9.3.1-bin.zip"
check "gradle wrapper zip (Flutter legacy)" test -f "$HOME/workspace/tmp/gradle-9.5.0-all.zip"
check "gradle home proxy config" test -f "$HOME/.gradle/gradle.properties"
check "powershell (RNW tooling)" "$HOME/workspace/tools/powershell/pwsh" --version
check "where shim (RNW tooling)" test -x "$HOME/workspace/bin/where"
check "flutter legacy toolchain" test -x "$HOME/workspace/tools/flutter/bin/flutter"
check "libgtk-3-dev (legacy Linux build)" test -d /usr/include/gtk-3.0
check "ninja (legacy Linux build)" command -v ninja
check "clang (legacy Linux build)" command -v clang
check "npm registry reachable" npm ping
check "app node_modules installed" test -d "$HOME/workspace/soc-sentinel/app/node_modules"
check "app android assets (Samim fonts)" test -f "$HOME/workspace/soc-sentinel/app/android/app/src/main/assets/fonts/Samim.ttf"
check "windows fonts wired" test -f "$HOME/workspace/soc-sentinel/app/windows/ComSocsentinelSocsentinel/Assets/Samim.ttf"
echo "env-check: $ok ok, $fail failed"
[ "$fail" -eq 0 ]
