// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Shared UI primitives — the whole design system in one place. Every screen
// is built from these; no ad-hoc colours, fonts or spacing anywhere else.
// All pressables: >=44pt touch target, pressed feedback, accessibility role.
import React from 'react';
import {Pressable, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle} from 'react-native';
import {elevation, fontFor, layout, palette, radius, softBgFor, spacing, type as typeScale, Lang} from '../theme';
import {useProgress} from '../store';

export function useLang(): Lang {
  return useProgress().lang;
}

/** Direction wrapper: flips flex/text direction for FA (RTL) at runtime. */
export function Dir({children}: {children: React.ReactNode}) {
  const lang = useLang();
  return <View style={[styles.dir, lang === 'fa' ? styles.rtl : styles.ltr]}>{children}</View>;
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
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        typeScale[variant],
        fontFor(lang, weight),
        lang === 'fa' ? styles.textRtl : styles.textLtr,
        {color},
        align ? {textAlign: align} : null,
        mt ? {marginTop: spacing[mt]} : null,
        style,
      ]}>
      {children}
    </Text>
  );
}

/** Direction-aware chevron: points "forward" in both LTR and RTL. */
export function Chevron({color = palette.faint}: {color?: string}) {
  const lang = useLang();
  return (
    <Txt variant="h2" weight="medium" color={color} align="center" style={styles.chevron}>
      {lang === 'fa' ? '‹' : '›'}
    </Txt>
  );
}

export function Card({
  children,
  onPress,
  style,
  accessibilityLabel,
  accessibilityHint,
  selected,
  disabled,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  selected?: boolean;
  disabled?: boolean;
}) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{selected: !!selected, disabled: !!disabled}}
        android_ripple={{color: palette.accentSoft}}
        style={({pressed}) => [
          styles.card,
          styles.cardPressable,
          elevation.card,
          pressed && !disabled ? styles.cardPressed : null,
          style,
        ]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, elevation.card, style]}>{children}</View>;
}

/** Filled soft badge for counts, severities, tags. Non-interactive. */
export function Badge({label, color = palette.accent}: {label: string; color?: string}) {
  return (
    <View style={[styles.badge, {backgroundColor: softBgFor(color), borderColor: color}]}>
      <Txt variant="caption" weight="bold" color={color} align="center">
        {label}
      </Txt>
    </View>
  );
}

export function Chip({
  label,
  color = palette.accent,
  onPress,
  selected,
}: {
  label: string;
  color?: string;
  onPress?: () => void;
  selected?: boolean;
}) {
  const body = (
    <Txt variant="caption" weight="medium" color={color} align="center">
      {label}
    </Txt>
  );
  const chipStyle = [styles.chip, {borderColor: color, backgroundColor: softBgFor(color)}];
  if (!onPress) {
    return <View style={chipStyle}>{body}</View>;
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{selected: !!selected}}
      hitSlop={6}
      android_ripple={{color: palette.accentSoft}}
      style={({pressed}) => [...chipStyle, styles.chipPressable, pressed ? styles.pressedDim : null]}>
      {body}
    </Pressable>
  );
}

export function SectionTitle({title, action, onAction}: {title: string; action?: string; onAction?: () => void}) {
  return (
    <View style={styles.sectionTitle}>
      <View style={styles.sectionTitleMain}>
        <View style={styles.sectionTick} />
        <Txt variant="h2" weight="bold">
          {title}
        </Txt>
      </View>
      {action ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={action}
          hitSlop={8}
          style={({pressed}) => [styles.sectionAction, pressed ? styles.pressedDim : null]}>
          <Txt variant="small" weight="bold" color={palette.accent}>
            {action}
          </Txt>
        </Pressable>
      ) : null}
    </View>
  );
}

/** Screen title block: eyebrow, big title, subtitle, optional trailing node. */
export function ScreenHeader({
  title,
  subtitle,
  eyebrow,
  trailing,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <View style={styles.header}>
      <View style={shared.flex1}>
        {eyebrow ? (
          <Txt variant="overline" weight="bold" color={palette.accent}>
            {eyebrow}
          </Txt>
        ) : null}
        <Txt variant="h1" weight="bold" mt={eyebrow ? 'xs' : undefined}>
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="small" color={palette.muted} mt="xs">
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {trailing}
    </View>
  );
}

