<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Windows — SOC Sentinel by VahidBoush

## Run it (no building needed)

Every round major release (v2.0.0, v3.0.0, …) — plus v1.0.3, a one-off
release ordered by the owner — ships Windows files on GitHub:
https://github.com/vahidboush/soc-sentinel/releases

Two files, pick one:

1. **Installer (single .exe, preferred)** — `soc-sentinel-windows-vX.Y.Z-setup.exe`
   Download it, double-click, follow the installer. It installs SOC
   Sentinel (Start menu + optional desktop shortcut) and can be
   uninstalled from Windows Settings. This is the file to send to
   anyone who just wants to run the app.
2. **Portable (zip)** — `soc-sentinel-windows-vX.Y.Z-portable.zip`
   Extract it anywhere (Desktop, USB stick, any folder) and run
   `soc_sentinel.exe` inside. No install, no admin rights needed,
   nothing is written to the system — delete the folder to remove it.

Both contain the exact same app (bilingual EN/FA, offline-first).
Official builds come only from the repo above.

## Build it from source (Windows 11)

Requirements: Windows 10/11 64-bit, about 10 GB free disk.

1. Install **Git for Windows**: https://git-scm.com/download/win
2. Install **Flutter 3.50.1 (stable)**: https://docs.flutter.dev/get-started/install/windows
   — download the Flutter SDK zip, extract to e.g. `C:\flutter`, add
   `C:\flutter\bin` to PATH.
3. Install **Visual Studio 2022 Community** (free):
   https://visualstudio.microsoft.com/downloads/ — during install,
   tick the **"Desktop development with C++"** workload (this is what
   builds Windows desktop apps; without it `flutter build windows`
   fails). Also tick "Windows 11 SDK" if it is not selected already.
4. Check the setup:
   ```powershell
   flutter doctor
   ```
   Flutter doctor should show ticks for Flutter, Windows toolchain
   (Visual Studio) and Connected device (Windows). Fix anything it
   flags before continuing.
5. Get the code and run it:
   ```powershell
   git clone https://github.com/vahidboush/soc-sentinel.git
   cd soc-sentinel
   flutter pub get
   flutter analyze
   flutter test
   flutter run -d windows
   ```
   The app opens in a window on your desktop.
6. Build the release folder yourself:
   ```powershell
   flutter build windows --release
   ```
   The exe lands in `build\windows\x64\runner\Release\` —
   run `soc_sentinel.exe` there. The folder must stay together
   (the exe needs its DLLs and the `data` folder next to it).

## Packaging (how the release files are made)

`flutter build windows` outputs a **folder**, not one file, so the
release pipeline packages it twice on the GitHub Actions
`windows-latest` runner (see `.github/workflows/release-windows.yml`):

- **Installer:** Inno Setup (`packaging/windows-installer.iss`,
  compiled with `iscc`) turns the Release folder into one setup .exe
  (`soc-sentinel-windows-vX.Y.Z-setup.exe`). Inno Setup is
  preinstalled on the runner; the workflow installs it with Chocolatey
  if it is missing.
- **Portable:** PowerShell `Compress-Archive` zips the same Release
  folder into `soc-sentinel-windows-vX.Y.Z-portable.zip`.

The Windows build job in `.github/workflows/ci.yml` runs on every
push for verification (analyze + test + build, no upload).

## Release rule

Windows artifacts attach to a GitHub release ONLY on round major
versions (v2.0.0, v3.0.0, …), the same rule as Linux/Android —
**except v1.0.3**, released immediately at the owner's order
("نسخه ویندوز رو همین الان ریلیز کن"). The Windows build is still
verified on every push via CI. One-off override: run the
"Release Windows" workflow manually with `force_attach` on, or
`FORCE_WINDOWS=1` for a local release (see `scripts/release.sh`).

## Troubleshooting

- `flutter doctor` complains about Visual Studio: open Visual Studio
  Installer → Modify → tick **Desktop development with C++** → install.
- `flutter build windows` says the Windows platform is not enabled:
  run `flutter config --enable-windows-desktop`, then `flutter pub get`.
- SmartScreen warns on the installer: the builds are unsigned (no
  code-signing certificate yet) — click "More info" → "Run anyway".
  Only download from the official repo releases page.
- The app needs no internet: all content is bundled (offline-first).

## فارسی

ویندوز — اجرای برنامه بدون ساختن آن: از صفحه‌ی ریلیزهای گیت‌هاب
دو فایل را می‌گیرید: **setup.exe** (نصب‌کننده‌ی تک‌فایلی — دانلود،
دابل‌کلیک، نصب) و **portable.zip** (پرتابل — باز کنید و
`soc_sentinel.exe` را اجرا کنید، بدون نصب). برای ساختن از سورس:
Flutter 3.50.1 + Visual Studio 2022 با ورک‌لود «Desktop development
with C++» + `git clone` + `flutter pub get` + `flutter run -d windows`.
