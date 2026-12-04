<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Security & Anti-Theft — SOC Sentinel by VahidBoush

## Ownership

SOC Sentinel is authored and owned by **VahidBoush**. Copyright (c) 2026 VahidBoush. All rights reserved.
Official repository and only release source: https://github.com/vahidboush/soc-sentinel

## Anti-theft measures (what they are — and are not)

- **Ownership marking:** "SOC Sentinel by VahidBoush" in the app (splash/about/footer), code headers, README, docs and release notes.
- **Build watermark:** build ID `SOCS-<version>-VahidBoush` embedded in the app and in every data file; the app verifies the watermark at startup and warns if data files do not carry it.
- **Release hardening:** release builds use Flutter `--obfuscate --split-debug-info` where supported; debug symbols are kept out of the repo.
- **No secrets:** no hard-coded credentials, tokens or keys anywhere in the repo.
- **Honest limits:** these are deterrents and provenance markers, not DRM. They do not prevent a determined person from copying open-source-style content, and they claim nothing more.

## What this app does NOT do

- **No phone-home, no tracking, no analytics, no remote kill-switch.** The app makes no network calls at all in v1. It never sends data anywhere. Do not add any such mechanism.

## Reporting a vulnerability

Open an issue in the repo or contact the owner via GitHub. Do not publish exploit details before a fix is released.
