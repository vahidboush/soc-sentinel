// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Flashcards: glossary terms + ATT&CK technique IDs, shuffled, tap to flip.
// "I know this" earns XP; "still learning" puts the card back in the deck.
import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Dir, Card, EmptyState, PrimaryButton, Txt} from '../components/ui';

type Flash = {front: string; back: string; tag: string};

export default function FlashcardsScreen() {
  const {lang, addXp} = useProgress();
  const [round, setRound] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const deck = useMemo<Flash[]>(() => {
    const cards: Flash[] = data.glossary.map(g => ({
      front: lang === 'fa' ? String(g.term_fa ?? g.term) : String(g.term),
      back: pick(g, 'def', lang),
      tag: 'glossary',
    }));
    const tactics = data.mitre.tactics as Record<string, unknown>[];
    for (const tac of tactics) {
      for (const tech of (tac.techniques as string[]) ?? []) {
        cards.push({front: tech.split(' ')[0], back: tech, tag: 'att&ck'});
      }
    }
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 30);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, lang]);

  const [idx, setIdx] = useState(0);
  const card = deck[idx];

  if (!card) return <EmptyState title={t('errorLoading', lang)} />;

  const next = (knewIt: boolean) => {
    if (knewIt) {
      setKnown(k => k + 1);
      addXp(5);
    }
    setFlipped(false);
    setIdx(i => i + 1);
  };

  if (idx >= deck.length) {
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <View style={styles.centered}>
          <Txt variant="display" weight="bold" color={palette.accent} align="center">
            {known} / {deck.length}
          </Txt>
          <Txt variant="body" color={palette.muted} mt="md" align="center">
            {t('flashcards', lang)} · {t('done', lang)}
          </Txt>
          <View style={shared.ctaWrap}>
            <PrimaryButton
              label={t('tryAgain', lang)}
              onPress={() => {
                setRound(r => r + 1);
                setIdx(0);
                setKnown(0);
                setFlipped(false);
              }}
            />
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="caption" color={palette.muted}>
          {idx + 1} {t('of', lang)} {deck.length} · {known} {t('known', lang)}
        </Txt>
        <Card style={styles.flash} onPress={() => setFlipped(f => !f)}>
          <Txt variant="caption" weight="bold" color={palette.accent} align="center">
            {card.tag === 'att&ck' ? 'MITRE ATT&CK' : t('glossary', lang)}
          </Txt>
          <Txt variant="h1" weight="bold" align="center" mt="lg">
            {flipped ? card.back : card.front}
          </Txt>
          {!flipped ? (
            <Txt variant="small" color={palette.faint} align="center" mt="xl">
              {t('tapToReveal', lang)}
            </Txt>
          ) : null}
        </Card>
        {flipped ? (
          <View style={styles.row}>
            <View style={shared.flex1}>
              <PrimaryButton label={t('stillLearning', lang)} onPress={() => next(false)} />
            </View>
            <View style={shared.flex1}>
              <PrimaryButton label={t('known', lang)} onPress={() => next(true)} />
            </View>
          </View>
        ) : null}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {flex: 1, alignItems: 'center'},
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  flash: {marginTop: spacing.lg, minHeight: 280, justifyContent: 'center', padding: spacing.xl},
  row: {flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg},
});
