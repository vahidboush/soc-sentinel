<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Handover — SOC Sentinel by VahidBoush

## CI — v1.0.0 was RED, FIXED in v1.0.1 (CI green)
- v1.0.0 CI failed at "Run flutter analyze" (exit 1) with ONLY info-level `deprecated_member_use` notices (12 total); `flutter test` never ran. `flutter analyze` exits 1 on ANY info-level issue — a piped `flutter analyze | tail` hides the real exit code; always check it unpiped.
- Fixed for real in v1.0.1 (CI kept, nothing suppressed): (1) `package:flutter/material.dart` → `package:material_ui/material_ui.dart` — material_ui 1.12.0 IS the official Flutter package (pub.dev, github.com/flutter/packages/tree/main/packages/material_ui); `flutter pub add material_ui`, imports switched in lib/main.dart + lib/academy.dart. (2) Radio `groupValue`/`onChanged` → `RadioGroup<T>` ancestor (quiz in main.dart, case-study quiz + FP detective in academy.dart). (3) `ReorderableListView.onReorder` → `onReorderItem` (newIndex already adjusted — drop the manual `if (newI > oldI) newI--;`).
- After the fix: `flutter analyze` exits 0, "No issues found!", `flutter test` 6/6. v1.0.1 also adds +2 rules (VEC-SSRF-001, VEC-API-001) +4 quiz questions; rules 18, coverage 18, quiz 34.
- release.sh version bump must NEVER clobber non-semver version strings: it now only overwrites `version` when it matches `^\d+\.\d+\.\d+$` (mitre.json keeps `attck_version: "ATT&CK v19 (2026-04-28)"` as its own key; the data test checks it).

## Release policy — Linux AND Android AND Windows attach only on round majors (owner, 2026-12-04, refined same day)
- Linux, the Android APK AND the Windows artifacts (installer .exe + portable zip) are BUILT + verified on EVERY version, but ATTACHED to the GitHub release ONLY on round major versions (2.0.0, 3.0.0, 4.0.0, …). Supersedes the earlier "Linux-only-on-round-majors, APK whenever it exists" rule. See `scripts/release.sh` (header comment) — override once with `FORCE_LINUX=1` / `FORCE_APK=1` / `FORCE_WINDOWS=1`. An Android build failure aborts `release.sh`. Every version still gets pushed + tagged + a release with notes.
- v1.0.0 keeps its Linux zip as the first-release exception. v1.0.1 has no Linux asset; its notes now say the next Linux build ships with v2.0.0. The first APK ships with v2.0.0 (v1.0.2 verifies the fixed build but attaches no APK).
- **One-off exception (owner-ordered 2026-12-04): v1.0.3 shipped Windows immediately** ("نسخه ویندوز رو همین الان ریلیز کن") — single-file Inno Setup installer + portable zip attached. The round-major rule still stands for future releases unless the owner changes it again.
- Versioning (owner rule, enforced): steps scale with update size — small fix +0.01, medium +0.05/+0.10, big milestone jumps to the next round number (2.0, 3.0, …). Strictly increasing, never repeat. Jump + reason for every version is recorded in the version log in docs/ROADMAP.md.

## State as of 2026-12-04 (v1.0.0 — built, release in progress)
- Academy + cases + solutions shipped in-app (see docs/ACADEMY.md, docs/CASE-STUDIES.md, docs/SOLUTIONS.md). 20 data files. IDEAS.md holds 100 ideas (owner: Muse, parent agent).

