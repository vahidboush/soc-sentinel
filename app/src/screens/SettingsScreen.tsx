// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Settings: language, about / branding / build ID, data sources, reset.
import React, {useState} from 'react';
import {Alert, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {BRAND} from '../branding';
import {counts} from '../data';
import {t} from '../i18n';
import {useProgress, levelFor} from '../store';
import {layout, palette, radius, spacing} from '../theme';
import {shared, Dir, Card, Hero, PrimaryButton, ScreenHeader, SectionTitle, Txt} from '../components/ui';

export default function SettingsScreen() {
  const {lang, setLang, xp, resetAll} = useProgress();
  const [resetDone, setResetDone] = useState(false);

  const confirmReset = () => {
    Alert.alert(t('resetProgress', lang), t('resetConfirm', lang), [
      {text: t('cancel', lang), style: 'cancel'},
      {
        text: t('confirm', lang),
        style: 'destructive',
        onPress: () => {
          resetAll();
          setResetDone(true);
        },
      },
    ]);
  };

  return (
    <ScrollView style={shared.root} contentContainerStyle={shared.content}>
      <Dir>
        <ScreenHeader title={t('settings', lang)} />

        <SectionTitle title={t('language', lang)} />
        <View style={styles.langRow}>
          {(['fa', 'en'] as const).map(l => {
            const active = lang === l;
            return (
              <Pressable
                key={l}
                onPress={() => setLang(l)}
                accessibilityRole="button"
                accessibilityLabel={l === 'fa' ? 'فارسی' : 'English'}
                accessibilityState={{selected: active}}
                android_ripple={{color: palette.accentSoft}}
                style={({pressed}) => [
                  styles.langBtn,
                  active ? styles.langBtnActive : styles.langBtnIdle,
                  pressed ? styles.pressed : null,
                ]}>
                <Txt variant="body" weight="bold" color={active ? palette.accent : palette.text} align="center">
                  {l === 'fa' ? 'فارسی' : 'English'}
                </Txt>
              </Pressable>
            );
          })}
        </View>
        <Txt variant="small" color={palette.muted} mt="sm">
          {lang === 'fa'
            ? 'فونت فارسی: صمیم (Samim). همه‌ی متن‌های فارسی با صمیم نمایش داده می‌شوند.'
            : 'Persian font: Samim. All Persian text renders in Samim.'}
        </Txt>

        <SectionTitle title={t('about', lang)} />
        <Hero>
          <Txt variant="h2" weight="bold">
            {BRAND.appName} by {BRAND.owner}
          </Txt>
          <Txt variant="body" color={palette.textSoft} mt="xs">
            {lang === 'fa' ? BRAND.taglineFa : BRAND.taglineEn}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="md">
            {t('version', lang)}: {BRAND.version} · {t('buildId', lang)}: {BRAND.buildId}
          </Txt>
          <Txt variant="small" color={palette.muted}>
            {BRAND.copyright}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="sm">
            {xp} {t('xp', lang)} · {levelFor(xp)}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="sm">
            {counts.branches} {t('branches', lang)} · {counts.vectors} {t('vectors', lang)} · {counts.rules}{' '}
            {t('rules', lang)} · {counts.cases} {t('cases', lang)} · {counts.questions} {t('quiz', lang)}
          </Txt>
        </Hero>

        <SectionTitle title={t('dataSources', lang)} />
        <Card>
          <Txt variant="small" color={palette.textSoft}>
            {t('sourcesNote', lang)}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="sm">
            {t('offlineNote', lang)}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="xs">
            {t('noTrackingNote', lang)}
          </Txt>
        </Card>

        <SectionTitle title={t('resetProgress', lang)} />
        <PrimaryButton label={t('resetProgress', lang)} onPress={confirmReset} variant="danger" />
        {resetDone ? (
          <Txt variant="small" color={palette.green} align="center" mt="sm">
            {t('done', lang)}
          </Txt>
        ) : null}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  langRow: {flexDirection: 'row', gap: spacing.md},
  langBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.lg,
    minHeight: layout.buttonHeight,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBtnActive: {backgroundColor: palette.accentSoft, borderColor: palette.accent},
  langBtnIdle: {backgroundColor: palette.surface, borderColor: palette.borderSoft},
  pressed: {opacity: 0.75},
});