/** Elevated hero panel with accent edge — dashboard / result summaries. */
export function Hero({
  children,
  style,
  accentColor = palette.accent,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  accentColor?: string;
}) {
  return (
    <View style={[styles.hero, elevation.raised, style]}>
      <View style={[styles.heroEdge, {backgroundColor: accentColor}]} />
      <View style={styles.heroBody}>{children}</View>
    </View>
  );
}

/**
 * Standard tappable list row: title, optional subtitle/meta, trailing node
 * (count/badge) and a forward chevron. The one row shape used app-wide.
 */
export function ListRow({
  title,
  subtitle,
  meta,
  trailing,
  onPress,
  style,
  titleLines = 2,
  subtitleLines = 2,
  showChevron = true,
}: {
  title: string;
  subtitle?: string;
  meta?: string;
  trailing?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  titleLines?: number;
  subtitleLines?: number;
  showChevron?: boolean;
}) {
  return (
    <Card
      onPress={onPress}
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      style={{...styles.listRow, ...style}}>
      <View style={shared.flex1}>
        {meta ? (
          <Txt variant="overline" weight="bold" color={palette.accent}>
            {meta}
          </Txt>
        ) : null}
        <Txt variant="body" weight="bold" numberOfLines={titleLines} mt={meta ? 'xs' : undefined}>
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="small" color={palette.muted} numberOfLines={subtitleLines} mt="xs">
            {subtitle}
          </Txt>
        ) : null}
      </View>
      {trailing}
      {onPress && showChevron ? <Chevron /> : null}
    </Card>
  );
}

/** Big number + label tile for dashboards and result screens. */
export function StatTile({
  value,
  label,
  color = palette.accent,
  style,
}: {
  value: string | number;
  label: string;
  color?: string;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.statTile, style]} accessibilityLabel={`${label}: ${value}`}>
      <Txt variant="h1" weight="bold" color={color} align="center">
        {value}
      </Txt>
      <Txt variant="caption" color={palette.muted} align="center" mt="xs" numberOfLines={2}>
        {label}
      </Txt>
    </View>
  );
}

export function SearchBar({value, onChange, placeholder}: {value: string; onChange: (v: string) => void; placeholder: string}) {
  const lang = useLang();
  return (
    <View style={styles.searchWrap}>
      <View style={styles.searchIcon} accessibilityElementsHidden importantForAccessibility="no">
        <View style={styles.searchLens} />
        <View style={styles.searchHandle} />
      </View>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={palette.faint}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        style={[
          styles.search,
          fontFor(lang, 'regular'),
          lang === 'fa' ? styles.inputRtl : styles.inputLtr,
        ]}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChange('')}
          accessibilityRole="button"
          accessibilityLabel={lang === 'fa' ? 'پاک کردن جستجو' : 'Clear search'}
          hitSlop={8}
          style={({pressed}) => [styles.clearBtn, pressed ? styles.pressedDim : null]}>
          <Txt variant="body" weight="bold" color={palette.muted} align="center">
            ✕
          </Txt>
        </Pressable>
      ) : null}
    </View>
  );
}

export function EmptyState({title, body, glyph = '◎'}: {title: string; body?: string; glyph?: string}) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyGlyph}>
        <Txt variant="h1" color={palette.faint} align="center">
          {glyph}
        </Txt>
      </View>
      <Txt variant="h3" weight="bold" color={palette.muted} align="center" mt="md">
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

export function PrimaryButton({
  label,
  onPress,
  disabled,
  variant = 'primary',
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}) {
  const isPrimary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{disabled: !!disabled}}
      android_ripple={{color: palette.accentSoft}}
      style={({pressed}) => [
        styles.button,
        isPrimary ? styles.buttonPrimary : variant === 'danger' ? styles.buttonDanger : styles.buttonSecondary,
        isPrimary && !disabled ? elevation.button : null,
        pressed && !disabled ? styles.buttonPressed : null,
        disabled ? styles.disabled : null,
      ]}>
      <Txt
        variant="body"
        weight="bold"
        color={isPrimary ? palette.onAccent : variant === 'danger' ? palette.red : palette.accent}
        align="center">
        {label}
      </Txt>
    </Pressable>
  );
}

