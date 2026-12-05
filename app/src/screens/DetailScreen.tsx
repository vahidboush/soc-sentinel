// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Generic detail screen — renders ANY collection item from the registry:
// strings, code blocks (queries / samples), string lists, nested objects.
// Bookmark + personal note live at the bottom of every item.
import React, {useState} from 'react';
import {ScrollView, StyleSheet, TextInput, View} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {COLLECTIONS, HIDDEN_DETAIL_KEYS, labelFor} from '../collections';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {fontFor, palette, radius, spacing} from '../theme';
import {shared, Dir, Card, Chip, EmptyState, Hero, PrimaryButton, Txt} from '../components/ui';
import type {RootStackParamList} from '../navigation';

type Props = StackScreenProps<RootStackParamList, 'Detail'>;

function isCodeKey(key: string): boolean {
  return /query|sample|code|command|log/i.test(key);
}

export default function DetailScreen({route, navigation}: Props) {
  const {collectionId, index} = route.params;
  const collection = COLLECTIONS[collectionId];
  const item = collection.items[index];
  const {lang, bookmarks, toggleBookmark, notes, setNote} = useProgress();
  const [noteDraft, setNoteDraft] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);

  const id = item ? `${collectionId}:${collection.itemId(item, index)}` : '';
  const isBookmarked = bookmarks.includes(id);
  const savedNote = notes[id] ?? '';

  React.useLayoutEffect(() => {
    if (item) navigation.setOptions({title: collection.title(item, lang)});
  }, [navigation, collection, item, lang]);

  if (!item) {
    return (
      <Dir>
        <View style={shared.content}>
          <EmptyState title={t('errorLoading', lang)} />
        </View>
      </Dir>
    );
  }

  // Visible fields: current-language variant only for _en/_fa pairs.
  const fields = Object.entries(item).filter(([key]) => {
    if (HIDDEN_DETAIL_KEYS.has(key)) return false;
    if (key.endsWith('_en') && lang === 'fa') return false;
    if (key.endsWith('_fa') && lang === 'en') return false;
    if (key === 'title' || key === 'title_en' || key === 'title_fa') return false;
    return true;
  });

  return (
    <ScrollView style={shared.root} contentContainerStyle={shared.content} keyboardShouldPersistTaps="handled">
      <Dir>
        <Hero>
          <Txt variant="h1" weight="bold">
            {collection.title(item, lang)}
          </Txt>
          <Txt variant="body" color={palette.textSoft} mt="sm">
            {collection.subtitle(item, lang)}
          </Txt>
          <View style={shared.chipRow}>
          {collection.badge?.(item) ? <Chip label={collection.badge(item)!} color={palette.accent} /> : null}
          <Chip
            label={isBookmarked ? t('bookmarked', lang) : t('bookmark', lang)}
            color={palette.amber}
            selected={isBookmarked}
            onPress={() => toggleBookmark(id)}
          />
          </View>
        </Hero>

        {fields.map(([key, value]) => (
          <Card key={key} style={styles.fieldCard}>
            <Txt variant="overline" weight="bold" color={palette.accent}>
              {labelFor(key)}
            </Txt>
            <FieldValue fieldKey={key} value={value} />
          </Card>
        ))}

        {/* Personal note */}
        <Card style={styles.noteCard}>
          <Txt variant="h3" weight="bold">
            {t('myNotes', lang)}
          </Txt>
          {savedNote ? (
            <Txt variant="body" color={palette.textSoft} mt="sm">
              {savedNote}
            </Txt>
          ) : null}
          {noteOpen ? (
            <>
              <TextInput
                value={noteDraft}
                onChangeText={setNoteDraft}
                placeholder={t('addNote', lang)}
                placeholderTextColor={palette.faint}
                accessibilityLabel={t('addNote', lang)}
                multiline
                style={[styles.noteInput, fontFor(lang, 'regular'), lang === 'fa' ? styles.inputRtl : styles.inputLtr]}
              />
              <PrimaryButton
                label={t('save', lang)}
                onPress={() => {
                  setNote(id, noteDraft);
                  setNoteOpen(false);
                }}
              />
            </>
          ) : (
            <PrimaryButton
              label={savedNote ? t('save', lang) : t('addNote', lang)}
              onPress={() => {
                setNoteDraft(savedNote);
                setNoteOpen(true);
              }}
            />
          )}
        </Card>

        <Txt variant="caption" color={palette.faint} align="center" mt="xxl">
          {pick(item, 'source', lang) || 'SOC Sentinel by VahidBoush'}
        </Txt>
      </Dir>
    </ScrollView>
  );
}

function FieldValue({fieldKey, value}: {fieldKey: string; value: unknown}) {
  if (typeof value === 'string') {
    if (isCodeKey(fieldKey)) {
      return (
        <View style={styles.code}>
          <Txt variant="small" color={palette.textSoft} style={shared.mono}>
            {value}
          </Txt>
        </View>
      );
    }
    return (
      <Txt variant="body" color={palette.textSoft} mt="xs">
        {value}
      </Txt>
    );
  }
  if (typeof value === 'number') {
    return (
      <Txt variant="body" color={palette.textSoft} mt="xs">
        {String(value)}
      </Txt>
    );
  }
  if (Array.isArray(value)) {
    const strs = value.map(v => (typeof v === 'object' ? JSON.stringify(v) : String(v)));
    if (strs.length === 0) return null;
    return (
      <View style={styles.fieldBody}>
        {strs.map((s, i) => (
          <View key={i} style={styles.bulletRow}>
            <Txt variant="body" color={palette.accent}>
              {'•  '}
            </Txt>
            <Txt variant="body" color={palette.textSoft} style={shared.flex1}>
              {s}
            </Txt>
          </View>
        ))}
      </View>
    );
  }
  if (value && typeof value === 'object') {
    return (
      <View style={styles.fieldBody}>
        {Object.entries(value as Record<string, unknown>).map(([k, v]) => (
          <Txt key={k} variant="small" color={palette.textSoft}>
            {labelFor(k)}: {typeof v === 'string' ? v : JSON.stringify(v)}
          </Txt>
        ))}
      </View>
    );
  }
  return null;
}

const styles = StyleSheet.create({
  fieldCard: {marginTop: spacing.sm},
  fieldBody: {marginTop: spacing.xs},
  noteCard: {marginTop: spacing.xl, borderColor: palette.border},
  code: {
    backgroundColor: palette.codeBg,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  bulletRow: {flexDirection: 'row', marginBottom: spacing.sm},
  noteInput: {
    backgroundColor: palette.codeBg,
    borderColor: palette.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    color: palette.text,
    fontSize: 15,
    minHeight: 96,
    marginVertical: spacing.md,
    textAlignVertical: 'top',
  },
  inputRtl: {textAlign: 'right', writingDirection: 'rtl'},
  inputLtr: {textAlign: 'left', writingDirection: 'ltr'},
});
