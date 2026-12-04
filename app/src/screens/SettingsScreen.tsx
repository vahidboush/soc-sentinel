// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Settings: language, about / branding / build ID, data sources, reset.
import React, {useState} from 'react';
import {Alert, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {BRAND} from '../branding';
import {counts} from '../data';
import {t} from '../i18n';
import {useProgress, levelFor} from '../store';
import {palette, radius, spacing} from '../theme';
import {Dir, Card, SectionTitle, Txt} from '../components/ui';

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
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          {t('settings', lang)}
        </Txt>

        <SectionTitle title={t('language', lang)} />
        <View style={styles.langRow}>
          {(['fa', 'en'] as const).map(l => {
            const active = lang === l;
            return (
              <Pressable
                key={l}
                onPress={() => setLang(l)}
                style={[styles.langBtn, {backgroundColor: active ? palette.accentDim : palette.surface, borderColor: active ? palette.accent : palette.borderSoft}]}>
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
        <Card>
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
        </Card>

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
        <Pressable onPress={confirmReset} style={styles.resetBtn}>
          <Txt variant="body" weight="bold" color={palette.red} align="center">
            {t('resetProgress', lang)}
          </Txt>
        </Pressable>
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
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  langRow: {flexDirection: 'row', gap: spacing.md},
  langBtn: {flex: 1, borderWidth: 1, borderRadius: radius.lg, paddingVertical: spacing.md},
  resetBtn: {
    borderColor: palette.red,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
});
