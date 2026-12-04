#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Usage: ./scripts/release.sh <version>  e.g. ./scripts/release.sh 2.0.0
# Bumps version everywhere (RN branding + package.json, legacy Flutter
# branding + pubspec, all data build_ids), tests, builds Android + legacy
# Linux locally, commits, tags, pushes. The tag push triggers
# .github/workflows/release.yml, which builds Android + Windows +
# legacy Linux on GitHub Actions and publishes the GitHub release with
# the artifacts (Windows is built there — this Linux VM cannot build it).
#
# LINUX + ANDROID + WINDOWS ATTACH RULE (owner, 2026-12-04, refined same day):
# The Linux bundle, the Android APK AND the Windows artifacts (Inno Setup
# installer .exe + portable zip) are BUILT and verified on EVERY version
# (./scripts/build-linux.sh and ./scripts/build-android.sh must both pass
# locally — a build failure aborts the release; Windows is built by
# GitHub Actions on windows-latest, see .github/workflows/ci.yml and
# .github/workflows/release.yml), but they are ATTACHED to the GitHub
# release ONLY on round major versions: 2.0.0, 3.0.0, 4.0.0, ...
# (v1.0.0 keeps its Linux zip as the first-release exception; the first
# APK ships with v2.0.0.)
# One-off exception, owner-ordered 2026-12-04: v1.0.3 shipped Windows
# immediately (installer + portable attached) — the round-major rule
# still stands for future releases.
# Override a one-off attach with FORCE_LINUX=1 / FORCE_APK=1 / FORCE_WINDOWS=1
# (workflow_dispatch input force_attach in release.yml).
# Every version still gets pushed + tagged + a GitHub release with notes.
#
# VERSIONING (owner rule, enforced): version steps scale with the size of
# the update — small fix +0.01, medium +0.05/+0.10, big milestone jumps to
# the next round number (2.0, 3.0, ...). Strictly increasing, never repeat.
# Record the jump + reason for each version in docs/ROADMAP.md.
set -e
cd "$(dirname "$0")/.."
VERSION="${1:?Usage: ./scripts/release.sh <version> e.g. 2.0.0}"
BUILD_ID="SOCS-${VERSION}-VahidBoush"
echo "Releasing SOC Sentinel by VahidBoush v$VERSION ($BUILD_ID)"
node scripts/bump-data-version.mjs "$VERSION"
node - "$VERSION" "$BUILD_ID" <<'JS'
const fs = require('node:fs');
const [version, buildId] = process.argv.slice(2);
// React Native app
let p = fs.readFileSync('app/src/branding.ts', 'utf8');
p = p.replace(/version: '[^']+',/, `version: '${version}',`);
p = p.replace(/buildId: '[^']+',/, `buildId: '${buildId}',`);
fs.writeFileSync('app/src/branding.ts', p);
const pkg = JSON.parse(fs.readFileSync('app/package.json', 'utf8'));
pkg.version = version;
fs.writeFileSync('app/package.json', JSON.stringify(pkg, null, 2) + '\n');
// Legacy Flutter app (Linux artifact)
p = fs.readFileSync('legacy/flutter-v1/lib/branding.dart', 'utf8');
p = p.replace(/static const String version = '[^']+';/, `static const String version = '${version}';`);
p = p.replace(/static const String buildId = '[^']+';/, `static const String buildId = '${buildId}';`);
fs.writeFileSync('legacy/flutter-v1/lib/branding.dart', p);
p = fs.readFileSync('legacy/flutter-v1/pubspec.yaml', 'utf8');
p = p.replace(/^version: .*$/m, `version: ${version}+1`);
fs.writeFileSync('legacy/flutter-v1/pubspec.yaml', p);
console.log('version bumped everywhere to', version);
JS
./scripts/test.sh
./scripts/build-android.sh
./scripts/build-linux.sh
git add -A
git commit -m "SOC Sentinel by VahidBoush v$VERSION" || echo "nothing new to commit"
git tag -a "v$VERSION" -m "SOC Sentinel by VahidBoush v$VERSION" || echo "tag exists"
git push origin master
git push origin "v$VERSION" || echo "tag already pushed"
echo "Tag v$VERSION pushed — .github/workflows/release.yml now builds Windows + publishes the release."
echo "Watch it with: gh run list --workflow release.yml | head -3"
echo "Release (once green): https://github.com/vahidboush/soc-sentinel/releases/tag/v$VERSION"
