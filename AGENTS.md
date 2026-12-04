<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# AGENTS.md — SOC Sentinel by VahidBoush

Operating manual for agents (and humans — see CONTRIBUTING.md) working in this repo.

## Identity — do not change

- App: **SOC Sentinel by VahidBoush**. Owner/author display name: **VahidBoush** (capital V and B). GitHub handle is lowercase `vahidboush` in URLs only. Chat nickname `vahidbosh` is NOT the branding.
- Repo: `vahidboush/soc-sentinel`, branch `master`, public. Build ID format: `SOCS-<version>-VahidBoush`.
- Single source of truth: `app/src/branding.ts` (version + buildId). Every screen, data file, doc and release note must use it. The legacy Flutter app has its own `legacy/flutter-v1/lib/branding.dart` — keep it in sync on releases.

## Stack — React Native since v2.0.0 (2026-12-04)

- **React Native CLI (not Expo — native Windows support needed) + TypeScript**, single codebase: Android + Windows via **react-native-windows** (RNW version must match RN exactly: RN 0.85.3 + RNW 0.85.2 in v2.0.0; React 19.2.3, Node 24).
- Layout: `app/` = RN project (`package.json`, `android/`, `windows/`, `src/`); `assets/data/` at repo root is the shared content source — `app/scripts/sync-data.js` copies it into `app/src/data/` (watermark-verified: owner VahidBoush + build_id starting `SOCS-`).
- **Flutter is legacy since v2.0.0:** the whole Flutter app (v1.0.0–v1.0.3) lives in `legacy/flutter-v1/` (moved with `git mv`, NOT deleted, no releases deleted). It still builds the Linux artifact. Its `assets` is a symlink to `../../assets` (shared data). Its branding (`lib/branding.dart`, `pubspec.yaml`) is bumped by `scripts/release.sh` on every release.
- **Why the rebuild (user, 2026-12-04):** the Flutter Android app was "افتضاحه" (terrible) and Windows "اصلا خوب نیست" (not good at all). The user chose React Native (one code, Android + Windows) and wants a **world-class app** ("من یه اپ در سطح جهانی میخواستم") — see the quality bar below.
- **Samim font (user, 2026-12-04):** Samim (SIL OFL 1.1, صمیم) is the font for ALL Persian text — UI, lessons, glossary, quizzes. Files in `app/assets/fonts/` (Samim.ttf, Samim-Bold.ttf, Samim-Medium.ttf + OFL.txt + README.md with source + licence). Android: linked via `react-native-asset` into `android/app/src/main/assets/fonts/`. Windows: TTFs copied to `windows/ComSocsentinelSocsentinel/Assets/` and registered in the vcxproj AND the wapproj — if `windows/` is ever re-generated, re-apply this wiring. `src/theme.ts` defines `fontFamily.fa`. English/Latin keeps a clean Latin font; technique names/IDs stay Latin script.

## World-class quality bar (user, 2026-12-04) — the standard for v2.0.0+

- Design: polished, modern, coherent design system (spacing, typography with Samim for FA, colour, icons) — not a default-component look. Every screen designed, not assembled. No clipped text, no overflow, no placeholder screens.
- Performance: fast startup, smooth lists (virtualised), no jank, small APK/installer, offline instant.
- Content quality: accurate, sourced, up-to-date (ATT&CK v19, NIST Rev 3, KEV).
- Craft: proper empty states, loading states, error states, accessibility (font scaling, contrast), RTL done right, both languages complete on every screen.
- Trust: branding VahidBoush, no tracking, no crashes — test on real Android + Windows builds, not just tsc/Jest.
- Before releasing, do a final quality pass against this bar and list honestly anything that still falls short — do not ship and call it world-class if it is not.

## Build / test / release (every version, no exceptions)

```bash
export PATH="$HOME/workspace/tools/powershell:$HOME/workspace/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"   # IPv6 egress is broken; see ~/TOOLS.md
export GRADLE_USER_HOME="$HOME/.gradle"                      # see below
./scripts/env-check.sh      # environment warm? fix first, build second
./scripts/test.sh           # JSON + sync-data + tsc + eslint + jest + Metro bundle
./scripts/build-android.sh  # release APK, verified with aapt2
./scripts/build-linux.sh    # legacy Flutter Linux build
./scripts/release.sh <version>  # bumps version, tests, builds, commits, tags, pushes
# The tag push triggers .github/workflows/release.yml: builds Android +
# Windows + legacy Linux on GitHub Actions and publishes the release.
```

