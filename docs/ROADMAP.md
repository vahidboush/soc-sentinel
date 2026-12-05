<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Roadmap — build to infinity

## The Infinite Law (قانون بی‌نهایت)
Infinite development, infinite production, infinite education, real-time collection of the whole up-to-date world — forever. This law outranks any "done" state. Loop, every version: **check sources** (MITRE ATT&CK, NIST, CISA KEV, DBIR/IBM, SIEM/vendor docs, exam providers, CVEs) → **verify** against the authoritative source → **teach** in EN+FA → **test** → **release** → **repeat**. Never teach outdated versions as current (ATT&CK v19, NIST SP 800-61 Rev 3 — see AGENTS.md).

Versioning (binding): small +0.01, medium +0.05/+0.10, milestones to round numbers, strictly increasing, never repeat. Every version: debug + test before release. Nothing is marked complete while any part is untested or unfinished.

## v1.0.0 — DONE (2026-12-04)
18 branches, 16 intrusion vectors, 14 ATT&CK tactics, NIST CSF 2.0 spine, 24 lessons / 6 phases, 48 glossary terms, 30 quiz questions, 16 detection rules (all mapped to ATT&CK + log source + severity + response), 14 labs, 8 exams, 7 log formats, 4 platforms, 26 tools. Windows/Linux/Android Flutter app, EN+FA, VahidBoush branding + anti-theft, CI, scripts, handover docs.

## v1.0.1 — DONE (2026-12-04)
+2 detection rules (VEC-SSRF-001, VEC-API-001) with coverage mapping, +4 quiz questions (SSRF, 3-2-1 backups, ATT&CK v19 split, NIST Rev 3). **CI fix:** `flutter analyze` now exits 0 — migrated to `package:material_ui` 1.12.0 (official Flutter package), Radio → `RadioGroup`, `onReorder` → `onReorderItem` (see docs/HANDOVER.md). **SOC study-guide merge (@Socsiembot_bot):** official SEMATEC 6-phase course names + guide-chapter map in lessons.json; +16 glossary terms (66 total), +7 cheat sheets (12 total), +6 quiz questions from the guide's final exam (40 total). **Release policy (owner, refined same day):** Linux binary attached ONLY on round major versions (2.0.0, 3.0.0, …) — v1.0.1 has no Linux asset; next Linux zip ships with v2.0.0. Linux is still built + tested locally every version. Tests + Linux build re-verified before release.

## Version log (jump + reason — owner rule: steps scale with update size)
| Version | Jump | Reason |
|---|---|---|
| v1.0.0 | 1.0.0 — first release | Full v1 academy app: 18 branches, 20 vectors, ATT&CK v19, 24 lessons, 20 cases, 10 solutions, simulator, heatmap, 100 ideas. |
| v1.0.1 | +0.01 — small fix | CI fix (analyze exit 0) + study-guide merge + 2 rules + 4 quiz questions. |
| v1.0.2 | +0.01 — small fix | Android build unblocked (GRADLE_USER_HOME fix, APK verified on disk) + attach rule: Linux AND APK only on round majors (first APK v2.0.0). |
| v1.0.3 | +0.01 — small fix | Windows released immediately at the owner's order (one-off exception to the round-major rule): GitHub Actions Windows job + release workflow, single-file Inno Setup installer + portable zip attached. |
| v2.0.0 | **+1.0.0 — milestone (round major)** | **Complete rebuild in React Native** (user: Flutter Android "افتضاحه", Windows "اصلا خوب نیست"; chose React Native, one code Android + Windows). All-new design system, new navigation, Samim font for all FA text, same content + everything from v1 (18 branches, 20 vectors, ATT&CK v19, 24 lessons, 20 cases, 10 solutions, 66 glossary, 40 quizzes, 18 rules, 16 labs, 12 exams, 12 cheat sheets, Academy/SOC 100, simulator, heatmap, flashcards, health score). Flutter moved to `legacy/flutter-v1/` (still ships the Linux artifact). **First release with Linux zip + first APK + Windows installer/portable together.** |
| v2.1.0 | +0.10 — medium | Owner review of v2.0.0 (2026-12-05): Windows TLS fix (self-contained WinAppSDK) + Windows blank-white first-screen fix (App.windows.tsx + navigation.windows.tsx, non-blank screenshot check) + Android UI overhaul. Windows + APK attached (owner-review exception), no Linux. Pause again after for owner re-check. (v2.0.1 was planned but superseded before release; never released.) |

## v1.0.2 — DONE (2026-12-04)
**Android build UNBLOCKED** (see docs/HANDOVER.md): root cause was Gradle running with the wrong user home (`/root/.gradle`, no proxy config) — `scripts/build-android.sh` now exports `GRADLE_USER_HOME="$HOME/.gradle"`. `flutter build apk --release --obfuscate --split-debug-info` verified, APK on disk. **Release policy (owner, refined same day):** Linux AND Android artifacts attach ONLY on round major versions (2.0.0, 3.0.0, …) — v1.0.2 attaches neither; first APK ships with v2.0.0. Both are still built + verified locally every version; `FORCE_LINUX=1` / `FORCE_APK=1` override once.

