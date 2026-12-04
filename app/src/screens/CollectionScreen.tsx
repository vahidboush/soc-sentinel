// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Searchable collection list — virtualised FlatList, live filtering, badge
// chips. Tapping an item opens the generic Detail screen.
import React, {useMemo, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {COLLECTIONS} from '../collections';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Card, Chip, EmptyState, SearchBar, Txt} from '../components/ui';
import {severityColor} from '../theme';
import type {RootStackParamList} from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Collection'>;

export default function CollectionScreen({route, navigation}: Props) {
  const {collectionId} = route.params;
  const collection = COLLECTIONS[collectionId];
  const {lang, bookmarks} = useProgress();
  const [q, setQ] = useState('');
  const dir = lang === 'fa' ? 'rtl' : 'ltr';

  React.useLayoutEffect(() => {
    navigation.setOptions({title: t(collection.titleKey, lang)});
  }, [navigation, collection, lang]);

  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return collection.items.map((item, index) => ({item, index}));
    return collection.items
      .map((item, index) => ({item, index}))
      .filter(({item}) => collection.searchText(item).toLowerCase().includes(needle));
  }, [collection, q]);

  return (
    <View style={[styles.root, {direction: dir}]}>
      <View style={styles.searchWrap}>
        <SearchBar value={q} onChange={setQ} placeholder={t('search', lang)} />
      </View>
      <FlatList
        data={items}
        keyExtractor={({index}) => String(index)}
        contentContainerStyle={styles.list}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        windowSize={10}
        removeClippedSubviews
        ListEmptyComponent={<EmptyState title={t('emptySearch', lang)} />}
        renderItem={({item: {item, index}}) => {
          const id = collection.itemId(item, index);
          const badge = collection.badge?.(item);
          return (
            <Card style={styles.row} onPress={() => navigation.navigate('Detail', {collectionId, index})}>
              <View style={shared.flex1}>
                <Txt variant="body" weight="bold" numberOfLines={2}>
                  {collection.title(item, lang)}
                </Txt>
                <Txt variant="small" color={palette.muted} numberOfLines={2} mt="xs">
                  {collection.subtitle(item, lang)}
                </Txt>
                <View style={styles.chipRow}>
                  {badge ? (
                    <Chip
                      label={badge}
                      color={collectionId === 'rules' ? severityColor(badge) : palette.accent}
                    />
                  ) : null}
                  {bookmarks.includes(`${collectionId}:${id}`) ? (
                    <Chip label={t('bookmarked', lang)} color={palette.amber} />
                  ) : null}
                </View>
              </View>
            </Card>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  searchWrap: {padding: spacing.lg, paddingBottom: spacing.sm},
  list: {paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl},
  row: {marginBottom: spacing.sm},
  chipRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.sm},
});
