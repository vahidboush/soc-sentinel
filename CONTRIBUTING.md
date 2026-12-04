<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Contributing — SOC Sentinel by VahidBoush

Human contributors welcome. Owner: **VahidBoush** — https://github.com/vahidboush/soc-sentinel

## Setup

1. Install Flutter 3.50+ and (for Android) JDK 17 + Android SDK.
2. `git clone https://github.com/vahidboush/soc-sentinel.git && cd soc-sentinel`
3. `flutter pub get && flutter analyze && flutter test`

## How to contribute

- Branch from `master`: `feature/<short-name>` or `content/<topic>`.
- Content first: most additions are JSON in `assets/data/` + a test in `test/data_test.dart`. Keep EN+FA for every new string.
- Code: follow `flutter analyze` (no warnings). Add/extend a widget test for new screens.
- Every detection rule: ATT&CK technique + log source + severity + response path. Every tool: purpose + platform + official link.
- No secrets, no real customer data, no live IOCs as current. Sample logs only.
- Pull requests: describe what you added, which sources you used, and the `flutter test` result. The owner releases; do not self-release.

## Code of conduct

Be kind, cite sources, do not submit offensive-security tooling for attacking real systems. This project is educational/defensive only.