## Android — BLOCKED for v1.0.0, FIXED in v1.0.2 (2026-12-04)
- Symptom: `flutter build apk` failed in ~10s: `Plugin [id: 'org.gradle.kotlin.kotlin-dsl', version: '6.5.7'] was not found` — Gradle could not resolve the plugin artifact from the Gradle Central Plugin Repository.
- Ruled out (all wrong turns): network (curl to plugins.gradle.org returns 200; Java + proxy + Hatch CA fetches the POM, HTTP 200); stale daemon (stopped, --no-daemon retried); cached miss (deleted the kotlin-dsl descriptor/files cache, retried — same failure); Gradle distribution (wrapper points at local file:///home/hatch/workspace/tmp/gradle-9.5.0-all.zip, which works).
- **Root cause (found 2026-12-04): Gradle ran with the WRONG user home.** Agents run as root, but Java's `user.home` is `/root`, so Gradle used `/root/.gradle` — which had NO `gradle.properties` (no proxy config) and an empty module cache. The proxy config + warm cache live in `/home/hatch/.gradle` (`~/.bashrc` sets `GRADLE_USER_HOME="$HOME/.gradle"`, but exec shells do not source `~/.bashrc`). Every earlier "fix" inspected the wrong cache (`/home/hatch/.gradle`) while Gradle read `/root/.gradle`. Proof: the Gradle log said `Initialized native services in: /root/.gradle/native`; `/root/.gradle/gradle.properties` did not exist; the marker POM for kotlin-dsl 6.5.7 (which depends on `org.gradle.kotlin:gradle-kotlin-dsl-plugins:6.5.7`, already cached under `/home/hatch/.gradle`) curls HTTP 200.
- **Fix:** `scripts/build-android.sh` now exports `GRADLE_USER_HOME="$HOME/.gradle"` before invoking Flutter (durable, in-repo — survives VM replacement); `~/.gradle/gradle.properties` was also copied to `/root/.gradle/gradle.properties` as belt-and-braces (system-level, will NOT survive a VM replacement). Stale daemons stopped first. After the fix `flutter build apk --release --obfuscate --split-debug-info` produced `build/app/outputs/flutter-apk/app-release.apk` — verified valid APK (aapt2: package `com.socsentinel.soc_sentinel`, 48,009,584 bytes / 48.0 MB). Do NOT claim an APK exists until that file is on disk.
- Windows build: not attempted on this Linux VM (needs a Windows machine with Flutter); `scripts/build-windows.sh` is ready. Release notes must say so.

## Windows — released v1.0.3 (2026-12-04, owner-ordered one-off)
- This VM is Linux and cannot run `flutter build windows`. Windows is built on GitHub Actions instead: the `windows` job in `.github/workflows/ci.yml` (windows-latest, Flutter 3.50.1) runs on every push for verification (pub get + analyze + test + build windows --release); `.github/workflows/release-windows.yml` runs on tag push (`v*`) and attaches artifacts per the round-major rule (with the v1.0.3 one-off exception baked in, plus a `workflow_dispatch` `force_attach` override).
- **Packaging — single-file EXE (owner preference, "ترجیحا تک فایل exe"):** `flutter build windows` outputs a folder (exe + DLLs + data), not one file, so the release workflow packages it twice: (1) Inno Setup (`packaging/windows-installer.iss`, compiled with `iscc` — preinstalled on the runner, Chocolatey fallback) turns the Release folder into ONE setup .exe (`soc-sentinel-windows-vX.Y.Z-setup.exe`); (2) PowerShell `Compress-Archive` zips the same Release folder into the portable version (`soc-sentinel-windows-vX.Y.Z-portable.zip` — extract anywhere, run `soc_sentinel.exe`, no install). Both assets must be verified on the release with `gh release view` before reporting success.
- User guide: `docs/WINDOWS.md` (run from release, build from source on Windows 11, packaging, troubleshooting) + README section.
- v2.0.0 is the first round major under the rule — it ships Linux zip + first APK + Windows installer/portable together.

## State as of 2026-12-04 (v1.0.0 — built, release in progress)
- Linux build VERIFIED: `build/linux/x64/release/bundle/soc_sentinel` (24 MB, all 17 data files bundled). Android APK: attempted (see below).
- `flutter analyze`: clean except 3 info-level deprecations (Flutter 3.50 deprecating `material.dart` in favour of `material_ui`, and Radio `groupValue`/`onChanged` — advisory only, migration is a later-version task). `flutter test`: 6/6 pass.

## Build toolchain notes (this VM — system-level, will NOT survive a VM replacement)
- Linux build needs: `ninja-build`, `clang` (Flutter sets `CXX=clang++`), `libgtk-3-dev`. Installed 2026-12-04 via apt (forced IPv4).
- **VM replacement wiped them:** on 2026-12-04 (v1.0.2 release) `flutter build linux` failed — `/usr/include/gtk-3.0` missing; `libgtk-3-dev` was gone while clang/ninja survived. Reinstalled the same day. After ANY VM replacement, re-check `ls /usr/include/gtk-3.0` before a Linux build and reinstall if missing.
- `libgtk-3-dev` was blocked by a libzstd pin: installed `libzstd1` was `1.5.5+dfsg2-2build1.1+hatch2` but `libzstd-dev` requires exactly `1.5.5+dfsg2-2build1.1`. Fix used: `apt-get install --allow-downgrades libzstd1=1.5.5+dfsg2-2build1.1`, then `libgtk-3-dev` installed fine (GTK 3.24.41). Re-apply after any VM replacement.
- **apt mirror fix — replace the FULL URI, not just the host:** `mirror.cogentco.com` is dead; the working mirror is `http://azure.archive.ubuntu.com/ubuntu`. A host-only sed leaves `azure.archive.ubuntu.com/pub/linux/ubuntu`, which has no Release file. Correct rewrite: `s|http://mirror.cogentco.com/pub/linux/ubuntu|http://azure.archive.ubuntu.com/ubuntu|g` in `/etc/apt/sources.list.d/ubuntu.sources`. Always run apt with `-o Acquire::ForceIPv4=true` (IPv6 egress broken) and cap `apt-get update` at 240s.
- Android: Gradle wrapper download over the proxy fails with broken pipe. Workaround (per ~/TOOLS.md): `android/gradle/wrapper/gradle-wrapper.properties` points at `file:///home/hatch/workspace/tmp/gradle-9.5.0-all.zip` (230 MB, keep it — deleting it breaks Android builds). Gradle heap `-Xmx2G` in `android/gradle.properties`.
- `JAVA_TOOL_OPTIONS=-Djava.net.preferIPv4Stack=true` is required (IPv6 egress broken).

## State as of 2026-12-04 (v1.0.0 released)
- Repo: https://github.com/vahidboush/soc-sentinel (public, branch master). Local: `~/workspace/soc-sentinel`.
- Flutter app (Windows/Linux/Android), EN+FA, 15 data files, CI green, Linux build verified, Android build attempted (see release notes for result).
- Branding: **VahidBoush** everywhere (display name). GitHub handle `vahidboush` lowercase in URLs only.
- Goal: goal_582c5ad08917.

## What is next (in order)
1. **v1.0.4 (+0.01):** more simulator scenarios, more heatmap techniques, +4 rules, +2 labs, +10 quiz questions, Detection Rule Playground. Incorporate the deep-research pack when it lands — `~/workspace/research_notes/soc-sentinel-security-world-research-20261204-1515/` (report.md + notes/01–04 were still skeletons on 2026-12-04; check them first). Targets: Chronicle, LogRhythm, ESQL, vishing/smishing, infostealers, API abuse, SSRF, LOLBins, CISA KEV, DetectionLab, Security Onion, Network+, SSCP, CEH, GSEC.
2. **v1.0.4+:** keep expanding one verified piece at a time (more ATT&CK techniques, rules, labs, questions, vectors).
3. **v1.1.0 / v2.0.0 / v3.0.0:** see `docs/ROADMAP.md`. v2.0.0 is the first round major under the new rule — it ships BOTH the Linux zip and the first APK.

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
