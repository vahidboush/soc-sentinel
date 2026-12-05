// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Learn tab: the library directory — every collection in one place, each
// with its item count. Tapping opens the searchable collection list.
import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {StackScreenProps} from '@react-navigation/stack';
import {counts} from '../data';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Badge, Dir, ListRow, ScreenHeader, SectionTitle} from '../components/ui';
import {COLLECTIONS, CollectionId} from '../collections';
import type {RootStackParamList, TabParamList} from '../navigation';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Learn'>, StackScreenProps<RootStackParamList>>;

const ORDER: {id: CollectionId; count: number}[] = [
  {id: 'branches', count: counts.branches},
  {id: 'vectors', count: counts.vectors},
  {id: 'rules', count: counts.rules},
  {id: 'cases', count: counts.cases},
  {id: 'solutions', count: counts.solutions},
  {id: 'labs', count: counts.labs},
  {id: 'exams', count: counts.exams},
  {id: 'tools', count: counts.tools},
  {id: 'glossary', count: counts.glossary},
  {id: 'playbooks', count: counts.playbooks},
  {id: 'framework', count: 6},
  {id: 'logs', count: 7},
  {id: 'leadership', count: 9},
  {id: 'redteam', count: 6},
  {id: 'platforms', count: 4},
];

export default function LearnScreen({navigation}: Props) {
  const {lang} = useProgress();
  return (
    <Dir>
      <FlatList
        style={shared.root}
        data={ORDER}
        keyExtractor={({id}) => id}
        contentContainerStyle={shared.content}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        windowSize={8}
        removeClippedSubviews
        ListHeaderComponent={
          <>
            <ScreenHeader
              title={t('learn', lang)}
              subtitle={
                lang === 'fa'
                  ? 'همه‌ی محتوای آموزشی — هر بخش را باز کن و جستجو کن.'
                  : 'The whole library — open any section and search inside it.'
              }
            />
            <SectionTitle title={t('overview', lang)} />
          </>
        }
        renderItem={({item: {id, count}}) => {
          const c = COLLECTIONS[id];
          const first = c.items[0];
          return (
            <ListRow
              title={t(c.titleKey, lang)}
              subtitle={first ? c.subtitle(first, lang) : undefined}
              subtitleLines={1}
              trailing={<Badge label={String(count)} />}
              onPress={() => navigation.navigate('Collection', {collectionId: id})}
            />
          );
        }}
        ListFooterComponent={
          <ListRow
            title={t('mitre', lang)}
            subtitle={lang === 'fa' ? '۱۵ تاکتیک نسخه ۱۹ — نقشه حرارتی پوشش' : '15 v19 tactics — coverage heatmap'}
            style={styles.mitreRow}
            onPress={() => navigation.navigate('Mitre')}
          />
        }
      />
    </Dir>
  );
}

const styles = StyleSheet.create({
  mitreRow: {marginTop: spacing.sm, borderColor: palette.accentDim, backgroundColor: palette.accentSoft},
});
