<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Architecture

## Stack (v2.0.0+)

- **One React Native codebase** (`app/src/`) for Android + Windows (react-native-windows). `app/src/navigation.tsx` = tabs + stack; `app/src/screens/` = screens; `app/src/branding.ts` = ownership constants (version + buildId — single source of truth); `app/src/theme.ts` = design system (palette, spacing, radius, fonts — Samim for FA); `app/src/i18n.ts` = EN/FA strings; `app/src/data.ts` = JSON loading + watermark integrity check; `app/src/store.tsx` = progress (AsyncStorage: language, XP, completed lessons, bookmarks, notes, heatmap, SOC 100, quiz best, health score); `app/src/collections.ts` = the 15 content collections registry; `app/src/components/ui.tsx` = shared UI primitives.
- **Content as data:** `assets/data/*.json` at repo root (single source), copied into `app/src/data/` by `app/scripts/sync-data.js`. The app never hard-codes lesson content. Data files carry `owner` + `build_id`; the loader throws on mismatch.
- **Fonts:** Samim (SIL OFL 1.1) for all Persian text — `app/assets/fonts/`; linked to Android via `react-native-asset`, wired into the Windows project manually (vcxproj + wapproj). English/Latin keeps a clean Latin font; technique names/IDs stay Latin script.
- **State:** language toggle (EN/FA, RTL via `direction` style on roots — no restart needed) in `store.tsx`; quiz/simulator state in screen state; progress persisted in AsyncStorage (`@soc-sentinel/progress/v2`). No backend, no network, no tracking.
- **Tests:** `app/__tests__/data.test.ts` + `app/__tests__/branding.test.ts` (20 JSON files parse, watermark, counts, quiz validity, mitre attck_version) — Jest 13/13 in v2.0.0.
- **CI:** `.github/workflows/ci.yml` runs tsc + ESLint + Jest + Metro bundle + Android APK build + Windows RNW build + legacy Linux build on push/PR. `.github/workflows/release.yml` builds all three platforms on tag push and publishes per the round-major attach rule.
- **Release:** `scripts/release.sh` bumps version everywhere (RN branding + package.json, legacy Flutter branding + pubspec, all data `build_id`s), tests, builds Android + legacy Linux locally, commits, tags `vX.Y.Z`, pushes — the tag triggers the release workflow.

## Legacy (v1.0.0–v1.0.3, Flutter)

- The Flutter app lives in `legacy/flutter-v1/` (`lib/` = screens, `lib/branding.dart`, `lib/i18n.dart`, `lib/data_loader.dart`). It still builds the Linux artifact (`scripts/build-linux.sh`). Its `assets` is a symlink to `../../assets` (shared data). Flutter tests: `flutter analyze` + `flutter test` in `legacy/flutter-v1/`.

## Design system (v2.0.0, world-class bar)

- Palette: bg `#0A0E13`, surface `#11161D`, card `#151C26`, accent cyan `#22D3EE`, violet `#8B7CFF`, amber `#FBBF24`, green `#34D399`, red `#F87171`.
- Typography: Samim (Regular/Medium/Bold) for FA, system font for EN/Latin. No clipped text, no overflow — every screen designed, not assembled.
- Lists: virtualised `FlatList` with live search. Empty/loading/error states on every screen. Accessibility: font scaling, contrast, RTL done right.
