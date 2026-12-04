// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// ATT&CK matrix (read-only reference): 15 v19 tactics with their techniques
// and descriptions. The interactive version is the Heatmap in Practice.
import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {Dir, Card, Chip, Txt} from '../components/ui';

type Tactic = Record<string, unknown>;

export default function MitreScreen() {
  const {lang} = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const tactics = data.mitre.tactics as Tactic[];

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          MITRE ATT&CK v19
        </Txt>
        <Txt variant="small" color={palette.muted} mt="xs">
          {lang === 'fa'
            ? '۱۵ تاکتیک جاری. Defense Evasion بازنشسته و به Stealth و Defense Impairment تقسیم شد. نسخه ۱۸ فقط تاریخچه است.'
            : '15 current tactics. Defense Evasion retired, split into Stealth and Defense Impairment. v18 is history only.'}
        </Txt>
        {tactics.map(tactic => {
          const name = pick(tactic, 'name', lang);
          const isOpen = open === name;
          const isHistory = String(tactic.status ?? '').includes('v18');
          return (
            <Card key={name} style={{marginTop: spacing.sm}}>
              <Pressable onPress={() => setOpen(isOpen ? null : name)}>
                <Txt variant="body" weight="bold">
                  {name}
                  {isHistory ? ` · ${lang === 'fa' ? 'تاریخچه v18' : 'v18 history'}` : ''}
                </Txt>
                <Txt variant="small" color={palette.muted} mt="xs">
                  {pick(tactic, 'desc', lang)}
                </Txt>
              </Pressable>
              {isOpen ? (
                <View style={styles.chipRow}>
                  {((tactic.techniques as string[]) ?? []).map(tech => (
                    <Chip key={tech} label={tech} color={palette.violet} />
                  ))}
                </View>
              ) : null}
            </Card>
          );
        })}
        <Txt variant="caption" color={palette.faint} mt="lg">
          {t('sourcesNote', lang)}
        </Txt>
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  chipRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md},
});