- Verification gates (all exit 0, unpiped): `npx tsc --noEmit`, `npx eslint src __tests__ --max-warnings 25`, `npx jest`, Metro bundle (Android, dev false). Android APK verified on disk with aapt2 (`package: name='com.socsentinel.soc_sentinel' versionName='<version>'`). Windows verified green on GitHub Actions windows-latest. Legacy Linux build must pass (`flutter analyze` + `flutter test` + `flutter build linux` in `legacy/flutter-v1/`).
- Do not mark any branch complete while any part is untested or unfinished.
- Release policy (owner, 2026-12-04, refined same day): the Linux bundle, the Android APK AND the Windows artifacts (Inno Setup installer .exe + portable zip) are BUILT and verified on EVERY version, but ATTACHED to the GitHub release ONLY on round major versions (2.0.0, 3.0.0, 4.0.0, …). Override once with `FORCE_LINUX=1` / `FORCE_APK=1` / `FORCE_WINDOWS=1` (or `force_attach` in the release workflow). Every version still gets pushed + tagged + a GitHub release with notes. v1.0.0 keeps its Linux zip as the first-release exception; the first APK ships with v2.0.0. **One-off exception, owner-ordered 2026-12-04: v1.0.3 shipped Windows immediately ("نسخه ویندوز رو همین الان ریلیز کن") — installer + portable attached; the round-major rule still stands for future releases.**
- **Windows build — GitHub Actions only (2026-12-04):** this VM is Linux and cannot build Windows. The Windows job in `.github/workflows/ci.yml` (windows-latest, `npx react-native run-windows --release --no-packager --no-launch`) runs on every push for verification; `.github/workflows/release.yml` builds on tag push and attaches the installer + portable zip per the rule above. Packaging: Inno Setup (`packaging/windows-installer.iss`, `iscc`, takes /DAppVersion /DBuildDir /DOutDir /DAppExe) for the single setup .exe; PowerShell `Compress-Archive` for the portable zip. The RNW exe is `ComSocsentinelSocsentinel.exe` (project name — ugly but functional; Start menu shortcut still says "SOC Sentinel"). Never claim a Windows artifact exists until it is on the release (check with `gh release view`). See `docs/WINDOWS.md`.
- **Windows build — AsyncStorage / WinAppSDK check (found 2026-12-04):** WinAppSDK 1.8 errors "No references were found for these Windows App SDK transitive dependencies ... [ReactNativeAsyncStorage.vcxproj]" — a false positive: AsyncStorage's Windows project ships a `packages.config` with only CppWinRT while its WinAppSDK reference comes via PackageReference through RNW property sheets. Suppressed in `app/Directory.Build.props` (`WindowsAppSDKVerifyTransitiveDependencies=false`, the escape hatch Microsoft documents in the targets file). Do NOT edit node_modules or downgrade WinAppSDK to "fix" it.
- **Windows build — SDK override (found 2026-12-04):** RNW 0.85 pins SDK 10.0.22621.0 but windows-latest ships only 10.0.26100.0 (MSB8036); `app/Directory.Build.props` overrides `WindowsTargetPlatformVersion` + `TargetPlatformVersion` to 10.0.26100.0. windows-2022 is NOT an alternative (VS 2022 v17; RNW 0.85.2 needs VS 18.6.0+). Do NOT retarget to `10.0` (the NewArch bump forces it back to 10.0.22621.0) or install the SDK on the runner.
- **Android build — GRADLE_USER_HOME (fixed 2026-12-04):** agents on this VM run as root but Java's `user.home` is `/root`, so without `GRADLE_USER_HOME` Gradle uses `/root/.gradle` — no proxy config, empty cache — and cannot resolve plugins from plugins.gradle.org. `scripts/build-android.sh` exports `GRADLE_USER_HOME="$HOME/.gradle"` (which holds the proxy config + warm cache); `~/.bashrc` sets it too but exec shells do not source it. Never delete `~/workspace/tmp/gradle-9.3.1-bin.zip` (Gradle 9.3.1 distribution, fallback seed) or `~/workspace/tmp/gradle-9.5.0-all.zip` (Flutter wrapper).
- **Gradle TLS / rotating CA (found 2026-12-04):** the egress proxy MITMs TLS for dl.google.com / maven.google.com and its CA ROTATES (fingerprint changed 60:74:5C… → 9F:37:C1… within ~10 minutes). A one-time keytool import goes stale. `scripts/refresh-java-ca.sh` re-imports the CURRENT CA into both JDK keystores — run it immediately before any JVM build — AND `./gradlew --stop` afterwards, because a live Gradle daemon holds the OLD keystore in memory and keeps failing with `PKIX path validation failed: ... signature check failed`. `scripts/build-android.sh` does both. If a build still fails with PKIX, refresh + stop the daemon + retry once. Verify with the Java test fetch in `docs/HANDOVER.md`.
- **PowerShell for RNW tooling (2026-12-04):** `react-native-windows` CLI requires PowerShell at load time. PowerShell 7.5.4 for Linux lives at `~/workspace/tools/powershell/pwsh` + a `~/workspace/bin/where` shim emulating Windows `where` for `pwsh.exe`. Both must be on PATH for RNW commands (`init-windows`, Windows Metro bundling). `app/react-native.config.js` merges the Windows config ONLY on win32, so Linux/Android builds and CI on ubuntu need no PowerShell. Metro config (`metro.config.js`) was overwritten by RNW — it does not require the Windows CLI at load, only resolves its path.
- Versioning (owner rule, enforced): version steps scale with the size of the update — small fix +0.01, medium +0.05/+0.10, big milestone jumps to the next round number (2.0, 3.0, …). Strictly increasing, never repeat. Record the jump + reason for each version in docs/ROADMAP.md (version log).
- Versioning: small +0.01, medium +0.05/+0.10, milestones to round numbers, strictly increasing, never repeat. Update `app/src/branding.ts` (version/buildId), `app/package.json`, `legacy/flutter-v1/lib/branding.dart` + `pubspec.yaml`, and every data file's `version`/`build_id` together — `scripts/release.sh` does this (data via `scripts/bump-data-version.mjs`, which only overwrites `version` when it matches `^\d+\.\d+\.\d+$` — mitre.json keeps `attck_version: "ATT&CK v19 (2026-04-28)"`); verify with `npx jest`.

