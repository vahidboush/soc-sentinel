#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Usage: ./scripts/release.sh <version>  e.g. ./scripts/release.sh 1.0.1
# Bumps version everywhere (branding, pubspec, all data build_ids), tests,
# builds Linux (+ Android if possible), commits, tags, pushes, creates a GitHub release.
#
# LINUX ATTACH RULE (owner, 2026-12-04 — "هر چند نسخه یه بار لینوکسشو ریلیز کن"):
# The Linux bundle is BUILT and verified locally on EVERY version
# (./scripts/build-linux.sh must pass), but it is ATTACHED to the GitHub
# release only every 5th version: patch % 5 == 0 (1.0.0, 1.0.5, 1.0.10, ...)
# — milestones x.y.0 are covered automatically since their patch is 0.
# Override for a one-off attach with FORCE_LINUX=1. Android APK (when it
# builds) is still attached whenever it exists. Every version still gets
# pushed + tagged + a GitHub release with notes.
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
if ./scripts/build-android.sh; then APK=1; else echo "Android build failed - releasing Linux only"; APK=0; fi
git add -A
git commit -m "SOC Sentinel by VahidBoush v$VERSION" || echo "nothing new to commit"
git tag -a "v$VERSION" -m "SOC Sentinel by VahidBoush v$VERSION" || echo "tag exists"
git push origin master
git push origin "v$VERSION" || echo "tag already pushed"
PATCH="${VERSION##*.}"
if [ "${FORCE_LINUX:-0}" = "1" ] || [ $((PATCH % 5)) -eq 0 ]; then
  ATTACH_LINUX=1
  cd build/linux/x64/release/bundle && zip -r "/tmp/soc-sentinel-linux-v$VERSION.zip" . >/dev/null && cd "$OLDPWD"
  LINUX_NOTE="Linux build attached (every-5th-version rule)."
else
  ATTACH_LINUX=0
  LINUX_NOTE="No Linux binary attached to this version (Linux build ships every 5th version — next one v1.0.5; the app is still built and tested on Linux every version)."
fi
NOTES="SOC Sentinel by VahidBoush v$VERSION
Owner & author: VahidBoush — https://github.com/vahidboush/soc-sentinel
Build: $BUILD_ID
Bilingual EN/FA SOC & SIEM app for Windows, Linux and Android.
Official builds only from this repo. No tracking, no phone-home.
$LINUX_NOTE"
ASSETS=()
[ "$ATTACH_LINUX" = 1 ] && ASSETS+=("/tmp/soc-sentinel-linux-v$VERSION.zip")
[ "$APK" = 1 ] && ASSETS+=(build/app/outputs/flutter-apk/app-release.apk)
if [ ${#ASSETS[@]} -gt 0 ]; then
  gh release create "v$VERSION" --title "SOC Sentinel by VahidBoush v$VERSION" --notes "$NOTES" "${ASSETS[@]}" || gh release view "v$VERSION"
else
  gh release create "v$VERSION" --title "SOC Sentinel by VahidBoush v$VERSION" --notes "$NOTES" || gh release view "v$VERSION"
fi
gh release view "v$VERSION"
