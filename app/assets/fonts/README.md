<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. -->
# Fonts — SOC Sentinel

## Samim (صمیم) — the app's Persian font

All Persian (FA) text in the app renders in **Samim** — the same font used in
the SOC study book (`@Socsiembot_bot` teaching material). English/Latin text
uses the system Latin font; technique names and IDs (`T1566`, `KQL`, `SPL`)
stay in Latin script by design.

- Designer: **Saber Rastikerdar**
- Source: https://github.com/rastikerdar/samim-font (v4.0.5)
- License: **SIL Open Font License, Version 1.1** — free to use, embed and
  redistribute (see `OFL.txt` in this folder, fetched verbatim from the
  upstream repo). The font is NOT sold on its own.
- Files: `Samim.ttf` (Regular), `Samim-Medium.ttf`, `Samim-Bold.ttf`.
  SHA-256 is verified by `scripts/verify-fonts.sh`.

## How the font is wired in

- `react-native.config.js` (repo root of the app) lists `assets/fonts` so
  `npx react-native-asset` links the fonts into Android (`android/app/src/main/assets/fonts`)
  and Windows (`windows/` font assets) at build time.
- **Windows needs a manual step** — `react-native-asset` only links iOS +
  Android. The TTFs are copied into `windows/ComSocsentinelSocsentinel/Assets/`
  and registered in TWO places (a plain "Add existing item" is NOT enough —
  it does not package the file):
  1. `ComSocsentinelSocsentinel.vcxproj` — `<None Include="Assets\Samim*.ttf">`
     with `<CopyToOutputDirectory>PreserveNewest</CopyToOutputDirectory>` (copies
     the fonts next to the unpackaged .exe).
  2. `ComSocsentinelSocsentinel.Package/*.wapproj` — `<Content Include="..\ComSocsentinelSocsentinel\Assets\Samim*.ttf" />`
     (packages them into the AppX).
  The Windows CI job verifies the built output actually contains the fonts.
  If the Windows project is ever re-generated with `init-windows`, re-apply
  this wiring.
- `src/theme.ts` defines `fontFamily.fa` = `Samim` (bold → `Samim-Bold`,
  medium → `Samim-Medium`) and `fontFamily.en` = system default. Every text
  component picks the family from the current language — never hard-code a
  font name in a screen.
- **Do not rename the font files.** React Native resolves the family name
  from the font's internal name; `Samim`, `Samim-Medium`, `Samim-Bold` are
  the family names registered in the TTFs.
