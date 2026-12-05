# Screenshots of SOC Sentinel v2.0.0 — BLOCKED (no real screenshots yet)

Date: 2026-12-05. Attempted by an agent session; no screenshots were produced and
none were faked. This note records exactly what was tried and what blocked it.

## What was attempted
- Downloaded the real v2.0.0 APK from the GitHub release (54,229,300 bytes,
  `soc-sentinel-android-v2.0.0.apk`, package `com.socsentinel.socsentinel`).
- Installed the Android emulator (37.4.2) + API 30 x86_64 system image manually
  (sdkmanager's remote manifest fetch fails with an IO exception; the packages
  were downloaded with curl from dl.google.com instead).
- Created AVD `socs` (720x1280, 2 GB RAM) and booted it headless.

## The blocker (verified, not assumed)
1. **No KVM on this VM.** `/dev/kvm` does not exist; the CPU (AMD EPYC) exposes
   neither `vmx` nor `svm`. Host: 1.5 shared CPUs (throttled), ~6 GB shared RAM.
2. **Emulator 37.4.2 refuses x86_64 guests without hardware acceleration**
   (`ERROR: x86_64 emulation currently requires hardware acceleration!`) and
   refuses ARM64 images on an x86_64 host (`Avd's CPU Architecture 'arm64' is
   not supported by the QEMU2 emulator on x86_64 host`).
3. **Emulator 31.3.10 with `-accel off` (software TCG emulation) DOES boot**
   the API 30 guest — boot completed (`sys.boot_completed=1`) after ~15 min.
   But `system_server` dies every few minutes under TCG load (events log shows
   `watchdog: Blocked in handler on foreground thread (android.fg)`; other
   processes then report `DeadSystemException: The system died`). The package
   service disappears with it.
4. **All 7 install attempts of the 54 MB APK failed** with
   `Failure calling service package: Broken pipe (32)` / `Can't find service:
   package` — the package service dies mid-install every time. Mitigations
   tried: 2 GB guest RAM (up from 1 GB), `adb root` + `pm.dexopt.install=verify`
   + `dalvik.vm.dex2oat-threads=1`, on-device `pm install` of a pushed APK,
   `--deprecated-fastdeploy`. None got past the dying system_server.

## What would unblock it
- A machine with KVM (or a cloud Android emulator / real device) — then the
  standard path works: boot the AVD, `adb install` the v2.0.0 APK, launch
  `com.socsentinel.socsentinel/.MainActivity`, `adb exec-out screencap -p`.
- The emulator + images are already installed in this VM
  (`~/Android/sdk/emulator`, `system-images/android-30/default/x86_64`,
  AVD `socs` in `~/.android/avd/`), and the APK is at
  `~/workspace/tmp/screenshots-v2/soc-sentinel-android-v2.0.0.apk`.

## Screenshots still wanted (when unblocked)
1. Home/dashboard (default language is Persian, Samim font)
2. Learn tab
3. Practice tab — Quiz or Simulator screen
4. Settings — language toggle to English, for the EN view
