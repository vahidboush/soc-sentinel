<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Handover — SOC Sentinel by VahidBoush

## Stack — React Native since v2.0.0 (2026-12-04)

- **v1.0.0–v1.0.3 were Flutter.** The user called the Flutter Android app "افتضاحه" (terrible) and Windows "اصلا خوب نیست" (not good at all), wanted a different language and a different shape, and chose **React Native** (one code, Android + Windows). v2.0.0 is the rebuild: RN CLI 0.85.3 + react-native-windows 0.85.2 (versions must match exactly), TypeScript, React Navigation (tabs + stack), AsyncStorage, Jest + ESLint.
- Layout: `app/` = RN project; `assets/data/` at repo root = shared content source (`app/scripts/sync-data.js` copies into `app/src/data/`); `legacy/flutter-v1/` = the whole Flutter app (moved with `git mv`, NOT deleted) — it still builds the Linux artifact, its `assets` is a symlink to `../../assets`.
- **World-class bar (user, 2026-12-04):** "من یه اپ در سطح جهانی میخواستم" — polished modern coherent design system (not a default-component look), fast startup, smooth virtualised lists, no jank, small APK/installer, offline instant, accurate sourced up-to-date content, proper empty/loading/error states, accessibility, RTL done right, both languages complete on every screen, branding VahidBoush, no tracking, no crashes — test on real Android + Windows builds, not just tsc/Jest. Do a final quality pass before every release and list honestly what still falls short.
- **Samim font (user, 2026-12-04):** Samim (SIL OFL 1.1, صمیم) for ALL Persian text. Files in `app/assets/fonts/` (+ OFL.txt + README.md, source https://github.com/rastikerdar/samim-font v4.0.5). Android linked via `react-native-asset` into `android/app/src/main/assets/fonts/`. Windows: TTFs in `windows/ComSocsentinelSocsentinel/Assets/` + registered in the vcxproj AND the wapproj — re-apply if `windows/` is re-generated. `src/theme.ts` defines `fontFamily.fa`.

## Build & test environment — ALWAYS running (standing order, user 2026-12-04)

"محیط ساخت و تست همیشه ران باشه، معطل نشیم" — no waiting. Keep warm: Node modules installed, Android SDK + Gradle cache warm (`GRADLE_USER_HOME="$HOME/.gradle"`, wrapper zips kept), Flutter legacy toolchain present, CI on every push. `scripts/env-check.sh` verifies the whole toolchain in one command; a scheduled check runs it and reports ONLY on failure. One-command setup:

```bash
export PATH="$HOME/workspace/tools/powershell:$HOME/workspace/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"
export GRADLE_USER_HOME="$HOME/.gradle"
./scripts/env-check.sh   # fix anything FAIL before building
./scripts/test.sh        # tsc + eslint + jest + Metro bundle
./scripts/build-android.sh
./scripts/build-linux.sh
```

## Environment traps on this VM (all real, 2026-12-04)

- **Rotating egress CA (found 2026-12-04):** the proxy MITMs TLS for dl.google.com / maven.google.com and its CA ROTATES — fingerprint changed 60:74:5C… → 9F:37:C1… within ~10 minutes. A one-time keytool import (the 2026-11-24 fix) goes stale and Gradle fails with `PKIX path validation failed: ... signature check failed`. Fix: `scripts/refresh-java-ca.sh` re-imports the CURRENT `/run/hatch/egress-tls/hatch-egress-ca.pem` into both JDK keystores immediately before any JVM build, AND `./gradlew --stop` (a live daemon holds the OLD keystore in memory). `scripts/build-android.sh` does both. Verify with a direct Java fetch (HTTP 200 expected):
  ```java
  // /tmp/TestTls.java — HttpsURLConnection via proxy hatch-egress-proxy:3128
  // to https://dl.google.com/dl/android/maven2/com/android/tools/build/gradle/8.12.0/gradle-8.12.0.pom
  ```
- **Gradle user home (fixed 2026-12-04, v1.0.2):** agents run as root but Java's `user.home` is `/root`, so without `GRADLE_USER_HOME="$HOME/.gradle"` Gradle uses `/root/.gradle` — no proxy config, empty cache — and cannot resolve plugins. `scripts/build-android.sh` exports it (durable, in-repo); `~/.bashrc` sets it too but exec shells do not source it.
- **Gradle wrapper (RN):** repo keeps the https `distributionUrl` (CI needs it). Local fallback zip `~/workspace/tmp/gradle-9.3.1-bin.zip` (137 MB, downloaded 2026-12-04) — point the wrapper at `file:///home/hatch/workspace/tmp/gradle-9.3.1-bin.zip` temporarily if the download ever fails. Never delete it — same for the Flutter zip `~/workspace/tmp/gradle-9.5.0-all.zip`.
- **PowerShell for RNW (2026-12-04):** `@react-native-windows/cli` requires PowerShell at load time (`findPowerShell` runs `where pwsh.exe`). PowerShell 7.5.4 for Linux at `~/workspace/tools/powershell/pwsh` + `~/workspace/bin/where` shim. Both must be on PATH for RNW commands. BUT `app/react-native.config.js` merges the Windows config ONLY on win32, so Linux/Android builds and ubuntu CI need no PowerShell (verified: Metro bundle 1,899,935 bytes with pwsh off PATH). `metro.config.js` (overwritten by RNW) only resolves the windows package path at load — it does not require the CLI.
- **apt / VM replacement:** apt needs `-o Acquire::ForceIPv4=true` (IPv6 egress broken) and the azure mirror — replace the FULL URI `http://mirror.cogentco.com/pub/linux/ubuntu` → `http://azure.archive.ubuntu.com/ubuntu` (host-only sed leaves a broken path). A VM replacement wipes system packages: on 2026-12-04 `libgtk-3-dev` was gone again (the OS-intent replay process restores recorded packages on boot — wait for it, then check `ls /usr/include/gtk-3.0`). `libzstd1` pin: installed `1.5.5+dfsg2-2build1.1+hatch2` vs required `1.5.5+dfsg2-2build1.1` — `apt-get install --allow-downgrades libzstd1=1.5.5+dfsg2-2build1.1`, then `libgtk-3-dev` installs (GTK 3.24.41).
- **IPv6 egress broken:** `JAVA_TOOL_OPTIONS=-Djava.net.preferIPv4Stack=true` everywhere; Gradle heap `-Xmx2G` (do not raise on this VM).

## CI — v1.0.0 was RED, FIXED in v1.0.1 (CI green)
- v1.0.0 CI failed at "Run flutter analyze" (exit 1) with ONLY info-level `deprecated_member_use` notices (12 total); `flutter test` never ran. `flutter analyze` exits 1 on ANY info-level issue — a piped `flutter analyze | tail` hides the real exit code; always check it unpiped.
- Fixed for real in v1.0.1 (CI kept, nothing suppressed): (1) `package:flutter/material.dart` → `package:material_ui/material_ui.dart` — material_ui 1.12.0 IS the official Flutter package (pub.dev, github.com/flutter/packages/tree/main/packages/material_ui); `flutter pub add material_ui`, imports switched in lib/main.dart + lib/academy.dart. (2) Radio `groupValue`/`onChanged` → `RadioGroup<T>` ancestor (quiz in main.dart, case-study quiz + FP detective in academy.dart). (3) `ReorderableListView.onReorder` → `onReorderItem` (newIndex already adjusted — drop the manual `if (newI > oldI) newI--;`).
- After the fix: `flutter analyze` exits 0, "No issues found!", `flutter test` 6/6. v1.0.1 also adds +2 rules (VEC-SSRF-001, VEC-API-001) +4 quiz questions; rules 18, coverage 18, quiz 34.
- release.sh version bump must NEVER clobber non-semver version strings: it now only overwrites `version` when it matches `^\d+\.\d+\.\d+$` (mitre.json keeps `attck_version: "ATT&CK v19 (2026-04-28)"` as its own key; the data test checks it).

## Release policy — Linux AND Android AND Windows attach only on round majors (owner, 2026-12-04, refined same day)
- Linux, the Android APK AND the Windows artifacts (installer .exe + portable zip) are BUILT + verified on EVERY version, but ATTACHED to the GitHub release ONLY on round major versions (2.0.0, 3.0.0, 4.0.0, …). Supersedes the earlier "Linux-only-on-round-majors, APK whenever it exists" rule. See `scripts/release.sh` (header comment) — override once with `FORCE_LINUX=1` / `FORCE_APK=1` / `FORCE_WINDOWS=1` (or `force_attach` in the release workflow). An Android build failure aborts `release.sh`. Every version still gets pushed + tagged + a release with notes.
- v1.0.0 keeps its Linux zip as the first-release exception. v1.0.1 has no Linux asset; its notes now say the next Linux build ships with v2.0.0. The first APK ships with v2.0.0 (v1.0.2 verifies the fixed build but attaches no APK).
- **One-off exception (owner-ordered 2026-12-04): v1.0.3 shipped Windows immediately** ("نسخه ویندوز رو همین الان ریلیز کن") — single-file Inno Setup installer + portable zip attached. The round-major rule still stands for future releases unless the owner changes it again.
- Versioning (owner rule, enforced): steps scale with update size — small fix +0.01, medium +0.05/+0.10, big milestone jumps to the next round number (2.0, 3.0, …). Strictly increasing, never repeat. Jump + reason for every version is recorded in the version log in docs/ROADMAP.md.
- **Release flow since v2.0.0:** `scripts/release.sh <version>` bumps version everywhere, tests, builds Android + legacy Linux locally, commits, tags, pushes. The tag push triggers `.github/workflows/release.yml`, which builds Android + Windows + legacy Linux on GitHub Actions and publishes the release with the artifacts (per the attach rule). Windows is built there — this Linux VM cannot build it. `release-windows.yml` was deleted (superseded by `release.yml`).

## Android — BLOCKED for v1.0.0, FIXED in v1.0.2 (2026-12-04)
- Symptom: `flutter build apk` failed in ~10s: `Plugin [id: 'org.gradle.kotlin.kotlin-dsl', version: '6.5.7'] was not found` — Gradle could not resolve the plugin artifact from the Gradle Central Plugin Repository.
- Ruled out (all wrong turns): network (curl to plugins.gradle.org returns 200; Java + proxy + Hatch CA fetches the POM, HTTP 200); stale daemon (stopped, --no-daemon retried); cached miss (deleted the kotlin-dsl descriptor/files cache, retried — same failure); Gradle distribution (wrapper points at local file:///home/hatch/workspace/tmp/gradle-9.5.0-all.zip, which works).
- **Root cause (found 2026-12-04): Gradle ran with the WRONG user home.** Agents run as root, but Java's `user.home` is `/root`, so Gradle used `/root/.gradle` — which had NO `gradle.properties` (no proxy config) and an empty module cache. The proxy config + warm cache live in `/home/hatch/.gradle` (`~/.bashrc` sets `GRADLE_USER_HOME="$HOME/.gradle"`, but exec shells do not source `~/.bashrc`). Every earlier "fix" inspected the wrong cache (`/home/hatch/.gradle`) while Gradle read `/root/.gradle`. Proof: the Gradle log said `Initialized native services in: /root/.gradle/native`; `/root/.gradle/gradle.properties` did not exist; the marker POM for kotlin-dsl 6.5.7 (which depends on `org.gradle.kotlin:gradle-kotlin-dsl-plugins:6.5.7`, already cached under `/home/hatch/.gradle`) curls HTTP 200.
- **Fix:** `scripts/build-android.sh` now exports `GRADLE_USER_HOME="$HOME/.gradle"` before invoking Flutter (durable, in-repo — survives VM replacement); `~/.gradle/gradle.properties` was also copied to `/root/.gradle/gradle.properties` as belt-and-braces (system-level, will NOT survive a VM replacement). Stale daemons stopped first. After the fix `flutter build apk --release --obfuscate --split-debug-info` produced `build/app/outputs/flutter-apk/app-release.apk` — verified valid APK (aapt2: package `com.socsentinel.soc_sentinel`, 48,009,584 bytes / 48.0 MB). Do NOT claim an APK exists until that file is on disk.

## Windows — released v1.0.3 (Flutter, 2026-12-04, owner-ordered one-off)
- This VM is Linux and cannot build Windows. Windows is built on GitHub Actions: the `windows` job in `.github/workflows/ci.yml` (windows-2022, `npx react-native run-windows --release --no-packager --no-launch`) runs on every push for verification; `.github/workflows/release.yml` runs on tag push (`v*`) and attaches artifacts per the round-major rule (plus a `workflow_dispatch` `force_attach` override).
- **Packaging — single-file EXE (owner preference, "ترجیحا تک فایل exe"):** the Windows build outputs a folder (exe + DLLs + bundle), not one file, so the release workflow packages it twice: (1) Inno Setup (`packaging/windows-installer.iss`, compiled with `iscc` — preinstalled on the runner, Chocolatey fallback) turns the Release folder into ONE setup .exe (`soc-sentinel-windows-vX.Y.Z-setup.exe`); (2) PowerShell `Compress-Archive` zips the same Release folder into the portable version (`soc-sentinel-windows-vX.Y.Z-portable.zip` — extract anywhere, run `ComSocsentinelSocsentinel.exe`, no install). The RNW exe is `ComSocsentinelSocsentinel.exe` (project name). Both assets must be verified on the release with `gh release view` before reporting success.
- **Windows SDK pin (found 2026-12-04, CI windows job failed with MSB8036):** react-native-windows 0.85 pins Windows SDK **10.0.22621.0** (`Microsoft.ReactNative.WindowsSdk.Default.props`, forced for New Architecture projects). `windows-latest` is now Windows Server 2025 (VS 2026) and ships ONLY SDK 10.0.26100.0 — the build fails with "The Windows SDK version 10.0.22621.0 was not found". Fix: the Windows jobs run on **`windows-2022`**, which ships 10.0.22621.0 (plus 10.0.26100.0). Do NOT "fix" it by retargeting to 10.0.26100.0 (deviates from RNW's pinned SDK) or by installing the SDK on the runner (slow, per-run download).
- **AsyncStorage / WinAppSDK check (found 2026-12-04, CI windows job failed):** WinAppSDK 1.8 added a build check (`WindowsAppSDKVerifyTransitiveDependencies`) that reads each project's `packages.config` and errors if any WinAppSDK sub-package from the nuspec is missing from it. It is a FALSE POSITIVE for `@react-native-async-storage/async-storage` (2.x/3.x — upgrading to 3.1.1 does NOT fix it): its Windows project (authored for RNW 0.74) still ships a `packages.config` listing only `Microsoft.Windows.CppWinRT`, while its WinAppSDK reference comes via PackageReference through the RNW property sheets (`Uwp.CppLib.targets`). The reference EXISTS, just not in `packages.config`, so the check fails the Release build with "No references were found for these Windows App SDK transitive dependencies ... [ReactNativeAsyncStorage.vcxproj]". Fix (documented by Microsoft in the targets file itself): `app/Directory.Build.props` sets `WindowsAppSDKVerifyTransitiveDependencies=false` — MSBuild auto-imports the nearest Directory.Build.props walking up from each project directory, so this covers the autolinked libraries in node_modules. Do NOT "fix" it by editing node_modules (regenerated on every `npm ci`) or by downgrading WinAppSDK (RNW 0.85 targets 1.8).
- User guide: `docs/WINDOWS.md` (run from release, build from source on Windows 11, packaging, troubleshooting) + README section.
- v2.0.0 is the first round major under the rule — it ships Linux zip + first APK + Windows installer/portable together.

## State as of 2026-12-04 (v2.0.0 — rebuild in progress)
- Repo: https://github.com/vahidboush/soc-sentinel (public, branch master). Local: `~/workspace/soc-sentinel`. HEAD before rebuild: `17d7e8c` (v1.0.3). Rebuild work (app/, legacy move, data bumps, docs, scripts, workflows) uncommitted — verify with `git status` before release.
- RN app: `tsc --noEmit` exit 0, ESLint 0 errors, Jest 13/13, Metro bundle (Android, dev false) 1,899,935 bytes / 19 assets. Android release APK build in progress locally (Gradle 9.3.1, first build — dependency download + Hermes compile take 10–20 min on this VM). Windows + Linux built on GitHub Actions.
- Branding: **VahidBoush** everywhere (display name). GitHub handle `vahidboush` lowercase in URLs only.
- Goal: goal_582c5ad08917.

## What is next (in order)
1. **Finish v2.0.0:** Android APK verified on disk (aapt2: `com.socsentinel.soc_sentinel`, versionName 2.0.0) → legacy Linux build (needs `libgtk-3-dev` — see env traps) → `./scripts/release.sh 2.0.0` → watch `release.yml` (Windows job) → verify all 4 assets on the release with `gh release view` → report to the user (Persian) + announce via @Socsiembot_bot.
2. **v2.0.1+:** keep expanding one verified piece at a time (more ATT&CK techniques, rules, labs, questions, vectors; Detection Rule Playground; Log Detective). Incorporate the deep-research pack — `~/workspace/research_notes/soc-sentinel-security-world-research-20261204-1515/` (report.md + notes/01–04). Targets: Chronicle, LogRhythm, ESQL, vishing/smishing, infostealers, API abuse, SSRF, LOLBins, CISA KEV, DetectionLab, Security Onion, Network+, SSCP, CEH, GSEC.
3. **v3.0.0:** next round major — ships Linux + APK + Windows together again. See `docs/ROADMAP.md`.

## How to pick up work
1. Read `PROMPT.md`, `AGENTS.md` (rules, branding, anti-theft, versioning) and this file.
2. `./scripts/env-check.sh` — fix any FAIL first. Then `./scripts/test.sh` — all green before touching anything.
3. Make the change (data first, UI second), add/extend tests, run `./scripts/test.sh` + `./scripts/build-android.sh` + `./scripts/build-linux.sh`.
4. Bump version per the rule (small +0.01…), update branding + package.json + legacy branding + all data `build_id`s together via `scripts/release.sh <version>`, push, tag — the release workflow publishes. Verify the GitHub release exists with `gh release view`.
5. Update this file + ROADMAP with what changed and what is next.

## Do-not-break list
- Never remove VahidBoush branding/watermark; never add tracking/phone-home/kill-switch.
- Never mark a branch complete while untested/unfinished. Never repeat a version number.
- Never commit secrets. Never run real malware outside a sandbox VM.
- Never force-push. Never overwrite PROMPT.md — update it.
- Never delete a release, a wrapper zip (`~/workspace/tmp/gradle-9.3.1-bin.zip`, `~/workspace/tmp/gradle-9.5.0-all.zip`), or the legacy Flutter app.
