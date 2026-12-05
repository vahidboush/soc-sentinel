// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Design system — v2.1.0. Dark SOC console: deep ink background, elevated
// glassy cards, one signal accent (cyan) + warm amber + semantic
// green/red/violet. Every colour in the app lives HERE — screens and
// components reference semantic tokens only, never raw hex. Samim for ALL
// Persian text; layout flips to RTL at runtime (see components/ui Dir).
import {TextStyle, ViewStyle} from 'react-native';

export const palette = {
  // Surfaces, darkest → most elevated
  bg: '#090D12',
  bgSoft: '#0D131B',
  surface: '#111922',
  card: '#151E29',
  cardElevated: '#1B2635',
  cardPressed: '#1F2C3E',
  codeBg: '#0B1017',
  overlay: 'rgba(4, 8, 12, 0.72)',
  // Lines
  border: '#2A3A4E',
  borderSoft: '#1E2A3A',
  borderStrong: '#3A4E68',
  // Text
  text: '#F0F4F9',
  textSoft: '#C7D2DF',
  muted: '#93A5BB',
  faint: '#64788F',
  // Brand / accents
  accent: '#22D3EE',
  accentDim: '#164E63',
  accentSoft: '#0C2B36',
  onAccent: '#04222B',
  violet: '#9D8CFF',
  violetSoft: '#221E42',
  amber: '#FBBF24',
  amberSoft: '#33270A',
  blue: '#60A5FA',
  blueSoft: '#14283F',
  // Semantic
  green: '#34D399',
  success: '#34D399',
  successBg: '#0C2B1E',
  successBorder: '#1E5C40',
  red: '#F87171',
  danger: '#F87171',
  dangerBg: '#36141D',
  dangerBorder: '#6E2434',
  warning: '#FBBF24',
  warningBg: '#33270A',
  infoBg: '#0C2B36',
  // Controls
  track: '#223144',
  chipBg: '#16202D',
  focusRing: '#22D3EE',
  shadow: '#000000',
} as const;

export const spacing = {xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 40} as const;
export const radius = {xs: 6, sm: 10, md: 14, lg: 18, xl: 24, pill: 999} as const;

/** Layout constants shared by every screen so padding/rhythm never drift. */
export const layout = {
  screenPadding: spacing.lg,
  screenBottom: spacing.xxxl,
  touchMin: 44,
  buttonHeight: 52,
  inputHeight: 52,
  rowMinHeight: 64,
  maxContentWidth: 720,
} as const;

/** Elevation: Android elevation + iOS/Windows shadow, one token per level. */
export const elevation: Record<'card' | 'raised' | 'button', ViewStyle> = {
  card: {
    elevation: 2,
    shadowColor: palette.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.28,
    shadowRadius: 6,
  },
  raised: {
    elevation: 6,
    shadowColor: palette.shadow,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.36,
    shadowRadius: 14,
  },
  button: {
    elevation: 4,
    shadowColor: palette.accentDim,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.45,
    shadowRadius: 10,
  },
};

// Font families — Samim for Persian (SIL OFL 1.1, see assets/fonts/README.md),
// system font for Latin. Technique names / IDs stay Latin by design.
export const fonts = {
  fa: 'Samim',
  faMedium: 'Samim-Medium',
  faBold: 'Samim-Bold',
  en: undefined as string | undefined, // system default
} as const;

export type Lang = 'en' | 'fa';

export function fontFor(lang: Lang, weight: 'regular' | 'medium' | 'bold'): {fontFamily?: string; fontWeight?: TextStyle['fontWeight']} {
  if (lang === 'fa') {
    return {fontFamily: weight === 'bold' ? fonts.faBold : weight === 'medium' ? fonts.faMedium : fonts.fa};
  }
  return {fontWeight: weight === 'bold' ? '700' : weight === 'medium' ? '600' : '400'};
}

export const type = {
  display: {fontSize: 32, lineHeight: 38},
  h1: {fontSize: 24, lineHeight: 30},
  h2: {fontSize: 19, lineHeight: 25},
  h3: {fontSize: 16, lineHeight: 22},
  body: {fontSize: 15, lineHeight: 22},
  small: {fontSize: 13, lineHeight: 19},
  caption: {fontSize: 12, lineHeight: 16},
  overline: {fontSize: 11, lineHeight: 15},
} as const;

export const severityColor = (severity: string): string => {
  const s = severity.toLowerCase();
  if (s.includes('critical') || s.includes('high')) return palette.red;
  if (s.includes('medium')) return palette.amber;
  return palette.green;
};

/** Soft background paired with a semantic foreground colour. */
export const softBgFor = (color: string): string => {
  if (color === palette.green || color === palette.success) return palette.successBg;
  if (color === palette.red || color === palette.danger) return palette.dangerBg;
  if (color === palette.amber || color === palette.warning) return palette.warningBg;
  if (color === palette.violet) return palette.violetSoft;
  if (color === palette.blue) return palette.blueSoft;
  return palette.accentSoft;
};
