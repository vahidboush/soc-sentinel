<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Testing

```bash
./scripts/env-check.sh   # environment warm first — fix any FAIL before testing
./scripts/test.sh        # JSON validity + sync-data + tsc + eslint + jest + Metro bundle
./scripts/build-android.sh  # release APK, verified with aapt2
./scripts/build-linux.sh    # legacy Flutter Linux build
```

- `app/__tests__/data.test.ts`: every JSON file carries the VahidBoush watermark; counts (24 lessons, 18 branches, 20 vectors, 18 rules…); every quiz answer index valid; mitre.json keeps `attck_version: "ATT&CK v19 (2026-04-28)"`.
- `app/__tests__/branding.test.ts`: branding constants (VahidBoush, version, build ID `SOCS-<version>-VahidBoush`).
- `npx tsc --noEmit` (strict), `npx eslint src __tests__ --max-warnings 25`, Metro bundle (Android, dev false) — all must exit 0.
- Legacy Flutter: `flutter analyze` + `flutter test` in `legacy/flutter-v1/` (must be clean).
- Manual before release: install the release APK on a real Android device (or the Windows build from CI), open every tab, toggle language EN↔FA, take a quiz, run a simulator scenario, open the heatmap, check About shows VahidBoush + build ID, verify Samim renders for all Persian text.
- Never release with a failing test. Fix first, then bump the version.
