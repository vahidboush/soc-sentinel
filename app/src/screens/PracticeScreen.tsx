// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Practice hub: the interactive trainers + the user's bookmarks.
import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {COLLECTIONS} from '../collections';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Dir, Card, EmptyState, SectionTitle, Txt} from '../components/ui';
import type {RootStackParamList, TabParamList} from '../navigation';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Practice'>, NativeStackScreenProps<RootStackParamList>>;

export default function PracticeScreen({navigation}: Props) {
  const {lang, xp, quizBest, simulatorBest, healthScore, bookmarks} = useProgress();

  const trainers: {screen: 'Quiz' | 'Simulator' | 'Heatmap' | 'Flashcards' | 'Health'; key: 'quiz' | 'simulator' | 'heatmap' | 'flashcards' | 'health'; descEn: string; descFa: string; result?: string}[] = [
    {screen: 'Quiz', key: 'quiz', descEn: '40 questions, instant feedback, XP.', descFa: '۴۰ سوال، بازخورد فوری، امتیاز.', result: quizBest > 0 ? `${quizBest}%` : undefined},
    {screen: 'Simulator', key: 'simulator', descEn: 'Timed incidents — triage, investigate, contain.', descFa: 'حادثه‌های زمان‌دار — تریاژ، تحقیق، مهار.', result: simulatorBest !== null ? `${simulatorBest}%` : undefined},
    {screen: 'Heatmap', key: 'heatmap', descEn: 'Mark ATT&CK techniques learned. See your gaps.', descFa: 'تکنیک‌های اتک را علامت بزن. نقطه‌های کور را ببین.', result: undefined},
    {screen: 'Flashcards', key: 'flashcards', descEn: 'Glossary + ATT&CK IDs, spaced repetition.', descFa: 'واژه‌نامه و شناسه‌های اتک، تکرار با فاصله.', result: undefined},
    {screen: 'Health', key: 'health', descEn: 'Score an organisation’s security posture.', descFa: 'وضعیت امنیتی یک سازمان را امتیاز بده.', result: healthScore !== null ? `${healthScore}%` : undefined},
  ];

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          {t('practice', lang)}
        </Txt>
        <Txt variant="small" color={palette.muted} mt="xs">
          {xp} {t('xp', lang)} · {lang === 'fa' ? 'تمرین یعنی یادگیری واقعی.' : 'Practice is real learning.'}
        </Txt>

        <SectionTitle title={lang === 'fa' ? 'مربی‌ها' : 'Trainers'} />
        {trainers.map(tr => (
          <Card key={tr.screen} style={styles.row} onPress={() => navigation.navigate(tr.screen)}>
            <View style={shared.flex1}>
              <Txt variant="body" weight="bold">
                {t(tr.key, lang)}
              </Txt>
              <Txt variant="small" color={palette.muted} mt="xs">
                {lang === 'fa' ? tr.descFa : tr.descEn}
              </Txt>
            </View>
            {tr.result ? (
              <Txt variant="h2" weight="bold" color={palette.accent}>
                {tr.result}
              </Txt>
            ) : null}
          </Card>
        ))}

        <SectionTitle title={t('myBookmarks', lang)} />
        {bookmarks.length === 0 ? (
          <EmptyState title={t('emptyBookmarks', lang)} />
        ) : (
          bookmarks.slice(0, 20).map(b => {
            const [cid, rawId] = b.split(':');
            const c = (COLLECTIONS as Record<string, (typeof COLLECTIONS)['branches']>)[cid];
            if (!c) return null;
            const idx = c.items.findIndex((it, i) => String(c.itemId(it, i)) === rawId);
            if (idx < 0) return null;
            return (
              <Card
                key={b}
                style={styles.row}
                onPress={() => navigation.navigate('Detail', {collectionId: cid as never, index: idx})}>
                <Txt variant="body" weight="bold" numberOfLines={2}>
                  {c.title(c.items[idx], lang)}
                </Txt>
                <Txt variant="caption" color={palette.muted}>
                  {t(c.titleKey, lang)}
                </Txt>
              </Card>
            );
          })
        )}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  row: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm},
});
