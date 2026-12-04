// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Academy: the complete school — faculties × levels, weekly study plan,
// SOC 100 checklist (persisted), cheat sheets, interview prep, career map
// and the extra tracks (wellness, ethics, zero trust, managers, family…).
import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, pickList, t} from '../i18n';
import {useProgress} from '../store';
import {palette, radius, spacing} from '../theme';
import {shared, Dir, Card, Chip, ProgressBar, SectionTitle, Txt} from '../components/ui';

type AnyItem = Record<string, unknown>;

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

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          {t('academy', lang)}
        </Txt>
        <Txt variant="small" color={palette.muted} mt="xs">
          {lang === 'fa' ? 'آموزشگاه کامل — از صفر تا لید ساک.' : 'The complete school — zero to SOC lead.'}
        </Txt>

        <SectionTitle title={lang === 'fa' ? 'دانشکده‌ها' : 'Faculties'} />
        {faculties.map(f => (
          <Card key={String(f.id)} style={styles.row} onPress={() => toggle(`f-${f.id}`)}>
            <Txt variant="body" weight="bold">
              {pick(f, 'title', lang)}
            </Txt>
            <Txt variant="small" color={palette.muted} mt="xs">
              {pick(f, 'desc', lang)}
            </Txt>
            <View style={styles.chipRow}>
              {(f.levels as string[]).map(l => (
                <Chip key={l} label={l} color={palette.violet} />
              ))}
            </View>
            {open === `f-${f.id}` ? (
              <Txt variant="small" color={palette.textSoft} mt="sm">
                {lang === 'fa'
                  ? 'هر سطح: اهداف، تئوری، مثال، لاگ نمونه، آزمون، لابراتور و تکلیف.'
                  : 'Every level: objectives, theory, worked examples, sample logs, quiz, lab, homework.'}
              </Txt>
            ) : null}
          </Card>
        ))}

        <SectionTitle title={t('studyPlan', lang)} />
        {studyPlan.map((w, i) => (
          <Card key={i} style={styles.row} onPress={() => toggle(`w-${i}`)}>
            <Txt variant="caption" weight="bold" color={palette.accent}>
              {String(w.week)}
            </Txt>
            <Txt variant="body" weight="bold" mt="xs">
              {pick(w, 'title', lang)}
            </Txt>
            {open === `w-${i}` ? (
              <Txt variant="small" color={palette.muted} mt="xs">
                {pick(w, 'desc', lang)}
              </Txt>
            ) : null}
          </Card>
        ))}

        <SectionTitle title={t('soc100', lang)} />
        <Txt variant="small" color={palette.muted}>
          {soc100Done.length} / {soc100.length} · {t('level', lang)}: {soc100Done.length < 25 ? t('beginner', lang) : soc100Done.length < 60 ? t('intermediate', lang) : soc100Done.length < 90 ? t('advanced', lang) : t('expert', lang)}
        </Txt>
        <ProgressBar value={(soc100Done.length / Math.max(1, soc100.length)) * 100} />
        {soc100.map(item => {
          const n = Number(item.n);
          const done = soc100Done.includes(n);
          return (
            <Pressable
              key={n}
              onPress={() => {
                toggleSoc100(n);
                if (!done) addXp(2);
              }}
              style={[styles.checkRow, {backgroundColor: done ? palette.cardElevated : palette.surface}]}>
              <Txt variant="body" color={done ? palette.green : palette.text} weight={done ? 'bold' : 'regular'}>
                {done ? '✓ ' : '○ '}
                {n}. {pick(item, 'title', lang)}
              </Txt>
            </Pressable>
          );
        })}

        <SectionTitle title={t('cheatsheets', lang)} />
        {cheatSheets.map((c, i) => (
          <Card key={i} style={styles.row} onPress={() => toggle(`c-${i}`)}>
            <Txt variant="body" weight="bold">
              {pick(c, 'title', lang)}
            </Txt>
            {open === `c-${i}` ? (
              <View style={styles.code}>
                <Txt variant="small" color={palette.textSoft} style={shared.mono}>
                  {pick(c, 'body', lang)}
                </Txt>
              </View>
            ) : null}
          </Card>
        ))}

        {interview ? (
          <>
            <SectionTitle title={lang === 'fa' ? 'مصاحبه شغلی ساک' : 'SOC job interview prep'} />
            <Card style={styles.row} onPress={() => toggle('interview')}>
              <Txt variant="body" color={palette.textSoft}>
                {pickList(interview, 'questions', lang).slice(0, 3).join('\n') || pick(interview, 'desc', lang)}
              </Txt>
              {open === 'interview' ? (
                <Txt variant="small" color={palette.muted} mt="sm">
                  {pickList(interview, 'questions', lang).join('\n\n')}
                </Txt>
              ) : null}
            </Card>
          </>
        ) : null}

        {careerMap ? (
          <>
            <SectionTitle title={lang === 'fa' ? 'نقشه شغلی' : 'Career map'} />
            <Card style={styles.row}>
              <Txt variant="body" color={palette.textSoft}>
                {pick(careerMap, 'desc', lang) || pickList(careerMap, 'steps', lang).join(' → ')}
              </Txt>
            </Card>
          </>
        ) : null}

        <SectionTitle title={lang === 'fa' ? 'مسیرهای بیشتر' : 'More tracks'} />
        {Object.keys(extras)
          .filter(k => k.endsWith('_en'))
          .map(k => {
            const base = k.replace(/_en$/, '');
            const key = `x-${base}`;
            return (
              <Card key={key} style={styles.row} onPress={() => toggle(key)}>
                <Txt variant="body" weight="bold">
                  {base.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </Txt>
                {open === key ? (
                  <Txt variant="small" color={palette.muted} mt="xs">
                    {pick(extras as AnyItem, base, lang)}
                  </Txt>
                ) : null}
              </Card>
            );
          })}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  row: {marginBottom: spacing.sm},
  chipRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.sm},
  checkRow: {
    borderColor: '#1C2634',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xs,
  },
  code: {
    backgroundColor: '#0E141B',
    borderColor: '#1C2634',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
});