## v1.0.3 — DONE (2026-12-04)
**Windows released immediately at the owner's order** (one-off exception to the round-major rule — the rule still stands for future releases). GitHub Actions `windows` job in `.github/workflows/ci.yml` verifies the Windows build on every push; `.github/workflows/release-windows.yml` builds on tag push and attaches two assets: single-file Inno Setup installer (`soc-sentinel-windows-v1.0.3-setup.exe`, owner's preference "ترجیحا تک فایل exe") + portable zip (`soc-sentinel-windows-v1.0.3-portable.zip`, owner's "پرتابلشم بذار"). User guide in `docs/WINDOWS.md`. No Linux/APK asset on v1.0.3 (round-major rule).

## v2.0.0 — DONE (2026-12-04, round major)
**Complete rebuild in React Native** (RN 0.85.3 + react-native-windows 0.85.2, TypeScript). Completely new design (dark SOC-console theme redone, fresh palette and cards, new navigation: Home/Learn/Academy/Practice/Settings), **Samim font for all Persian text**, same content as v1 plus everything carried over (Academy, SOC Simulator, ATT&CK heatmap, flashcards, health score, cheat sheets, case studies, search, bookmarks/notes, progress tracking). Flutter moved to `legacy/flutter-v1/` and still ships the Linux artifact. **First release with Linux zip + first APK + Windows installer/portable together.** CI rewritten for RN (tsc + lint + Jest + Metro bundle + Android APK + Windows RNW + legacy Linux). Standing orders added: build & test environment always warm (`scripts/env-check.sh` + scheduled check), world-class quality bar.

**PAUSED after v2.0.0 (owner, 2026-12-04): build no further versions until the owner checks v2.0.0 himself and gives his word. The Infinite Law loop resumes only when he says so.**

## v2.1.0 — Windows TLS + blank-screen fix + Android UI overhaul (medium, +0.10 — owner feedback 2026-12-05)
Owner checked v2.0.0: (1) opening the Windows portable build gave a TLS error — root cause framework-dependent WinAppSDK deployment (bootstrapper in the zip, no runtime DLLs); fix self-contained deployment (`WindowsAppSDKSelfContained` + `WindowsPackageType=None`, Deployment Manager/Bootstrapper auto-initializers off). (2) Windows window then launched blank white — `react-native-gesture-handler` / `react-native-safe-area-context` have no Windows native implementation in this project, so the JS tree never rendered; fix `app/App.windows.tsx` + `app/src/navigation.windows.tsx` (plain Views, self-contained tab+stack navigator) and a CI non-blank screenshot check (white-pixel share) in `scripts/verify-windows-output.ps1`. (3) Android appearance/UI was bad — shared RN UI overhaul (design system in `theme.ts`, no hardcoded hex outside it, polished screens, Samim/RTL, accessibility, virtualised long lists). Windows setup.exe + portable.zip AND Android APK attached (owner-review exception to the round-major rule so he can check the Android UI), no Linux. **PAUSED again after v2.1.0 for the owner's re-check.** (v2.0.1 was planned for the TLS fix alone but superseded before release and never released.)

## Next small release — PAUSED (starts only after the owner re-checks v2.1.0 and says so)
More simulator scenarios (ransomware, BEC, insider), more heatmap techniques per tactic, +4 rules, +2 labs, +10 quiz questions, Detection Rule Playground (see docs/IDEAS.md #5).
Incorporate the pending deep-research pack (`~/workspace/research_notes/soc-sentinel-security-world-research-20261204-1515/` — report.md + notes/01–04 are still skeletons as of 2026-12-04; when the researcher finishes, fold in sections 1–10): Google Chronicle, LogRhythm, ESQL examples, vishing/smishing, infostealers, API abuse, SSRF, LOLBins, CISA KEV, DetectionLab, Security Onion, Network+, SSCP, CEH, GSEC. Plus: more ATT&CK techniques per tactic, +4 rules, +2 labs, +10 quiz questions.

## Continuous (after the pause lifts)
One verified piece at a time: more techniques, rules, labs, exam questions, vectors. Grow `data/` first, UI second.

## Later medium releases
Cloud deep-dive (AWS/Azure/GCP logging), identity attacks (Kerberos, BloodHound labs), SOAR workflows shipped as code, offline progress tracking in-app (heatmap + simulator scores saved), Log Detective (docs/IDEAS.md #6).

## v3.0.0 — milestone
Live log ingestion demo (local sample pipelines: Sysmon → Elastic/Wazuh in Docker), full DetectionLab-style lab automation, exam simulators with timed mode (Security+, CySA+, SC-200, Splunk Core), skill tree + XP/badges/streaks (docs/IDEAS.md #7), Daily Threat Briefing (docs/IDEAS.md #8, bundled briefing file per release — offline-first preserved).

## v3.0.0 — milestone
The biggest SOC learning platform: community rule sharing (moderated), full ATT&CK coverage matrix with per-technique detection status, multi-language beyond EN/FA, desktop + mobile parity, signed releases for all three platforms.
