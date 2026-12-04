// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Shared UI primitives — the whole design system in one place. Every screen
// is built from these; no ad-hoc colours, fonts or spacing anywhere else.
import React from 'react';
import {Pressable, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle} from 'react-native';
import {fontFor, palette, radius, spacing, type as typeScale, Lang} from '../theme';
import {useProgress} from '../store';

export function useLang(): Lang {
  return useProgress().lang;
}

/** Direction wrapper: flips flex/text direction for FA (RTL) at runtime.
 * The inline style is intentional — `direction` is computed from the live
 * language and cannot be a static StyleSheet entry. */
// eslint-disable-next-line react-native/no-inline-styles
export function Dir({children}: {children: React.ReactNode}) {
  const lang = useLang();
  return <View style={{direction: lang === 'fa' ? 'rtl' : 'ltr', flex: 1, backgroundColor: palette.bg}}>{children}</View>;
}

/** Language-aware text: Samim for FA, system for EN, right-aligned in FA. */
export function Txt({
  children,
  variant = 'body',
  weight = 'regular',
  color = palette.text,
  align,
  mt,
  style,
  numberOfLines,
}: {
  children: React.ReactNode;
  variant?: keyof typeof typeScale;
  weight?: 'regular' | 'medium' | 'bold';
  color?: string;
  align?: TextStyle['textAlign'];
  mt?: keyof typeof spacing;
  style?: TextStyle;
  numberOfLines?: number;
}) {
  const lang = useLang();
  const alignResolved = align ?? (lang === 'fa' ? 'right' : 'left');
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        typeScale[variant],
        fontFor(lang, weight),
        {color, textAlign: alignResolved, writingDirection: lang === 'fa' ? 'rtl' : 'ltr'},
        mt ? {marginTop: spacing[mt]} : null,
        style,
      ]}>
      {children}
    </Text>
  );
}

export function Card({
  children,
  onPress,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const inner = <View style={[styles.card, style]}>{children}</View>;
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({pressed}) => [{opacity: pressed ? 0.85 : 1}]}>
        {inner}
      </Pressable>
    );
  }
  return inner;
}

export function Chip({label, color = palette.accent, onPress}: {label: string; color?: string; onPress?: () => void}) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={[styles.chip, {borderColor: color}]}>
      <Txt variant="caption" weight="medium" color={color}>
        {label}
      </Txt>
    </Pressable>
  );
}

export function SectionTitle({title, action, onAction}: {title: string; action?: string; onAction?: () => void}) {
  return (
    <View style={styles.sectionTitle}>
      <Txt variant="h2" weight="bold">
        {title}
      </Txt>
      {action ? (
        <Pressable onPress={onAction}>
          <Txt variant="small" weight="medium" color={palette.accent}>
            {action}
          </Txt>
        </Pressable>
      ) : null}
    </View>
  );
}

export function SearchBar({value, onChange, placeholder}: {value: string; onChange: (v: string) => void; placeholder: string}) {
  const lang = useLang();
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={palette.faint}
      style={[styles.search, fontFor(lang, 'regular'), {textAlign: lang === 'fa' ? 'right' : 'left'}]}
    />
  );
}

export function EmptyState({title, body}: {title: string; body?: string}) {
  return (
    <View style={styles.empty}>
      <Txt variant="h3" weight="bold" color={palette.muted} align="center">
        {title}
      </Txt>
      {body ? (
        <Txt variant="small" color={palette.faint} align="center" mt="sm">
          {body}
        </Txt>
      ) : null}
    </View>
  );
}

export function PrimaryButton({label, onPress, disabled}: {label: string; onPress: () => void; disabled?: boolean}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({pressed}) => [styles.button, {opacity: disabled ? 0.45 : pressed ? 0.85 : 1}]}>
      <Txt variant="body" weight="bold" color="#062A30" align="center">
        {label}
      </Txt>
    </Pressable>
  );
}

export function ProgressBar({value, color = palette.accent}: {value: number; color?: string}) {
  return (
    <View style={styles.barTrack}>
      <View style={[styles.barFill, {width: `${Math.max(0, Math.min(100, value))}%`, backgroundColor: color}]} />
    </View>
  );
}

export const shared = StyleSheet.create({
  flex1: {flex: 1},
  ctaWrap: {marginTop: spacing.xl, width: '100%'},
  mono: {fontFamily: 'monospace'},
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.card,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  chip: {
    borderWidth: 1,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginEnd: spacing.sm,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  search: {
    backgroundColor: palette.surface,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: palette.text,
    fontSize: 15,
  },
  empty: {padding: spacing.xxl, alignItems: 'center'},
  button: {
    backgroundColor: palette.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
  barTrack: {
    height: 8,
    backgroundColor: palette.borderSoft,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {height: 8, borderRadius: 4},
});
