// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
const isWindows = process.platform === 'win32';
// The Windows project config pulls in @react-native-windows/cli, which
// requires PowerShell (pwsh) at load time. It is only needed for Windows
// builds (init-windows / run-windows), so merge it only on win32 —
// Android/Linux builds and CI on ubuntu run with the plain config and
// need no PowerShell. See docs/HANDOVER.md.
const windowsConfig = isWindows
  ? require('react-native-windows/react-native.config.js')
  : {};

module.exports = {
  ...windowsConfig,
  // Samim font files (SIL OFL 1.1) — linked into Android + Windows with
  // `npx react-native-asset`. See app/assets/fonts/README.md.
  assets: ['./assets/fonts'],
};
