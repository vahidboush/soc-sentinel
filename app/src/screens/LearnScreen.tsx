// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Learn tab: the library directory — every collection in one place, each
// with its item count. Tapping opens the searchable collection list.
import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {counts} from '../data';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Dir, Card, SectionTitle, Txt} from '../components/ui';
import {COLLECTIONS, CollectionId} from '../collections';
import type {RootStackParamList, TabParamList} from '../navigation';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Learn'>, NativeStackScreenProps<RootStackParamList>>;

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
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          {t('learn', lang)}
        </Txt>
        <Txt variant="small" color={palette.muted} mt="xs">
          {lang === 'fa'
            ? 'همه‌ی محتوای آموزشی — هر بخش را باز کن و جستجو کن.'
            : 'The whole library — open any section and search inside it.'}
        </Txt>
        <SectionTitle title={t('overview', lang)} />
        {ORDER.map(({id, count}) => {
          const c = COLLECTIONS[id];
          const first = c.items[0];
          return (
            <Card key={id} style={styles.row} onPress={() => navigation.navigate('Collection', {collectionId: id})}>
              <View style={shared.flex1}>
                <Txt variant="body" weight="bold">
                  {t(c.titleKey, lang)}
                </Txt>
                {first ? (
                  <Txt variant="small" color={palette.muted} numberOfLines={1}>
                    {c.subtitle(first, lang)}
                  </Txt>
                ) : null}
              </View>
              <Txt variant="h2" weight="bold" color={palette.accent}>
                {count}
              </Txt>
            </Card>
          );
        })}
        <Card style={styles.mitreRow} onPress={() => navigation.navigate('Mitre')}>
          <Txt variant="body" weight="bold">
            {t('mitre', lang)}
          </Txt>
          <Txt variant="small" color={palette.muted}>
            {lang === 'fa' ? '۱۵ تاکتیک نسخه ۱۹ — نقشه حرارتی پوشش' : '15 v19 tactics — coverage heatmap'}
          </Txt>
        </Card>
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  row: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm},
  mitreRow: {marginTop: spacing.sm, borderColor: palette.accentDim},
});
