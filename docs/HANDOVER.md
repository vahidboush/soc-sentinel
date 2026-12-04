<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Handover — SOC Sentinel by VahidBoush

## CI — v1.0.0 was RED, FIXED in v1.0.1 (CI green)
- v1.0.0 CI failed at "Run flutter analyze" (exit 1) with ONLY info-level `deprecated_member_use` notices (12 total); `flutter test` never ran. `flutter analyze` exits 1 on ANY info-level issue — a piped `flutter analyze | tail` hides the real exit code; always check it unpiped.
- Fixed for real in v1.0.1 (CI kept, nothing suppressed): (1) `package:flutter/material.dart` → `package:material_ui/material_ui.dart` — material_ui 1.12.0 IS the official Flutter package (pub.dev, github.com/flutter/packages/tree/main/packages/material_ui); `flutter pub add material_ui`, imports switched in lib/main.dart + lib/academy.dart. (2) Radio `groupValue`/`onChanged` → `RadioGroup<T>` ancestor (quiz in main.dart, case-study quiz + FP detective in academy.dart). (3) `ReorderableListView.onReorder` → `onReorderItem` (newIndex already adjusted — drop the manual `if (newI > oldI) newI--;`).
- After the fix: `flutter analyze` exits 0, "No issues found!", `flutter test` 6/6. v1.0.1 also adds +2 rules (VEC-SSRF-001, VEC-API-001) +4 quiz questions; rules 18, coverage 18, quiz 34.
- release.sh version bump must NEVER clobber non-semver version strings: it now only overwrites `version` when it matches `^\d+\.\d+\.\d+$` (mitre.json keeps `attck_version: "ATT&CK v19 (2026-04-28)"` as its own key; the data test checks it).

## Release policy — Linux build only on round majors (owner, 2026-12-04, refined same day)
- Linux is BUILT + verified locally on EVERY version, but ATTACHED to the GitHub release ONLY on round major versions (2.0.0, 3.0.0, 4.0.0, …). Supersedes the earlier "every 5th version" rule from the same day. See `scripts/release.sh` (header comment) — override once with `FORCE_LINUX=1`. Android APK (when it builds) is still attached whenever it exists. Every version still gets pushed + tagged + a release with notes.
- v1.0.0 keeps its Linux zip as the first-release exception. v1.0.1 has no Linux asset; its notes now say the next Linux build ships with v2.0.0.
- Versioning (owner rule, enforced): steps scale with update size — small fix +0.01, medium +0.05/+0.10, big milestone jumps to the next round number (2.0, 3.0, …). Strictly increasing, never repeat. Jump + reason for every version is recorded in the version log in docs/ROADMAP.md.

## State as of 2026-12-04 (v1.0.0 — built, release in progress)
- Academy + cases + solutions shipped in-app (see docs/ACADEMY.md, docs/CASE-STUDIES.md, docs/SOLUTIONS.md). 20 data files. IDEAS.md holds 100 ideas (owner: Muse, parent agent).

