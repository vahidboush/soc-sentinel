// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// ATT&CK Coverage Heatmap: all 15 v19 tactics + their techniques. Tap a
// technique to mark it learned; coverage per tactic + total shows the gaps.
// v18 (14 tactics, Defense Evasion) is shown only as labelled history.
import React, {useMemo, useState} from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {layout, palette, radius, spacing} from '../theme';
import {shared, Chevron, Dir, Card, ProgressBar, ScreenHeader, SectionTitle, Txt} from '../components/ui';

type Tactic = Record<string, unknown>;

export default function HeatmapScreen() {
  const {lang, heatmapLearned, toggleHeatmap, addXp} = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const tactics = data.mitre.tactics as Tactic[];

  const total = useMemo(
    () => tactics.reduce((n, tactic) => n + ((tactic.techniques as string[])?.length ?? 0), 0),
    [tactics],
  );
  const learnedCount = heatmapLearned.length;
  const coverage = Math.round((learnedCount / Math.max(1, total)) * 100);

  return (
    <Dir>
      <FlatList
        style={shared.root}
        data={tactics}
        keyExtractor={tactic => pick(tactic, 'name', lang)}
        contentContainerStyle={shared.content}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={8}
        removeClippedSubviews
        ListHeaderComponent={
          <>
            <ScreenHeader
              title={t('heatmap', lang)}
              subtitle={`MITRE ATT&CK v19 · ${learnedCount} / ${total} ${t('learned', lang)} · ${t('coverage', lang)} ${coverage}%`}
            />
            <ProgressBar value={coverage} color={palette.green} accessibilityLabel={`${t('coverage', lang)} ${coverage}%`} />
          </>
        }
        ListFooterComponent={
          <>
            <SectionTitle title={lang === 'fa' ? 'چطور بخوانیم' : 'How to read this'} />
            <Txt variant="small" color={palette.muted}>
              {lang === 'fa'
                ? 'هر تکنیک را که یاد گرفتی یا رول تشخیصش را نوشتی، علامت بزن. تاکتیک‌های کم‌پوشش، اولویت بعدی مطالعه تو هستند. نسخه ۱۸ فقط برای تاریخچه است — نسخه ۱۹، ۱۵ تاکتیک دارد.'
                : 'Mark every technique you have learned or written a detection for. Low-coverage tactics are your next study priority. v18 is history only — v19 has 15 tactics.'}
            </Txt>
          </>
        }
        renderItem={({item: tactic}) => {
          const techniques = (tactic.techniques as string[]) ?? [];
          const learnedHere = techniques.filter(tech => heatmapLearned.includes(tech)).length;
          const pct = techniques.length ? Math.round((learnedHere / techniques.length) * 100) : 0;
          const name = pick(tactic, 'name', lang);
          const isOpen = open === name;
          const isHistory = String(tactic.status ?? '').includes('v18');
          const label = name + (isHistory ? ` · ${lang === 'fa' ? 'تاریخچه v18' : 'v18 history'}` : '');
          const pctColor = pct === 100 ? palette.green : pct > 0 ? palette.amber : palette.muted;
          return (
            <Card style={styles.row}>
              <Pressable
                onPress={() => setOpen(isOpen ? null : name)}
                accessibilityRole="button"
                accessibilityLabel={`${label}. ${pct}%`}
                accessibilityState={{expanded: isOpen}}
                android_ripple={{color: palette.accentSoft}}
                style={({pressed}) => [styles.head, pressed ? styles.pressed : null]}>
                <View style={shared.flex1}>
                  <Txt variant="body" weight="bold">
                    {label}
                  </Txt>
                  <Txt variant="small" color={palette.muted} mt="xs">
                    {pick(tactic, 'desc', lang)}
                  </Txt>
                </View>
                <Txt variant="body" weight="bold" color={pctColor}>
                  {pct}%
                </Txt>
                <Chevron color={isOpen ? palette.accent : palette.faint} />
              </Pressable>
              <ProgressBar
                value={pct}
                color={pct === 100 ? palette.green : pct > 0 ? palette.amber : palette.faint}
                accessibilityLabel={`${label} ${pct}%`}
              />
              {isOpen ? (
                <View style={styles.techGrid}>
                  {techniques.map(tech => {
                    const learned = heatmapLearned.includes(tech);
                    return (
                      <Pressable
                        key={tech}
                        onPress={() => {
                          toggleHeatmap(tech);
                          if (!learned) addXp(3);
                        }}
                        accessibilityRole="button"
                        accessibilityLabel={tech}
                        accessibilityState={{selected: learned}}
                        android_ripple={{color: palette.accentSoft}}
                        style={({pressed}) => [
                          styles.techChip,
                          learned ? styles.techLearned : styles.techIdle,
                          pressed ? styles.pressed : null,
                        ]}>
                        <Txt variant="caption" weight={learned ? 'bold' : 'regular'} color={learned ? palette.green : palette.textSoft}>
                          {learned ? '✓ ' : ''}
                          {tech}
                        </Txt>
                      </Pressable>
                    );
                  })}
                </View>
              ) : null}
            </Card>
          );
        }}
      />
    </Dir>
  );
}

const styles = StyleSheet.create({
  row: {marginBottom: spacing.sm},
  head: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: layout.touchMin},
  pressed: {opacity: 0.7},
  techGrid: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md, gap: spacing.sm},
  techChip: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: layout.touchMin,
    justifyContent: 'center',
  },
  techLearned: {backgroundColor: palette.successBg, borderColor: palette.successBorder},
  techIdle: {backgroundColor: palette.surface, borderColor: palette.borderSoft},
});
