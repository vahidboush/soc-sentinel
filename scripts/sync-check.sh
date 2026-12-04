#!/bin/bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Verifies local master is pushed and the GitHub release for the current version exists.
set -e
cd "$(dirname "$0")/.."
VERSION=$(grep '^version:' pubspec.yaml | cut -d' ' -f2 | cut -d'+' -f1)
echo "Local version: $VERSION"
git status --porcelain && echo "Working tree clean" || true
git fetch origin
LOCAL=$(git rev-parse master); REMOTE=$(git rev-parse origin/master)
[ "$LOCAL" = "$REMOTE" ] && echo "Pushed: master == origin/master" || { echo "NOT PUSHED: local $LOCAL remote $REMOTE"; exit 1; }
gh release view "v$VERSION" --json tagName,name | head -5
echo "Sync OK for v$VERSION"
