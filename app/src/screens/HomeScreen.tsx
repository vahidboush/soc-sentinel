// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Home dashboard: daily briefing, library stats, quick actions, continue
// learning, today's case study. The first thing the user sees — designed,
// not assembled.
import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {StackScreenProps} from '@react-navigation/stack';
import {BRAND} from '../branding';
import {counts, data} from '../data';
import {pick, t} from '../i18n';
import {useProgress, levelFor} from '../store';
import {palette, radius, spacing} from '../theme';
import {shared, Dir, Card, Chip, Hero, ListRow, PrimaryButton, ProgressBar, SearchBar, SectionTitle, StatTile, Txt} from '../components/ui';
import type {RootStackParamList, TabParamList} from '../navigation';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Home'>, StackScreenProps<RootStackParamList>>;

export default function HomeScreen({navigation}: Props) {
  const {lang, xp, completedLessons, quizBest} = useProgress();
  const [q, setQ] = useState('');

  const todaysCase = useMemo(() => {
    const day = new Date().getDate();
    return data.cases[day % data.cases.length];
  }, []);

  const nextLesson = useMemo(() => {
    const phases = (data.lessons.phases as {title_en: string; title_fa: string; desc_en: string; desc_fa: string}[]) ?? [];
    const idx = Math.min(completedLessons.length, phases.length - 1);
    return phases[idx];
  }, [completedLessons]);

  const stats: [string, number][] = [
    [t('branches', lang), counts.branches],
    [t('vectors', lang), counts.vectors],
    [t('rules', lang), counts.rules],
    [t('cases', lang), counts.cases],
    [t('labs', lang), counts.labs],
    [t('glossary', lang), counts.glossary],
  ];

  return (
    <ScrollView style={shared.root} contentContainerStyle={shared.content} keyboardShouldPersistTaps="handled">
      <Dir>
        {/* Brand header */}
        <View style={styles.brandRow}>
          <View style={shared.flex1}>
            <Txt variant="overline" weight="bold" color={palette.accent}>
              {BRAND.owner}
            </Txt>
            <Txt variant="display" weight="bold" mt="xs">
              {lang === 'fa' ? BRAND.appNameFa : BRAND.appName}
            </Txt>
            <Txt variant="small" color={palette.muted}>
              {lang === 'fa' ? BRAND.taglineFa : BRAND.taglineEn}
            </Txt>
          </View>
          <View style={styles.xpBadge}>
            <Txt variant="caption" weight="bold" color={palette.accent}>
              {xp} {t('xp', lang)}
            </Txt>
            <Txt variant="caption" color={palette.muted}>
              {levelFor(xp)}
            </Txt>
          </View>
        </View>

        <SearchBar
          value={q}
          onChange={setQ}
          placeholder={t('searchPlaceholder', lang)}
        />
        {q.trim().length > 0 ? (
          <View style={styles.searchCta}>
            <PrimaryButton label={t('search', lang)} onPress={() => navigation.navigate('Search', {query: q.trim()})} />
          </View>
        ) : null}

        {/* Daily briefing */}
        <SectionTitle title={t('dailyBrief', lang)} />
        <Hero>
          <Txt variant="overline" weight="bold" color={palette.accent}>
            MITRE ATT&CK v19 · NIST SP 800-61 Rev 3
          </Txt>
          <Txt variant="h2" weight="bold" mt="sm">
            {lang === 'fa'
              ? '۱۵ تاکتیک، ۲۴ جلسه، ۱۸ رول تشخیص — همه آفلاین'
              : '15 tactics, 24 lessons, 18 detection rules — all offline'}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="sm">
            {t('sourcesNote', lang)}
          </Txt>
          <View style={styles.chipRow}>
            <Chip label={`KEV 1,811`} color={palette.amber} />
            <Chip label={`DBIR 2026: ${lang === 'fa' ? 'اکسپلویت ۳۱٪' : 'exploit 31%'}`} color={palette.red} />
            <Chip label={t('offlineNote', lang)} color={palette.green} />
          </View>
        </Hero>

        {/* Library stats */}
        <SectionTitle title={t('overview', lang)} />
        <View style={styles.statGrid}>
          {stats.map(([label, n]) => (
            <StatTile key={label} value={n} label={label} style={styles.statCell} />
          ))}
        </View>
        {quizBest > 0 ? (
          <View style={styles.quizBest}>
            <Txt variant="small" color={palette.muted}>
              {t('quiz', lang)} · {t('score', lang)}: {quizBest}%
            </Txt>
            <ProgressBar value={quizBest} />
          </View>
        ) : null}

        {/* Quick actions */}
        <SectionTitle title={t('quickActions', lang)} />
        <View style={styles.actionGrid}>
          {(
            [
              ['Simulator', 'simulator'],
              ['Quiz', 'quiz'],
              ['Heatmap', 'heatmap'],
              ['Flashcards', 'flashcards'],
              ['Health', 'health'],
              ['Mitre', 'mitre'],
            ] as const
          ).map(([screen, key]) => (
            <Card
              key={screen}
              style={styles.actionCell}
              onPress={() => navigation.navigate(screen as never)}>
              <View style={styles.actionDot} />
              <Txt variant="body" weight="bold" align="center" mt="sm">
                {t(key, lang)}
              </Txt>
            </Card>
          ))}
        </View>

        {/* Continue learning */}
        {nextLesson ? (
          <>
            <SectionTitle title={t('continueLearning', lang)} />
            <ListRow
              meta={lang === 'fa' ? `فاز ${completedLessons.length + 1}` : `Phase ${completedLessons.length + 1}`}
              title={lang === 'fa' ? nextLesson.title_fa : nextLesson.title_en}
              subtitle={lang === 'fa' ? nextLesson.desc_fa : nextLesson.desc_en}
              subtitleLines={3}
              onPress={() => navigation.navigate('Collection', {collectionId: 'branches'})}
            />
          </>
        ) : null}

        {/* Today's case */}
        <SectionTitle title={t('todaysCase', lang)} />
        <ListRow
          meta={`${String(todaysCase.year)} · ${String(todaysCase.attck)}`}
          title={pick(todaysCase, 'title', lang)}
          subtitle={pick(todaysCase, 'impact', lang)}
          subtitleLines={3}
          onPress={() =>
            navigation.navigate('Detail', {
              collectionId: 'cases',
              index: data.cases.indexOf(todaysCase),
            })
          }
        />

        <Txt variant="caption" color={palette.faint} align="center" mt="xxl">
          {BRAND.appName} by {BRAND.owner} · {BRAND.buildId}
        </Txt>
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  brandRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.md, marginBottom: spacing.lg},
  xpBadge: {
    backgroundColor: palette.accentSoft,
    borderColor: palette.accentDim,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    minWidth: 92,
    minHeight: 64,
    justifyContent: 'center',
  },
  searchCta: {marginTop: spacing.md},
  chipRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md},
  statGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm},
  statCell: {width: '31.5%', flexGrow: 1},
  quizBest: {marginTop: spacing.md},
  actionGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm},
  actionCell: {width: '48.5%', flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xl, minHeight: 96},
  actionDot: {width: 10, height: 10, borderRadius: radius.pill, backgroundColor: palette.accent},
});
