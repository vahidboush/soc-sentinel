// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Global search: one query across every collection, grouped by section.
import React, {useMemo} from 'react';
import {SectionList} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {COLLECTIONS, CollectionId} from '../collections';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette} from '../theme';
import {shared, Dir, EmptyState, ListRow, SectionTitle, Txt} from '../components/ui';
import type {RootStackParamList} from '../navigation';

type Props = StackScreenProps<RootStackParamList, 'Search'>;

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

  const sections = groups.map(({cid, c, hits}) => ({
    key: cid,
    cid,
    c,
    title: t(c.titleKey, lang),
    data: hits,
  }));

  return (
    <Dir>
      <SectionList
        style={shared.root}
        sections={sections}
        keyExtractor={({index}, i) => `${index}-${i}`}
        contentContainerStyle={shared.content}
        stickySectionHeadersEnabled={false}
        initialNumToRender={15}
        maxToRenderPerBatch={15}
        windowSize={8}
        removeClippedSubviews
        ListHeaderComponent={
          <Txt variant="small" color={palette.muted}>
            “{query}” · {groups.reduce((n, g) => n + g.hits.length, 0)} {lang === 'fa' ? 'نتیجه' : 'results'}
          </Txt>
        }
        ListEmptyComponent={<EmptyState title={t('emptySearch', lang)} />}
        renderSectionHeader={({section}) => <SectionTitle title={section.title} />}
        renderItem={({item: {item, index}, section}) => (
          <ListRow
            title={section.c.title(item, lang)}
            subtitle={section.c.subtitle(item, lang)}
            onPress={() => navigation.navigate('Detail', {collectionId: section.cid, index})}
          />
        )}
      />
    </Dir>
  );
}
