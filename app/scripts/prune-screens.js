// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
//
// postinstall: remove react-native-screens from node_modules.
//
// WHY: react-native-screens is a peer dependency of @react-navigation/*,
// so npm always installs it — but its Windows project is old-architecture
// only (imports Microsoft.ReactNative.Uwp.CppLib, requires RnwNewArch=false)
// while our app is new-architecture only (Composition.CppApp, RnwNewArch
// defaults to true). It cannot be built on Windows with RNW 0.85, and it
// cannot be uninstalled with npm (peers are re-installed) or dropped from
// package-lock.json (npm ci refuses a lock missing a peer). The JS stack
// navigator (@react-navigation/stack) treats screens as OPTIONAL — it
// require()s it in a try/catch and falls back to plain Views when absent —
// so deleting it is safe and is the supported fallback. Do NOT reinstall
// react-native-screens, and do NOT re-add native-stack (which requires it).
// If a future screens version ships a new-arch Windows project, this
// script can go away — verify with a Windows CI build first.

const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'node_modules', 'react-native-screens');
if (fs.existsSync(dir)) {
  fs.rmSync(dir, {recursive: true, force: true});
  console.log('[prune-screens] removed node_modules/react-native-screens (old-arch Windows project, incompatible with RNW 0.85 new arch)');
} else {
  console.log('[prune-screens] react-native-screens already absent, nothing to do');
}
