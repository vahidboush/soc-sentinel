// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Timed quiz: shuffled questions, one at a time, instant feedback with the
// explanation, XP for correct answers, best score persisted.
import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Dir, Card, EmptyState, PrimaryButton, ProgressBar, Txt} from '../components/ui';

type Q = Record<string, unknown>;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizScreen() {
  const {lang, addXp, setQuizBest} = useProgress();
  const [questions, setQuestions] = useState<Q[]>(() => shuffle(data.questions as Q[]).slice(0, 10));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  if (!q) return <EmptyState title={t('errorLoading', lang)} />;

  const options = (lang === 'fa' ? q.options_fa : q.options_en) as string[];
  const answer = Number(q.answer);

  const finish = (finalCorrect: number) => {
    const pct = Math.round((finalCorrect / questions.length) * 100);
    setQuizBest(pct);
    setDone(true);
  };

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === answer) {
      setCorrect(c => c + 1);
      addXp(10);
    }
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      finish(correct);
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
  };

  if (done) {
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <View style={styles.centered}>
          <Txt variant="display" weight="bold" color={palette.accent} align="center">
            {pct}%
          </Txt>
          <Txt variant="h2" weight="bold" mt="md">
            {t('score', lang)}: {correct} / {questions.length}
          </Txt>
          <Txt variant="body" color={palette.muted} mt="sm" align="center">
            {pct >= 80
              ? lang === 'fa'
                ? 'عالی — در سطح تحلیلگر ساک هستی.'
                : 'Excellent — SOC analyst level.'
              : pct >= 50
                ? lang === 'fa'
                  ? 'خوب است — ادامه بده.'
                  : 'Good — keep going.'
                : lang === 'fa'
                  ? 'هنوز راه داری — درس‌ها را مرور کن.'
                  : 'More to learn — review the lessons.'}
          </Txt>
          <View style={shared.ctaWrap}>
            <PrimaryButton
              label={t('tryAgain', lang)}
              onPress={() => {
                setQuestions(shuffle(data.questions as Q[]).slice(0, 10));
                setIdx(0);
                setPicked(null);
                setCorrect(0);
                setDone(false);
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
          {t('question', lang)} {idx + 1} {t('of', lang)} {questions.length} · {t('score', lang)} {correct}
        </Txt>
        <ProgressBar value={((idx + (picked !== null ? 1 : 0)) / questions.length) * 100} />
        <Card style={{marginTop: spacing.lg}}>
          <Txt variant="h2" weight="bold">
            {pick(q, 'q', lang)}
          </Txt>
        </Card>
        {options.map((opt, i) => {
          const isAnswer = i === answer;
          const isPicked = i === picked;
          const bg =
            picked === null
              ? palette.surface
              : isAnswer
                ? '#0E2E1F'
                : isPicked
                  ? '#3A1620'
                  : palette.surface;
          const border =
            picked === null ? palette.borderSoft : isAnswer ? palette.green : isPicked ? palette.red : palette.borderSoft;
          return (
            <Card key={i} style={{marginTop: spacing.sm, backgroundColor: bg, borderColor: border}} onPress={() => choose(i)}>
              <Txt variant="body" weight={isPicked || isAnswer ? 'bold' : 'regular'}>
                {opt}
              </Txt>
            </Card>
          );
        })}
        {picked !== null ? (
          <>
            <Card style={{marginTop: spacing.lg, borderColor: picked === answer ? palette.green : palette.red}}>
              <Txt variant="body" weight="bold" color={picked === answer ? palette.green : palette.red}>
                {picked === answer ? t('correct', lang) : t('wrong', lang)}
              </Txt>
              <Txt variant="small" color={palette.textSoft} mt="xs">
                {t('explanation', lang)}: {pick(q, 'explain', lang)}
              </Txt>
            </Card>
            <View style={{marginTop: spacing.lg}}>
              <PrimaryButton label={t('next', lang)} onPress={next} />
            </View>
          </>
        ) : null}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {flex: 1, alignItems: 'center'},
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
});
