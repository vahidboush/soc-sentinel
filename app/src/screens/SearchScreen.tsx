// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Global search: one query across every collection, grouped by section.
import React, {useMemo} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {COLLECTIONS, CollectionId} from '../collections';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {Dir, Card, EmptyState, SectionTitle, Txt} from '../components/ui';
import type {RootStackParamList} from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

export default function SearchScreen({route, navigation}: Props) {
  const {query} = route.params;
  const {lang} = useProgress();
  const needle = query.toLowerCase();

  const groups = useMemo(
    () =>
      (Object.keys(COLLECTIONS) as CollectionId[])
        .map(cid => {
          const c = COLLECTIONS[cid];
          const hits = c.items
            .map((item, index) => ({item, index}))
            .filter(({item}) => c.searchText(item).toLowerCase().includes(needle))
            .slice(0, 5);
          return {cid, c, hits};
        })
        .filter(g => g.hits.length > 0),
    [needle],
  );

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="small" color={palette.muted}>
          “{query}” · {groups.reduce((n, g) => n + g.hits.length, 0)} {lang === 'fa' ? 'نتیجه' : 'results'}
        </Txt>
        {groups.length === 0 ? (
          <EmptyState title={t('emptySearch', lang)} />
        ) : (
          groups.map(({cid, c, hits}) => (
            <View key={cid}>
              <SectionTitle title={t(c.titleKey, lang)} />
              {hits.map(({item, index}) => (
                <Card
                  key={index}
                  style={{marginBottom: spacing.sm}}
                  onPress={() => navigation.navigate('Detail', {collectionId: cid, index})}>
                  <Txt variant="body" weight="bold" numberOfLines={2}>
                    {c.title(item, lang)}
                  </Txt>
                  <Txt variant="small" color={palette.muted} numberOfLines={2} mt="xs">
                    {c.subtitle(item, lang)}
                  </Txt>
                </Card>
              ))}
            </View>
          ))
        )}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
});
