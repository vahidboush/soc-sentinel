<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Architecture

- **One Flutter codebase** (`lib/`) for Windows, Linux, Android. `lib/main.dart` = screens; `lib/branding.dart` = ownership constants; `lib/i18n.dart` = EN/FA strings; `lib/data_loader.dart` = JSON loading + watermark integrity check.
- **Content as data:** `assets/data/*.json`, registered in `pubspec.yaml`. The app never hard-codes lesson content. Data files carry `owner` + `build_id`; the loader rejects/warns on mismatch.
- **State:** language toggle (EN/FA, RTL) in app state; quiz answers in widget state. No backend, no network, no persistence in v1.
- **Tests:** `test/widget_test.dart` (branding + language toggle), `test/data_test.dart` (watermark + counts + quiz validity).
- **CI:** `.github/workflows/ci.yml` runs `flutter analyze` + `flutter test` on push/PR.
- **Release:** `scripts/release.sh` bumps version everywhere, builds, tags `vX.Y.Z`, creates a GitHub release with artifacts.
