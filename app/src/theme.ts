// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Design system — the v2.0.0 React Native look. Dark SOC console, rebuilt:
// deep ink background, glassy elevated cards, one accent (signal cyan) + one
// warm accent (amber) + semantic greens/reds. Samim for ALL Persian text.
import {TextStyle} from 'react-native';

export const palette = {
  bg: '#0A0E13',
  bgSoft: '#0E141B',
  surface: '#11161D',
  card: '#151C26',
  cardElevated: '#1A2330',
  border: '#243040',
  borderSoft: '#1C2634',
  text: '#EDF2F7',
  textSoft: '#C3CEDB',
  muted: '#8B9BB0',
  faint: '#5B6B80',
  accent: '#22D3EE',
  accentDim: '#155E6B',
  violet: '#8B7CFF',
  amber: '#FBBF24',
  green: '#34D399',
  red: '#F87171',
  blue: '#60A5FA',
} as const;

export const spacing = {xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32} as const;
export const radius = {sm: 8, md: 12, lg: 16, xl: 24} as const;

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
  display: {fontSize: 28, lineHeight: 34},
  h1: {fontSize: 22, lineHeight: 28},
  h2: {fontSize: 18, lineHeight: 24},
  h3: {fontSize: 16, lineHeight: 22},
  body: {fontSize: 15, lineHeight: 22},
  small: {fontSize: 13, lineHeight: 18},
  caption: {fontSize: 12, lineHeight: 16},
} as const;

export const severityColor = (severity: string): string => {
  const s = severity.toLowerCase();
  if (s.includes('critical') || s.includes('high')) return palette.red;
  if (s.includes('medium')) return palette.amber;
  return palette.green;
};