## Build & test environment — ALWAYS running (standing order, user 2026-12-04)

"محیط ساخت و تست همیشه ران باشه، معطل نشیم" — the build & test environment must ALWAYS be running, no waiting. This rule outranks convenience:

1. Keep the environment warm and ready at all times: Node modules installed, Android SDK + Gradle cache warm (`GRADLE_USER_HOME="$HOME/.gradle"`, wrapper zips kept), Flutter legacy toolchain present, CI workflows on every push (RN: tsc/lint/Jest + Metro bundle + Android APK job; Windows job on windows-latest; legacy Linux job).
2. Keep-warm check: `scripts/env-check.sh` verifies the whole toolchain in one command (node, npm, java, Android SDK, Gradle wrapper zips, proxy config, PowerShell, `where` shim, Flutter legacy, libgtk-3-dev, npm reachability, node_modules, Samim font assets). A scheduled check runs it and reports ONLY on failure — a cold/broken environment is caught before a build is needed, never during one.
3. One-command setup + keep-warm check are documented in `docs/HANDOVER.md` so any future agent can rebuild/test immediately with zero setup waiting.
4. Never let a build wait on a cold install, a missing SDK, or a dead daemon — fix the environment first, then build.

## Anti-theft — keep intact

- Branding in splash/about/footer, code headers, README, release notes.
- `owner: VahidBoush` + `build_id` watermark in EVERY `assets/data/*.json`; `app/src/data.ts` verifies them and throws on mismatch.
- Release builds: `--obfuscate --split-debug-info` where supported (Android; try Linux/Windows, fall back gracefully — see `scripts/release.sh`).
- Copyright header in all source files and docs. No hard-coded secrets anywhere.
- **Never add phone-home, tracking, analytics or a remote kill-switch.** Ownership marking only.

