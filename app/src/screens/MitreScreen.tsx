// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// ATT&CK matrix (read-only reference): 15 v19 tactics with their techniques
// and descriptions. The interactive version is the Heatmap in Practice.
import React, {useState} from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {layout, palette, spacing} from '../theme';
import {shared, Chevron, Dir, Card, Chip, ScreenHeader, Txt} from '../components/ui';

type Tactic = Record<string, unknown>;

export default function MitreScreen() {
  const {lang} = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const tactics = data.mitre.tactics as Tactic[];

  return (
    <Dir>
      <FlatList
        style={shared.root}
        data={tactics}
        keyExtractor={tactic => pick(tactic, 'name', lang)}
        contentContainerStyle={shared.content}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={8}
        removeClippedSubviews
        ListHeaderComponent={
          <ScreenHeader
            title="MITRE ATT&CK v19"
            subtitle={
              lang === 'fa'
                ? '۱۵ تاکتیک جاری. Defense Evasion بازنشسته و به Stealth و Defense Impairment تقسیم شد. نسخه ۱۸ فقط تاریخچه است.'
                : '15 current tactics. Defense Evasion retired, split into Stealth and Defense Impairment. v18 is history only.'
            }
          />
        }
        ListFooterComponent={
          <Txt variant="caption" color={palette.faint} mt="lg">
            {t('sourcesNote', lang)}
          </Txt>
        }
        renderItem={({item: tactic}) => {
          const name = pick(tactic, 'name', lang);
          const isOpen = open === name;
          const isHistory = String(tactic.status ?? '').includes('v18');
          const label = name + (isHistory ? ` · ${lang === 'fa' ? 'تاریخچه v18' : 'v18 history'}` : '');
          return (
            <Card style={styles.row}>
              <Pressable
                onPress={() => setOpen(isOpen ? null : name)}
                accessibilityRole="button"
                accessibilityLabel={label}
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
                <Chevron color={isOpen ? palette.accent : palette.faint} />
              </Pressable>
              {isOpen ? (
                <View style={shared.chipRow}>
                  {((tactic.techniques as string[]) ?? []).map(tech => (
                    <Chip key={tech} label={tech} color={palette.violet} />
                  ))}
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
});
