// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Academy: the complete school — faculties × levels, weekly study plan,
// SOC 100 checklist (persisted), cheat sheets, interview prep, career map
// and the extra tracks (wellness, ethics, zero trust, managers, family…).
// One virtualised SectionList: the 100-item checklist never mounts at once.
import React, {useState} from 'react';
import {Pressable, SectionList, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, pickList, t} from '../i18n';
import {useProgress} from '../store';
import {layout, palette, radius, spacing} from '../theme';
import {shared, Chevron, Dir, Card, Chip, ProgressBar, ScreenHeader, SectionTitle, Txt} from '../components/ui';

type AnyItem = Record<string, unknown>;
type Row = {kind: string; item?: AnyItem; index?: number; base?: string};

export default function AcademyScreen() {
  const {lang, soc100Done, toggleSoc100, addXp} = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const academy = data.academy as unknown as Record<string, unknown>;
  const faculties = academy.faculties as AnyItem[];
  const studyPlan = academy.study_plan as AnyItem[];
  const cheatSheets = academy.cheat_sheets as AnyItem[];
  const soc100 = academy.soc100 as AnyItem[];
  const interview = academy.interview as AnyItem | undefined;
  const careerMap = academy.career_map as AnyItem | undefined;
  const extras = (academy.extras as Record<string, unknown>) ?? {};

  const toggle = (key: string) => setOpen(open === key ? null : key);
  const socPct = (soc100Done.length / Math.max(1, soc100.length)) * 100;
  const socLevel =
    soc100Done.length < 25
      ? t('beginner', lang)
      : soc100Done.length < 60
        ? t('intermediate', lang)
        : soc100Done.length < 90
          ? t('advanced', lang)
          : t('expert', lang);

  const sections: {key: string; title: string; data: Row[]}[] = [
    {
      key: 'faculties',
      title: lang === 'fa' ? 'دانشکده‌ها' : 'Faculties',
      data: faculties.map(item => ({kind: 'faculty', item})),
    },
    {
      key: 'plan',
      title: t('studyPlan', lang),
      data: studyPlan.map((item, index) => ({kind: 'week', item, index})),
    },
    {
      key: 'soc100',
      title: t('soc100', lang),
      data: soc100.map(item => ({kind: 'check', item})),
    },
    {
      key: 'cheats',
      title: t('cheatsheets', lang),
      data: cheatSheets.map((item, index) => ({kind: 'cheat', item, index})),
    },
    ...(interview
      ? [{key: 'interview', title: lang === 'fa' ? 'مصاحبه شغلی ساک' : 'SOC job interview prep', data: [{kind: 'interview', item: interview}]}]
      : []),
    ...(careerMap
      ? [{key: 'career', title: lang === 'fa' ? 'نقشه شغلی' : 'Career map', data: [{kind: 'career', item: careerMap}]}]
      : []),
    {
      key: 'extras',
      title: lang === 'fa' ? 'مسیرهای بیشتر' : 'More tracks',
      data: Object.keys(extras)
        .filter(k => k.endsWith('_en'))
        .map(k => ({kind: 'extra', base: k.replace(/_en$/, '')})),
    },
  ];

  const expandHead = (title: string, isOpen: boolean) => (
    <View style={styles.headRow}>
      <View style={shared.flex1}>
        <Txt variant="body" weight="bold">
          {title}
        </Txt>
      </View>
      <Chevron color={isOpen ? palette.accent : palette.faint} />
    </View>
  );

  const renderRow = ({item: row}: {item: Row}) => {
    const item = row.item ?? {};
    switch (row.kind) {
      case 'faculty': {
        const key = `f-${item.id}`;
        const isOpen = open === key;
        return (
          <Card style={styles.row} accessibilityLabel={pick(item, 'title', lang)} onPress={() => toggle(key)}>
            {expandHead(pick(item, 'title', lang), isOpen)}
            <Txt variant="small" color={palette.muted} mt="xs">
              {pick(item, 'desc', lang)}
            </Txt>
            <View style={shared.chipRow}>
              {(item.levels as string[]).map(l => (
                <Chip key={l} label={l} color={palette.violet} />
              ))}
            </View>
            {isOpen ? (
              <Txt variant="small" color={palette.textSoft} mt="sm">
                {lang === 'fa'
                  ? 'هر سطح: اهداف، تئوری، مثال، لاگ نمونه، آزمون، لابراتور و تکلیف.'
                  : 'Every level: objectives, theory, worked examples, sample logs, quiz, lab, homework.'}
              </Txt>
            ) : null}
          </Card>
        );
      }
      case 'week': {
        const key = `w-${row.index}`;
        const isOpen = open === key;
        return (
          <Card style={styles.row} accessibilityLabel={pick(item, 'title', lang)} onPress={() => toggle(key)}>
            <Txt variant="overline" weight="bold" color={palette.accent}>
              {String(item.week)}
            </Txt>
            <View style={styles.headRow}>
              <View style={shared.flex1}>
                <Txt variant="body" weight="bold" mt="xs">
                  {pick(item, 'title', lang)}
                </Txt>
              </View>
              <Chevron color={isOpen ? palette.accent : palette.faint} />
            </View>
            {isOpen ? (
              <Txt variant="small" color={palette.muted} mt="xs">
                {pick(item, 'desc', lang)}
              </Txt>
            ) : null}
          </Card>
        );
      }
      case 'check': {
        const n = Number(item.n);
        const done = soc100Done.includes(n);
        const title = pick(item, 'title', lang);
        return (
          <Pressable
            onPress={() => {
              toggleSoc100(n);
              if (!done) addXp(2);
            }}
            accessibilityRole="checkbox"
            accessibilityLabel={`${n}. ${title}`}
            accessibilityState={{checked: done}}
            android_ripple={{color: palette.accentSoft}}
            style={({pressed}) => [
              styles.checkRow,
              done ? styles.checkDone : styles.checkIdle,
              pressed ? styles.pressed : null,
            ]}>
            <View style={[styles.checkBox, done ? styles.checkBoxDone : styles.checkBoxIdle]}>
              <Txt variant="caption" weight="bold" color={done ? palette.onAccent : palette.faint} align="center">
                {done ? '✓' : ''}
              </Txt>
            </View>
            <View style={shared.flex1}>
              <Txt variant="body" color={done ? palette.green : palette.text} weight={done ? 'bold' : 'regular'}>
                {n}. {title}
              </Txt>
            </View>
          </Pressable>
        );
      }
      case 'cheat': {
        const key = `c-${row.index}`;
        const isOpen = open === key;
        return (
          <Card style={styles.row} accessibilityLabel={pick(item, 'title', lang)} onPress={() => toggle(key)}>
            {expandHead(pick(item, 'title', lang), isOpen)}
            {isOpen ? (
              <View style={styles.code}>
                <Txt variant="small" color={palette.textSoft} style={shared.mono}>
                  {pick(item, 'body', lang)}
                </Txt>
              </View>
            ) : null}
          </Card>
        );
      }
      case 'interview': {
        const isOpen = open === 'interview';
        return (
          <Card style={styles.row} onPress={() => toggle('interview')}>
            <Txt variant="body" color={palette.textSoft}>
              {pickList(item, 'questions', lang).slice(0, 3).join('\n') || pick(item, 'desc', lang)}
            </Txt>
            {isOpen ? (
              <Txt variant="small" color={palette.muted} mt="sm">
                {pickList(item, 'questions', lang).join('\n\n')}
              </Txt>
            ) : null}
          </Card>
        );
      }
      case 'career':
        return (
          <Card style={styles.row}>
            <Txt variant="body" color={palette.textSoft}>
              {pick(item, 'desc', lang) || pickList(item, 'steps', lang).join(' → ')}
            </Txt>
          </Card>
        );
      case 'extra': {
        const base = row.base ?? '';
        const key = `x-${base}`;
        const isOpen = open === key;
        const title = base.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        return (
          <Card style={styles.row} accessibilityLabel={title} onPress={() => toggle(key)}>
            {expandHead(title, isOpen)}
            {isOpen ? (
              <Txt variant="small" color={palette.muted} mt="xs">
                {pick(extras as AnyItem, base, lang)}
              </Txt>
            ) : null}
          </Card>
        );
      }
      default:
        return null;
    }
  };

  return (
    <Dir>
      <SectionList
        style={shared.root}
        sections={sections}
        keyExtractor={(row, index) => `${row.kind}-${row.base ?? row.index ?? String(row.item?.id ?? row.item?.n ?? index)}`}
        contentContainerStyle={shared.content}
        stickySectionHeadersEnabled={false}
        initialNumToRender={14}
        maxToRenderPerBatch={14}
        windowSize={9}
        removeClippedSubviews
        ListHeaderComponent={
          <ScreenHeader
            title={t('academy', lang)}
            subtitle={lang === 'fa' ? 'آموزشگاه کامل — از صفر تا لید ساک.' : 'The complete school — zero to SOC lead.'}
          />
        }
        renderSectionHeader={({section}) => (
          <>
            <SectionTitle title={section.title} />
            {section.key === 'soc100' ? (
              <>
                <Txt variant="small" color={palette.muted}>
                  {soc100Done.length} / {soc100.length} · {t('level', lang)}: {socLevel}
                </Txt>
                <ProgressBar value={socPct} color={palette.green} accessibilityLabel={`${t('soc100', lang)} ${soc100Done.length} / ${soc100.length}`} />
              </>
            ) : null}
          </>
        )}
        renderItem={renderRow}
      />
    </Dir>
  );
}

const styles = StyleSheet.create({
  row: {marginBottom: spacing.sm},
  headRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: layout.touchMin},
  pressed: {opacity: 0.75},
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.xs,
    minHeight: 52,
  },
  checkDone: {backgroundColor: palette.successBg, borderColor: palette.successBorder},
  checkIdle: {backgroundColor: palette.surface, borderColor: palette.borderSoft},
  checkBox: {
    width: 26,
    height: 26,
    borderRadius: radius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxDone: {backgroundColor: palette.green, borderColor: palette.green},
  checkBoxIdle: {backgroundColor: palette.chipBg, borderColor: palette.border},
  code: {
    backgroundColor: palette.codeBg,
    borderColor: palette.borderSoft,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
});
