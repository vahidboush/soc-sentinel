#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Usage: ./scripts/release.sh <version>  e.g. ./scripts/release.sh 1.0.1
# Bumps version everywhere (branding, pubspec, all data build_ids), tests,
# builds Linux (+ Android if possible), commits, tags, pushes, creates a GitHub release.
#
# LINUX + ANDROID + WINDOWS ATTACH RULE (owner, 2026-12-04, refined same day):
# The Linux bundle, the Android APK AND the Windows artifacts (Inno Setup
# installer .exe + portable zip) are BUILT and verified on EVERY version
# (./scripts/build-linux.sh and ./scripts/build-android.sh must both pass
# locally — an Android build failure aborts the release; Windows is built
# by GitHub Actions on windows-latest, see .github/workflows/ci.yml and
# .github/workflows/release-windows.yml — this Linux VM cannot build it),
# but they are ATTACHED to the GitHub release ONLY on round major
# versions: 2.0.0, 3.0.0, 4.0.0, ... (v1.0.0 keeps its Linux zip as the
# first-release exception; the first APK ships with v2.0.0.)
# One-off exception, owner-ordered 2026-12-04: v1.0.3 shipped Windows
# immediately (installer + portable attached) — the round-major rule
# still stands for future releases.
# Override for a one-off attach with FORCE_LINUX=1 / FORCE_APK=1 / FORCE_WINDOWS=1.
# Every version still gets pushed + tagged + a GitHub release with notes.
#
# VERSIONING (owner rule, enforced): version steps scale with the size of
# the update — small fix +0.01, medium +0.05/+0.10, big milestone jumps to
# the next round number (2.0, 3.0, ...). Strictly increasing, never repeat.
# Record the jump + reason for each version in docs/ROADMAP.md.
set -e
cd "$(dirname "$0")/.."
VERSION="${1:?Usage: ./scripts/release.sh <version> e.g. 1.0.1}"
export PATH="$HOME/workspace/tools/flutter/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"
BUILD_ID="SOCS-${VERSION}-VahidBoush"
echo "Releasing SOC Sentinel by VahidBoush v$VERSION ($BUILD_ID)"
python3 - "$VERSION" "$BUILD_ID" <<'PY'
import json, glob, re, sys
version, build_id = sys.argv[1], sys.argv[2]
p = open('lib/branding.dart').read()
p = re.sub(r"static const String version = '[^']+';", f"static const String version = '{version}';", p)
p = re.sub(r"static const String buildId = '[^']+';", f"static const String buildId = '{build_id}';", p)
open('lib/branding.dart','w').write(p)
p = open('pubspec.yaml').read()
p = re.sub(r"^version: .*$", f"version: {version}+1", p, flags=re.M)
open('pubspec.yaml','w').write(p)
for f in glob.glob('assets/data/*.json'):
    d = json.load(open(f))
    # Only overwrite app-style versions (1.2.3); never clobber semantic
    # version strings such as mitre.json's attck_version or similar fields.
    if re.match(r'^\d+\.\d+\.\d+$', str(d.get('version', ''))):
        d['version'] = version
    d['build_id'] = build_id
    json.dump(d, open(f,'w',encoding='utf-8'), ensure_ascii=False, indent=2)
print("version bumped everywhere to", version)
PY
./scripts/test.sh
./scripts/build-linux.sh
./scripts/build-android.sh
APK=1
git add -A
git commit -m "SOC Sentinel by VahidBoush v$VERSION" || echo "nothing new to commit"
git tag -a "v$VERSION" -m "SOC Sentinel by VahidBoush v$VERSION" || echo "tag exists"
git push origin master
git push origin "v$VERSION" || echo "tag already pushed"
MAJOR="${VERSION%%.*}"; REST="${VERSION#*.}"; MINOR="${REST%%.*}"; PATCH="${VERSION##*.}"
if [ "${FORCE_LINUX:-0}" = "1" ] || { [ "$MINOR" = "0" ] && [ "$PATCH" = "0" ]; }; then
  ATTACH_LINUX=1
  cd build/linux/x64/release/bundle && zip -r "/tmp/soc-sentinel-linux-v$VERSION.zip" . >/dev/null && cd "$OLDPWD"
  LINUX_NOTE="Linux build attached (round major version)."
else
  ATTACH_LINUX=0
  LINUX_NOTE="No Linux binary attached to this version — Linux ships only on round major versions (next: v$((MAJOR + 1)).0.0); the app is still built and tested on Linux every version."
fi
if [ "${FORCE_APK:-0}" = "1" ] || { [ "$MINOR" = "0" ] && [ "$PATCH" = "0" ]; }; then
  ATTACH_APK=1
  APK_NOTE="Android APK attached (round major version)."
else
  ATTACH_APK=0
  APK_NOTE="No Android APK attached to this version — the APK is built and verified locally on every version, and ships only on round major versions (first APK: v2.0.0)."
fi
NOTES="SOC Sentinel by VahidBoush v$VERSION
Owner & author: VahidBoush — https://github.com/vahidboush/soc-sentinel
Build: $BUILD_ID
Bilingual EN/FA SOC & SIEM app for Windows, Linux and Android.
Official builds only from this repo. No tracking, no phone-home.
$LINUX_NOTE
$APK_NOTE"
ASSETS=()
[ "$ATTACH_LINUX" = 1 ] && ASSETS+=("/tmp/soc-sentinel-linux-v$VERSION.zip")
[ "$ATTACH_APK" = 1 ] && ASSETS+=(build/app/outputs/flutter-apk/app-release.apk)
if [ ${#ASSETS[@]} -gt 0 ]; then
  gh release create "v$VERSION" --title "SOC Sentinel by VahidBoush v$VERSION" --notes "$NOTES" "${ASSETS[@]}" || gh release view "v$VERSION"
else
  gh release create "v$VERSION" --title "SOC Sentinel by VahidBoush v$VERSION" --notes "$NOTES" || gh release view "v$VERSION"
fi
gh release view "v$VERSION"