export function ProgressBar({
  value,
  color = palette.accent,
  accessibilityLabel,
}: {
  value: number;
  color?: string;
  accessibilityLabel?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <View
      style={styles.barTrack}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{min: 0, max: 100, now: clamped}}>
      <View style={[styles.barFill, {width: `${clamped}%`, backgroundColor: color}]} />
    </View>
  );
}

export const shared = StyleSheet.create({
  flex1: {flex: 1},
  ctaWrap: {marginTop: spacing.xl, width: '100%'},
  mono: {fontFamily: 'monospace'},
  root: {flex: 1, backgroundColor: palette.bg},
  content: {
    padding: layout.screenPadding,
    paddingBottom: layout.screenBottom,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
  },
  listContent: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: layout.screenBottom,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
  },
  chipRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md},
  rowGap: {marginBottom: spacing.sm},
  centered: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xxl},
});

const styles = StyleSheet.create({
  dir: {flex: 1, backgroundColor: palette.bg},
  rtl: {direction: 'rtl'},
  ltr: {direction: 'ltr'},
  textRtl: {textAlign: 'right', writingDirection: 'rtl'},
  textLtr: {textAlign: 'left', writingDirection: 'ltr'},
  inputRtl: {textAlign: 'right', writingDirection: 'rtl'},
  inputLtr: {textAlign: 'left', writingDirection: 'ltr'},
  chevron: {minWidth: 20},
  card: {
    backgroundColor: palette.card,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  cardPressable: {minHeight: layout.touchMin, overflow: 'hidden'},
  cardPressed: {backgroundColor: palette.cardPressed, borderColor: palette.border, opacity: 0.92},
  disabled: {opacity: 0.45},
  pressedDim: {opacity: 0.65},
  badge: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
    minWidth: 32,
    alignItems: 'center',
  },
  chip: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    marginEnd: spacing.sm,
    marginBottom: spacing.sm,
    justifyContent: 'center',
  },
  chipPressable: {minHeight: 40},
  sectionTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    minHeight: layout.touchMin,
  },
  sectionTitleMain: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1},
  sectionTick: {width: 4, height: 22, borderRadius: radius.pill, backgroundColor: palette.accent},
  sectionAction: {minHeight: layout.touchMin, justifyContent: 'center', paddingHorizontal: spacing.sm},
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.lg,
    paddingTop: spacing.xs,
  },
  hero: {
    backgroundColor: palette.cardElevated,
    borderColor: palette.border,
    borderWidth: 1,
    borderRadius: radius.xl,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  heroEdge: {width: 5},
  heroBody: {flex: 1, padding: spacing.lg},
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
    minHeight: layout.rowMinHeight,
  },
  statTile: {
    backgroundColor: palette.surface,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    minHeight: 84,
    justifyContent: 'center',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    minHeight: layout.inputHeight,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  searchIcon: {width: 22, height: 22, alignItems: 'center', justifyContent: 'center'},
  searchLens: {
    width: 13,
    height: 13,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: palette.faint,
  },
  searchHandle: {
    position: 'absolute',
    width: 7,
    height: 2,
    borderRadius: radius.pill,
    backgroundColor: palette.faint,
    transform: [{rotate: '45deg'}],
    bottom: 2,
    end: 1,
  },
  search: {
    flex: 1,
    color: palette.text,
    fontSize: 15,
    minHeight: layout.inputHeight - 2,
    paddingVertical: spacing.sm,
  },
  clearBtn: {
    minWidth: layout.touchMin,
    minHeight: layout.touchMin,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.chipBg,
  },
  empty: {
    padding: spacing.xxl,
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: radius.lg,
    marginVertical: spacing.md,
  },
  emptyGlyph: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: palette.chipBg,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    borderRadius: radius.lg,
    minHeight: layout.buttonHeight,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buttonPrimary: {backgroundColor: palette.accent, borderColor: palette.accent},
  buttonSecondary: {backgroundColor: palette.accentSoft, borderColor: palette.accentDim},
  buttonDanger: {backgroundColor: palette.dangerBg, borderColor: palette.dangerBorder},
  buttonPressed: {opacity: 0.88, transform: [{scale: 0.99}]},
  barTrack: {
    height: 8,
    backgroundColor: palette.track,
    borderRadius: radius.pill,
    overflow: 'hidden',
    marginVertical: spacing.sm,
  },
  barFill: {height: 8, borderRadius: radius.pill},
});