## The Infinite Law (قانون بی‌نهایت) — outranks any "done" state

Infinite development, infinite production, infinite education, real-time collection of the whole up-to-date world — forever. Concrete loop, every version:
1. **Check sources** — MITRE ATT&CK, NIST, CISA KEV, DBIR/IBM reports, SIEM/vendor docs, exam providers, CVE feeds.
2. **Verify** each change against its authoritative source; never teach an outdated version as current.
3. **Teach** it in EN+FA (data JSON first, UI second).
4. **Test** — `tsc` + `eslint` + `jest` + Metro bundle + Android APK + Windows CI + legacy Linux build; fix before release.
5. **Release** — bump version, push, tag (release workflow publishes with notes).
6. **Repeat** — if a version looks complete, the next version starts from what changed in the world since.

## Current versions — teach these first
- MITRE ATT&CK **v19** (28 Apr 2026): 15 tactics. Defense Evasion retired → Stealth (TA0005) + Defense Impairment (TA0112); old T1562 remaps to T1685. v18 (14 tactics) only as labelled history.
- NIST SP 800-61 **Rev 3** (Apr 2025, CSF-2.0-aligned); Rev 2 withdrawn 3 Apr 2025. NIST CSF 2.0: 6 functions, 22 categories, 106 subcategories.
- Always re-check prices, exam fees and KEV counts live before publishing them — they change frequently.

## Rules that never change
- Full audit every 3 versions (full battery + re-verification + fixing regressions).
- Keep ALL releases forever. Never delete a release.
- Health and essential functions first, then features, then polish.

## Content rules

- Authoritative sources only (MITRE, NIST, CISA, SANS, vendor docs). Cite in `docs/DATA-SOURCES.md` with last-checked date.
- Sample/anonymised logs only. No real customer data, no real credentials, no live IOCs presented as current.
- Every detection rule needs: ATT&CK technique + log source + severity + response path (`data/detection_coverage.json`).
- Every tool needs: purpose + platform + official HTTPS link (`data/tools.json`).
- Bilingual: every user-visible string EN + FA. FA is RTL — test the toggle. Samim for all FA text.
- Offline-first: the app makes no network calls. All content is bundled. Never add a feature that requires the internet to show core content.
- Red-team content is defensive/educational only, with the ethics + safe-lab notes in `data/redteam.json` shown in-app. Never add offensive tooling for attacking real systems.

## Where things live

- `app/` — React Native app (`src/branding.ts`, `src/theme.ts`, `src/i18n.ts`, `src/data.ts`, `src/store.tsx`, `src/navigation.tsx`, `src/screens/`, `src/components/`; `scripts/sync-data.js`; `android/`; `windows/`)
- `app/assets/fonts/` — Samim font files + OFL licence + README
- `assets/data/*.json` — all content (lessons, branches, vectors, rules, labs, quizzes, exams, glossary, logs, tools, platforms, framework, coverage, case studies, solutions, academy)
- `legacy/flutter-v1/` — the Flutter app v1.0.0–v1.0.3 (Linux artifact source; `assets` symlink → `../../assets`)
- `docs/` — architecture, sources, roadmap, testing, labs, exams, tools, intrusion vectors, handover, academy, case studies, solutions, windows guide
- `packaging/` — Inno Setup installer script for Windows releases
- `docs/IDEAS.md` — invented features (owner: Muse, parent agent). Keep inventing: add ideas there, ship the good ones, move them to ROADMAP. Ideas shipped in v1: SOC Simulator, ATT&CK Heatmap, offline-first, dark SOC-console UI. Designed for later: Rule Playground, Log Detective, skill tree/XP, Daily Threat Briefing.
- `scripts/` — build/test/release/sync-check/env-check/refresh-java-ca/bump-data-version
- `.github/workflows/ci.yml` — tsc + lint + Jest + Metro bundle + Android APK + Windows RNW + legacy Linux on every push
- `.github/workflows/release.yml` — builds all three platforms on tag push, publishes per the round-major attach rule
