// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Practice hub: the interactive trainers + the user's bookmarks.
import React from 'react';
import {SectionList} from 'react-native';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {StackScreenProps} from '@react-navigation/stack';
import {COLLECTIONS} from '../collections';
import {t} from '../i18n';
import {useProgress} from '../store';
import {shared, Badge, Dir, EmptyState, ListRow, ScreenHeader, SectionTitle} from '../components/ui';
import type {RootStackParamList, TabParamList} from '../navigation';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Practice'>, StackScreenProps<RootStackParamList>>;

export default function PracticeScreen({navigation}: Props) {
  const {lang, xp, quizBest, simulatorBest, healthScore, bookmarks} = useProgress();

  const trainers: {screen: 'Quiz' | 'Simulator' | 'Heatmap' | 'Flashcards' | 'Health'; key: 'quiz' | 'simulator' | 'heatmap' | 'flashcards' | 'health'; descEn: string; descFa: string; result?: string}[] = [
    {screen: 'Quiz', key: 'quiz', descEn: '40 questions, instant feedback, XP.', descFa: '۴۰ سوال، بازخورد فوری، امتیاز.', result: quizBest > 0 ? `${quizBest}%` : undefined},
    {screen: 'Simulator', key: 'simulator', descEn: 'Timed incidents — triage, investigate, contain.', descFa: 'حادثه‌های زمان‌دار — تریاژ، تحقیق، مهار.', result: simulatorBest !== null ? `${simulatorBest}%` : undefined},
    {screen: 'Heatmap', key: 'heatmap', descEn: 'Mark ATT&CK techniques learned. See your gaps.', descFa: 'تکنیک‌های اتک را علامت بزن. نقطه‌های کور را ببین.', result: undefined},
    {screen: 'Flashcards', key: 'flashcards', descEn: 'Glossary + ATT&CK IDs, spaced repetition.', descFa: 'واژه‌نامه و شناسه‌های اتک، تکرار با فاصله.', result: undefined},
    {screen: 'Health', key: 'health', descEn: 'Score an organisation’s security posture.', descFa: 'وضعیت امنیتی یک سازمان را امتیاز بده.', result: healthScore !== null ? `${healthScore}%` : undefined},
  ];

  type Trainer = (typeof trainers)[number];
  const sections: {key: string; title: string; data: (Trainer | string)[]}[] = [
    {key: 'trainers', title: lang === 'fa' ? 'مربی‌ها' : 'Trainers', data: trainers},
    {key: 'bookmarks', title: t('myBookmarks', lang), data: bookmarks.slice(0, 20)},
  ];

  return (
    <Dir>
      <SectionList
        style={shared.root}
        sections={sections}
        keyExtractor={(item, index) => (typeof item === 'string' ? item : item.screen) + index}
        contentContainerStyle={shared.content}
        stickySectionHeadersEnabled={false}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        windowSize={8}
        removeClippedSubviews
        ListHeaderComponent={
          <ScreenHeader
            title={t('practice', lang)}
            subtitle={`${xp} ${t('xp', lang)} · ${lang === 'fa' ? 'تمرین یعنی یادگیری واقعی.' : 'Practice is real learning.'}`}
          />
        }
        renderSectionHeader={({section}) => <SectionTitle title={section.title} />}
        renderItem={({item, section}) => {
          if (section.key === 'trainers') {
            const tr = item as Trainer;
            return (
              <ListRow
                title={t(tr.key, lang)}
                subtitle={lang === 'fa' ? tr.descFa : tr.descEn}
                trailing={tr.result ? <Badge label={tr.result} /> : undefined}
                onPress={() => navigation.navigate(tr.screen)}
              />
            );
          }
          const b = item as string;
          const [cid, rawId] = b.split(':');
          const c = (COLLECTIONS as Record<string, (typeof COLLECTIONS)['branches']>)[cid];
          if (!c) return null;
          const idx = c.items.findIndex((it, i) => String(c.itemId(it, i)) === rawId);
          if (idx < 0) return null;
          return (
            <ListRow
              title={c.title(c.items[idx], lang)}
              subtitle={t(c.titleKey, lang)}
              subtitleLines={1}
              onPress={() => navigation.navigate('Detail', {collectionId: cid as never, index: idx})}
            />
          );
        }}
        renderSectionFooter={({section}) =>
          section.key === 'bookmarks' && bookmarks.length === 0 ? (
            <EmptyState title={t('emptyBookmarks', lang)} />
          ) : null
        }
      />
    </Dir>
  );
}
