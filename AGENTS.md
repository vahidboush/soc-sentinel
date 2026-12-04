<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# AGENTS.md — SOC Sentinel by VahidBoush

Operating manual for agents (and humans — see CONTRIBUTING.md) working in this repo.

## Identity — do not change

- App: **SOC Sentinel by VahidBoush**. Owner/author display name: **VahidBoush** (capital V and B). GitHub handle is lowercase `vahidboush` in URLs only. Chat nickname `vahidbosh` is NOT the branding.
- Repo: `vahidboush/soc-sentinel`, branch `master`, public. Build ID format: `SOCS-<version>-VahidBoush`.
- Single source of truth: `lib/branding.dart`. Every screen, data file, doc and release note must use it.

## Anti-theft — keep intact

- Branding in splash/about/footer, code headers, README, release notes.
- `owner: VahidBoush` + `build_id` watermark in EVERY `assets/data/*.json`; `lib/data_loader.dart` verifies them and shows a warning on mismatch.
- Release builds: `--obfuscate --split-debug-info` where supported (Android; try Linux/Windows, fall back gracefully — see `scripts/release.sh`).
- Copyright header in all source files and docs. No hard-coded secrets anywhere.
- **Never add phone-home, tracking, analytics or a remote kill-switch.** Ownership marking only.

## Build / test / release (every version, no exceptions)

```bash
export PATH="$HOME/workspace/tools/flutter/bin:$HOME/workspace/tools/java-17/bin:$PATH"
export JAVA_HOME="$HOME/workspace/tools/java-17"
export ANDROID_HOME="$HOME/Android/sdk"
export JAVA_TOOL_OPTIONS="-Djava.net.preferIPv4Stack=true"   # IPv6 egress is broken; see ~/TOOLS.md
flutter pub get && flutter analyze && flutter test
./scripts/build-linux.sh        # must pass
./scripts/build-android.sh      # attempt; long Gradle first run is normal
./scripts/release.sh <version>  # bumps version, tags, creates GitHub release
```

- `flutter analyze`: exits 1 on ANY info-level issue — always verify the REAL exit code (run without a pipe). Fix deprecations for real; never delete CI and never suppress a lint repo-wide to get green. (v1.0.0 CI was red on 12 info-only deprecations; fixed in v1.0.1 by migrating to `material_ui`, `RadioGroup`, `onReorderItem` — see docs/HANDOVER.md.)
- Do not mark any branch complete while any part is untested or unfinished.
- Release policy (owner, 2026-12-04, refined same day): the Linux bundle, the Android APK AND the Windows artifacts (Inno Setup installer .exe + portable zip) are BUILT and verified on EVERY version, but ATTACHED to the GitHub release ONLY on round major versions (2.0.0, 3.0.0, 4.0.0, …). Override once with `FORCE_LINUX=1` / `FORCE_APK=1` / `FORCE_WINDOWS=1`. Every version still gets pushed + tagged + a GitHub release with notes. v1.0.0 keeps its Linux zip as the first-release exception; the first APK ships with v2.0.0. **One-off exception, owner-ordered 2026-12-04: v1.0.3 shipped Windows immediately ("نسخه ویندوز رو همین الان ریلیز کن") — installer + portable attached; the round-major rule still stands for future releases.**
- **Windows build — GitHub Actions only (2026-12-04):** this VM is Linux and cannot build Windows. The Windows job in `.github/workflows/ci.yml` (windows-latest, Flutter 3.50.1) runs on every push for verification; `.github/workflows/release-windows.yml` builds on tag push and attaches the installer + portable zip per the rule above. Packaging: Inno Setup (`packaging/windows-installer.iss`, `iscc`) for the single setup .exe; PowerShell `Compress-Archive` for the portable zip. Never claim a Windows artifact exists until it is on the release (check with `gh release view`). See `docs/WINDOWS.md`.
- **Android build — GRADLE_USER_HOME (fixed 2026-12-04):** agents on this VM run as root but Java's `user.home` is `/root`, so without `GRADLE_USER_HOME` Gradle uses `/root/.gradle` — no proxy config, empty cache — and cannot resolve the `kotlin-dsl` plugin (6.5.7) from plugins.gradle.org. `scripts/build-android.sh` exports `GRADLE_USER_HOME="$HOME/.gradle"` (which holds the proxy config + warm cache); `~/.bashrc` sets it too but exec shells do not source it. The same `gradle.properties` is also copied to `/root/.gradle/gradle.properties` (system-level, will NOT survive a VM replacement — the script export is the durable fix). Never delete `~/workspace/tmp/gradle-9.5.0-all.zip` (Gradle distribution for the wrapper).
- Versioning (owner rule, enforced): version steps scale with the size of the update — small fix +0.01, medium +0.05/+0.10, big milestone jumps to the next round number (2.0, 3.0, …). Strictly increasing, never repeat. Record the jump + reason for each version in docs/ROADMAP.md (version log).
- Versioning: small +0.01, medium +0.05/+0.10, milestones to round numbers, strictly increasing, never repeat. Update `lib/branding.dart` (version/buildId), `pubspec.yaml`, and every data file's `version`/`build_id` together — `scripts/release.sh` does this; verify with `flutter test`.

## The Infinite Law (قانون بی‌نهایت) — outranks any "done" state

Infinite development, infinite production, infinite education, real-time collection of the whole up-to-date world — forever. Concrete loop, every version:
1. **Check sources** — MITRE ATT&CK, NIST, CISA KEV, DBIR/IBM reports, SIEM/vendor docs, exam providers, CVE feeds.
2. **Verify** each change against its authoritative source; never teach an outdated version as current.
3. **Teach** it in EN+FA (data JSON first, UI second).
4. **Test** — `flutter analyze` + `flutter test` + build; fix before release.
5. **Release** — bump version, push, GitHub release with notes.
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
- Bilingual: every user-visible string EN + FA. FA is RTL — test the toggle.
- Offline-first: the app makes no network calls. All content is bundled. Never add a feature that requires the internet to show core content.
- Red-team content is defensive/educational only, with the ethics + safe-lab notes in `data/redteam.json` shown in-app. Never add offensive tooling for attacking real systems.

## Where things live

- `lib/` — Flutter app (`main.dart`, `branding.dart`, `i18n.dart`, `data_loader.dart`)
- `assets/data/*.json` — all content (lessons, branches, vectors, rules, labs, quizzes, exams, glossary, logs, tools, platforms, framework, coverage, case studies, solutions, academy)
- `docs/` — architecture, sources, roadmap, testing, labs, exams, tools, intrusion vectors, handover, academy, case studies, solutions, windows guide
- `packaging/` — Inno Setup installer script for Windows releases
- `docs/IDEAS.md` — invented features (owner: Muse, parent agent). Keep inventing: add ideas there, ship the good ones, move them to ROADMAP. Ideas shipped in v1: SOC Simulator, ATT&CK Heatmap, offline-first, dark SOC-console UI. Designed for later: Rule Playground, Log Detective, skill tree/XP, Daily Threat Briefing.
- `scripts/` — build/test/release/sync-check
- `.github/workflows/ci.yml` — analyze + test on every push
