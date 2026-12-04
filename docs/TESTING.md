<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Testing

```bash
flutter analyze   # must be clean
flutter test      # widget + data tests
./scripts/test.sh # both, plus JSON validation
```

- `test/data_test.dart`: every JSON file carries the VahidBoush watermark; counts (24 lessons, 18 branches, 16 vectors, 16 rules…); every quiz answer index valid; every tool has purpose + platform + HTTPS link.
- `test/widget_test.dart`: app builds, branding visible, EN→FA toggle works.
- Manual before release: run the Linux build, open every tab, toggle language, take a quiz, open the intrusion-vectors page, check the About dialog shows VahidBoush + build ID.
- Never release with a failing test. Fix first, then bump the version.
