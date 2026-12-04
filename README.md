<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# SOC Sentinel by VahidBoush

> **Start here if you are the next agent or developer: [PROMPT.md](PROMPT.md) — read this first.** Then `AGENTS.md`, `docs/HANDOVER.md`, `docs/ROADMAP.md`.
> **اینجا شروع کن: [PROMPT.md](PROMPT.md) را اول بخوان.**

**SOC Sentinel by VahidBoush** — سنتینل ساک — is a bilingual (English + Persian, RTL) SOC & SIEM learning and operations app for **Windows, Linux and Android**, rebuilt from scratch in **React Native** (single codebase, Android + Windows via react-native-windows) in v2.0.0. The Flutter app (v1.0.0–v1.0.3) lives on in `legacy/flutter-v1/` and still ships the Linux artifact.

> Owner & author: **VahidBoush** · GitHub: [vahidboush/soc-sentinel](https://github.com/vahidboush/soc-sentinel) · Build: `SOCS-2.0.0-VahidBoush`
> Official builds are released only from that repo. If a copy came from anywhere else, it is unofficial.

## What is inside (v2.0.0)

- **SOC Sentinel Academy** — 7 faculties, 4 levels, 24-week plan, teacher mode, SOC Sentinel 100 checklist, in-app completion certificate (not an accredited exam certificate)
- **20 real case studies** (8 Iran + 12 world) with threat-actor cards and a first-decision quiz per case
- **10 practical solutions** with exact Windows/Linux steps, verification checks and free-tool versions
- **18 branches** — SOC operations, SIEM engineering, detection engineering, threat hunting, threat intel, IR & DFIR, malware analysis, network, endpoint (EDR/XDR), cloud, log management, SOAR, vulnerability management, compliance, IAM, web/app security, cryptography, OT/IoT awareness.
- **20 intrusion vectors** — every way into an organization (phishing, exploit public-facing apps, valid accounts, VPN/RDP/SSH, supply chain, drive-by, hardware, removable media, trusted relationship, cloud misconfiguration, insider, AI phishing/deepfakes, zero-days, web injection, MFA fatigue…) with how it works, real examples/CVEs, log evidence, detection rule, SIEM use case, prevention, detection, response, lab and quiz — EN+FA.
- **Full MITRE ATT&CK v19 chain** — all 15 current tactics (Defense Evasion retired in v19, split into Stealth + Defense Impairment; v18 kept as labelled history); every detection rule mapped to ATT&CK technique + required log source + severity + response path.
- **Framework spine** — NIST CSF 2.0 (6 functions, 22 categories, 106 subcategories) + SOC-CMM maturity + NIST SP 800-61 Rev 3 (Apr 2025) + SANS PICERL + real breach data (Verizon DBIR 2026, IBM 2025, CISA KEV 1,811 entries).
- **24-session SOC course** in 6 phases, **48-term glossary**, **30 quiz questions**, **16 detection rules** (Sigma/KQL/SPL/YARA/Snort/Suricata/Elastic), **16 labs**, **12 international exams**, **7 sample log formats** (Windows Event, syslog, JSON/ECS, CEF, LEEF, Suricata EVE, Zeek conn.log), **4 platforms** (Windows, Linux, hardware, network gear), **28 tools**, flashcards, daily challenge, timeline builder, health score, phishing spotter, cheat sheets, training games, interview prep, exam planner, full-text search — each with purpose, platform and official link.
- **Anti-theft, no surveillance** — VahidBoush branding/watermark/build ID in the app, data files and releases; release builds obfuscated where supported; no phone-home, no tracking, no kill-switch (see [SECURITY.md](SECURITY.md)).

## Quick start

```bash
cd app
npm ci
node scripts/sync-data.js   # copies shared assets/data/*.json into the app
npx tsc --noEmit && npx eslint src __tests__ && npx jest
npx react-native run-android          # Android
npx react-native run-windows --release # Windows (on a Windows machine)
```

Builds: `./scripts/build-android.sh`, `./scripts/build-linux.sh` (legacy Flutter), `./scripts/build-windows.sh`, or `./scripts/release.sh 2.0.0`. Environment check first: `./scripts/env-check.sh`. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [AGENTS.md](AGENTS.md).

## Windows — run it

On Windows 11, download one file from
[Releases](https://github.com/vahidboush/soc-sentinel/releases):

- **Installer (single .exe, preferred):** `soc-sentinel-windows-vX.Y.Z-setup.exe` — double-click, it installs the app.
- **Portable (zip):** `soc-sentinel-windows-vX.Y.Z-portable.zip` — extract anywhere, run `ComSocsentinelSocsentinel.exe`, no install.

Full guide (including building from source): [docs/WINDOWS.md](docs/WINDOWS.md).

## Android — run it

Download `soc-sentinel-android-vX.Y.Z.apk` from
[Releases](https://github.com/vahidboush/soc-sentinel/releases) and install it on your phone (allow install from this file once). First APK ships with v2.0.0.

## Persian font — Samim

All Persian text in the app uses the **Samim** font (صمیم, SIL Open Font License 1.1, by Saber Rastikerdar — source: https://github.com/rastikerdar/samim-font, v4.0.5). Font files live in `app/assets/fonts/` with the licence text. English/Latin text keeps a clean Latin font; ATT&CK technique names/IDs stay Latin script.

## Content is data, not code

All learning content lives in `assets/data/*.json` (20 files — see [docs/DATA-SOURCES.md](docs/DATA-SOURCES.md), [docs/ACADEMY.md](docs/ACADEMY.md), [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md), [docs/SOLUTIONS.md](docs/SOLUTIONS.md)). Ideas invented for the app live in [docs/IDEAS.md](docs/IDEAS.md) — 100 ideas by Muse (parent agent). The app loads it at runtime and verifies the VahidBoush watermark in every file. Add content by editing JSON + tests — no TypeScript change needed for most additions.

## Versioning (continuous, to infinity)

Small +0.01, medium +0.05/+0.10, milestones to round numbers, strictly increasing, never repeat. Every version is debugged + tested before release. Roadmap: [docs/ROADMAP.md](docs/ROADMAP.md).

## فارسی

سنتینل ساک، ساخته‌ی **وحید بوش** — اپلیکیشن دوزبانه‌ی فارسی/انگلیسی آموزش و عملیات مرکز عملیات امنیت (SOC) و سایم (SIEM) برای ویندوز، لینوکس و اندروید. همه‌ی محتوا در `assets/data/` است؛ نسخه‌های رسمی فقط از همین ریپو منتشر می‌شوند.