## Android — BLOCKED for v1.0.0 (Linux verified, Android not built)
- Symptom: `flutter build apk` fails in ~10s: `Plugin [id: 'org.gradle.kotlin.kotlin-dsl', version: '6.5.7'] was not found` — Gradle cannot resolve the plugin artifact from the Gradle Central Plugin Repository.
- Ruled out: network (curl to plugins.gradle.org returns 200; Java + proxy + Hatch CA fetches the POM, HTTP 200); stale daemon (stopped, --no-daemon retried); cached miss (deleted the kotlin-dsl descriptor/files cache, retried — same failure); Gradle distribution (wrapper points at local file:///home/hatch/workspace/tmp/gradle-9.5.0-all.zip, which works).
- Next fix to try (v1.0.1): download the plugin marker + kotlin-dsl artifacts via curl into the Gradle module cache, or pin the flutter_tools Gradle plugin differently, or build Android on a machine with direct internet. Do NOT claim an APK exists until `build/app/outputs/flutter-apk/app-release.apk` is on disk.
- Windows build: not attempted on this Linux VM (needs a Windows machine with Flutter); `scripts/build-windows.sh` is ready. Release notes must say so.

## State as of 2026-12-04 (v1.0.0 — built, release in progress)
- Linux build VERIFIED: `build/linux/x64/release/bundle/soc_sentinel` (24 MB, all 17 data files bundled). Android APK: attempted (see below).
- `flutter analyze`: clean except 3 info-level deprecations (Flutter 3.50 deprecating `material.dart` in favour of `material_ui`, and Radio `groupValue`/`onChanged` — advisory only, migration is a later-version task). `flutter test`: 6/6 pass.

## Build toolchain notes (this VM — system-level, will NOT survive a VM replacement)
- Linux build needs: `ninja-build`, `clang` (Flutter sets `CXX=clang++`), `libgtk-3-dev`. Installed 2026-12-04 via apt (forced IPv4).
- `libgtk-3-dev` was blocked by a libzstd pin: installed `libzstd1` was `1.5.5+dfsg2-2build1.1+hatch2` but `libzstd-dev` requires exactly `1.5.5+dfsg2-2build1.1`. Fix used: `apt-get install --allow-downgrades libzstd1=1.5.5+dfsg2-2build1.1`, then `libgtk-3-dev` installed fine (GTK 3.24.41). Re-apply after any VM replacement.
- Android: Gradle wrapper download over the proxy fails with broken pipe. Workaround (per ~/TOOLS.md): `android/gradle/wrapper/gradle-wrapper.properties` points at `file:///home/hatch/workspace/tmp/gradle-9.5.0-all.zip` (230 MB, keep it — deleting it breaks Android builds). Gradle heap `-Xmx2G` in `android/gradle.properties`.
- `JAVA_TOOL_OPTIONS=-Djava.net.preferIPv4Stack=true` is required (IPv6 egress broken).

## State as of 2026-12-04 (v1.0.0 released)
- Repo: https://github.com/vahidboush/soc-sentinel (public, branch master). Local: `~/workspace/soc-sentinel`.
- Flutter app (Windows/Linux/Android), EN+FA, 15 data files, CI green, Linux build verified, Android build attempted (see release notes for result).
- Branding: **VahidBoush** everywhere (display name). GitHub handle `vahidboush` lowercase in URLs only.
- Goal: goal_582c5ad08917.

## What is next (in order)
1. **v1.0.1 (+0.01):** incorporate the deep-research pack when it lands — `~/workspace/research_notes/soc-sentinel-security-world-research-20261204-1515/` (report.md + notes/01–04 were still skeletons on 2026-12-04; check them first). Targets: Chronicle, LogRhythm, ESQL, vishing/smishing, infostealers, API abuse, SSRF, LOLBins, CISA KEV, DetectionLab, Security Onion, Network+, SSCP, CEH, GSEC. Then +4 rules, +2 labs, +10 quiz questions.
2. **v1.0.2+:** keep expanding one verified piece at a time (more ATT&CK techniques, rules, labs, questions, vectors).
3. **v1.1.0 / v2.0.0 / v3.0.0:** see `docs/ROADMAP.md`.

## How to pick up work
1. Read `AGENTS.md` (rules, branding, anti-theft, versioning) and this file.
2. `flutter pub get && flutter analyze && flutter test` — all green before touching anything.
3. Make the change (data first, UI second), add/extend tests, run `./scripts/test.sh` + `./scripts/build-linux.sh`.
4. Bump version per the rule (small +0.01…), update branding + pubspec + all data `build_id`s together via `scripts/release.sh <version>`, push, verify the GitHub release exists.
5. Update this file + ROADMAP with what changed and what is next.

## Do-not-break list
- Never remove VahidBoush branding/watermark; never add tracking/phone-home/kill-switch.
- Never mark a branch complete while untested/unfinished. Never repeat a version number.
- Never commit secrets. Never run real malware outside a sandbox VM.
