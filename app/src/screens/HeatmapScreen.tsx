// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// ATT&CK Coverage Heatmap: all 15 v19 tactics + their techniques. Tap a
// technique to mark it learned; coverage per tactic + total shows the gaps.
// v18 (14 tactics, Defense Evasion) is shown only as labelled history.
import React, {useMemo, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {palette, radius, spacing} from '../theme';
import {shared, Dir, Card, ProgressBar, SectionTitle, Txt} from '../components/ui';

type Tactic = Record<string, unknown>;

export default function HeatmapScreen() {
  const {lang, heatmapLearned, toggleHeatmap, addXp} = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const tactics = data.mitre.tactics as Tactic[];

  const total = useMemo(
    () => tactics.reduce((n, t) => n + ((t.techniques as string[])?.length ?? 0), 0),
    [tactics],
  );
  const learnedCount = heatmapLearned.length;

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          {t('heatmap', lang)}
        </Txt>
        <Txt variant="small" color={palette.muted} mt="xs">
          MITRE ATT&CK v19 · {learnedCount} / {total} {t('learned', lang)} · {t('coverage', lang)}{' '}
          {Math.round((learnedCount / Math.max(1, total)) * 100)}%
        </Txt>
        <ProgressBar value={(learnedCount / Math.max(1, total)) * 100} color={palette.green} />

        {tactics.map(tactic => {
          const techniques = (tactic.techniques as string[]) ?? [];
          const learnedHere = techniques.filter(tech => heatmapLearned.includes(tech)).length;
          const pct = techniques.length ? Math.round((learnedHere / techniques.length) * 100) : 0;
          const name = pick(tactic, 'name', lang);
          const isOpen = open === name;
          const isHistory = String(tactic.status ?? '').includes('v18');
          return (
            <Card key={name} style={{marginTop: spacing.sm}}>
              <Pressable onPress={() => setOpen(isOpen ? null : name)}>
                <View style={styles.tacticRow}>
                  <View style={shared.flex1}>
                    <Txt variant="body" weight="bold">
                      {name}
                      {isHistory ? ` · ${lang === 'fa' ? 'تاریخچه v18' : 'v18 history'}` : ''}
                    </Txt>
                    <Txt variant="small" color={palette.muted} mt="xs">
                      {pick(tactic, 'desc', lang)}
                    </Txt>
                  </View>
                  <Txt variant="body" weight="bold" color={pct === 100 ? palette.green : pct > 0 ? palette.amber : palette.muted}>
                    {pct}%
                  </Txt>
                </View>
                <ProgressBar
                  value={pct}
                  color={pct === 100 ? palette.green : pct > 0 ? palette.amber : palette.faint}
                />
              </Pressable>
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
                        style={[styles.techChip, {backgroundColor: learned ? '#0E2E1F' : palette.surface, borderColor: learned ? palette.green : palette.borderSoft}]}>
                        <Txt variant="caption" color={learned ? palette.green : palette.textSoft}>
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
        })}
        <SectionTitle title={lang === 'fa' ? 'چطور بخوانیم' : 'How to read this'} />
        <Txt variant="small" color={palette.muted}>
          {lang === 'fa'
            ? 'هر تکنیک را که یاد گرفتی یا رول تشخیصش را نوشتی، علامت بزن. تاکتیک‌های کم‌پوشش، اولویت بعدی مطالعه تو هستند. نسخه ۱۸ فقط برای تاریخچه است — نسخه ۱۹، ۱۵ تاکتیک دارد.'
            : 'Mark every technique you have learned or written a detection for. Low-coverage tactics are your next study priority. v18 is history only — v19 has 15 tactics.'}
        </Txt>
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  tacticRow: {flexDirection: 'row', gap: spacing.md, marginBottom: spacing.sm},
  techGrid: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md, gap: spacing.sm},
  techChip: {borderWidth: 1, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm},
});
