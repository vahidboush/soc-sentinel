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
   `ComSocsentinelSocsentinel.exe` inside. No install, no admin rights needed,
   nothing is written to the system — delete the folder to remove it.

Both contain the exact same app (bilingual EN/FA, offline-first).
Official builds come only from the repo above.

**Self-contained since v2.1.0:** the Windows build carries the
Windows App SDK runtime DLLs app-locally
(`WindowsAppSDKSelfContained=true` + `WindowsPackageType=None` in the
app `.vcxproj`), so the installer and the portable zip run on a clean
Windows 11 machine with no runtime download and no network/TLS
dependency. v2.0.0 was framework-dependent (bootstrapper only, no
runtime DLLs in the zip) and gave a TLS error on open on machines
without that runtime — fixed in v2.1.0. The window also rendered blank
white in v2.0.0 because react-native-gesture-handler /
safe-area-context have no Windows native implementation here; v2.1.0
uses `app/App.windows.tsx` + `app/src/navigation.windows.tsx` (plain
Views, self-contained navigator). CI verifies the runtime DLLs are in
the portable zip, that the exe launches, and that the first screen is
non-blank (screenshot white-pixel check in
`scripts/verify-windows-output.ps1`).

## Build it from source (Windows 11)

Requirements: Windows 10/11 64-bit, about 10 GB free disk.

1. Install **Git for Windows**: https://git-scm.com/download/win
2. Install **Node.js 24 LTS**: https://nodejs.org — includes npm.
3. Install **Visual Studio 2022 Community** (free):
   https://visualstudio.microsoft.com/downloads/ — during install,
   tick the **"Desktop development with C++"** workload (this is what
   builds Windows desktop apps; without it the build fails). Also tick
   "Windows 11 SDK" if it is not selected already.
4. Get the code and run it:
   ```powershell
   git clone https://github.com/vahidboush/soc-sentinel.git
   cd soc-sentinel\app
   npm ci
   node scripts\sync-data.js
   npx tsc --noEmit
   npx jest
   npx react-native run-windows --release
   ```
   The app opens in a window on your desktop.
5. Build the release folder yourself:
   ```powershell
   npx react-native run-windows --release --no-packager --no-launch
   ```
   The exe lands in
   `app\windows\ComSocsentinelSocsentinel\x64\Release\ComSocsentinelSocsentinel\`
   — run `ComSocsentinelSocsentinel.exe` there. The folder must stay together
   (the exe needs its DLLs and the `Bundle` folder next to it).

## Packaging (how the release files are made)

`react-native run-windows` outputs a **folder**, not one file, so the
release pipeline packages it twice on the GitHub Actions
`windows-latest` runner (see `.github/workflows/release.yml`):

- **Installer:** Inno Setup (`packaging/windows-installer.iss`,
  compiled with `iscc`) turns the Release folder into one setup .exe
  (`soc-sentinel-windows-vX.Y.Z-setup.exe`). Inno Setup is
  preinstalled on the runner; the workflow installs it with Chocolatey
  if it is missing.
- **Portable:** PowerShell `Compress-Archive` zips the same Release
  folder into `soc-sentinel-windows-vX.Y.Z-portable.zip`.

The Windows build job in `.github/workflows/ci.yml` runs on every
push for verification (tsc + jest + run-windows --release, no upload).

## Fonts (Samim) on Windows

The Samim font files live in `app\assets\fonts\` and are copied into
`app\windows\ComSocsentinelSocsentinel\Assets\` and registered in the
project (vcxproj + wapproj) — see `app/assets/fonts/README.md`. If the
`windows\` folder is ever re-generated (`init-windows`), re-apply the
font wiring or Persian text falls back to the system font.

## Release rule

Windows artifacts attach to a GitHub release ONLY on round major
versions (v2.0.0, v3.0.0, …), the same rule as Linux/Android —
**except v1.0.3**, released immediately at the owner's order
("نسخه ویندوز رو همین الان ریلیز کن"). The Windows build is still
verified on every push via CI. One-off override: run the
"Release" workflow manually with `force_attach` on, or
`FORCE_WINDOWS=1` for a local release (see `scripts/release.sh`).

## Troubleshooting

- Visual Studio workload missing: open Visual Studio Installer →
  Modify → tick **Desktop development with C++** → install.
- SmartScreen warns on the installer: the builds are unsigned (no
  code-signing certificate yet) — click "More info" → "Run anyway".
  Only download from the official repo releases page.
- The app needs no internet: all content is bundled (offline-first),
  and since v2.1.0 the Windows App SDK runtime is bundled too
  (self-contained). If an older portable build (v2.0.0) shows a TLS
  error on open, download v2.1.0 or later instead.
- Persian text shows a fallback font: the Samim TTFs are missing from
  the Windows `Assets\` folder — see the Fonts section above.

## فارسی

ویندوز — اجرای برنامه بدون ساختن آن: از صفحه‌ی ریلیزهای گیت‌هاب
دو فایل را می‌گیرید: **setup.exe** (نصب‌کننده‌ی تک‌فایلی — دانلود،
دابل‌کلیک، نصب) و **portable.zip** (پرتابل — باز کنید و
`ComSocsentinelSocsentinel.exe` را اجرا کنید، بدون نصب). برای ساختن از سورس:
Node 24 + Visual Studio 2022 با ورک‌لود «Desktop development
with C++» + `git clone` + `npm ci` + `npx react-native run-windows --release`.
فونت فارسی برنامه صمیم است.
