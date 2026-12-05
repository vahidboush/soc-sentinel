// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Timed quiz: shuffled questions, one at a time, instant feedback with the
// explanation, XP for correct answers, best score persisted.
import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {data} from '../data';
import {pick, t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Dir, Badge, Card, EmptyState, Hero, PrimaryButton, ProgressBar, Txt} from '../components/ui';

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
  if (!q) {
    return (
      <Dir>
        <View style={shared.content}>
          <EmptyState title={t('errorLoading', lang)} />
        </View>
      </Dir>
    );
  }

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
      <ScrollView style={shared.root} contentContainerStyle={shared.content}>
        <Dir>
        <Hero accentColor={pct >= 80 ? palette.green : pct >= 50 ? palette.amber : palette.red}>
          <Txt variant="display" weight="bold" color={palette.accent} align="center">
            {pct}%
          </Txt>
          <ProgressBar value={pct} color={pct >= 80 ? palette.green : pct >= 50 ? palette.amber : palette.red} accessibilityLabel={`${t('score', lang)} ${pct}%`} />
          <Txt variant="h2" weight="bold" mt="md" align="center">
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
        </Hero>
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
        </Dir>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={shared.root} contentContainerStyle={shared.content}>
      <Dir>
        <Txt variant="caption" color={palette.muted}>
          {t('question', lang)} {idx + 1} {t('of', lang)} {questions.length} · {t('score', lang)} {correct}
        </Txt>
        <ProgressBar value={((idx + (picked !== null ? 1 : 0)) / questions.length) * 100} accessibilityLabel={`${t('question', lang)} ${idx + 1} ${t('of', lang)} ${questions.length}`} />
        <Card style={styles.questionCard}>
          <Txt variant="h2" weight="bold">
            {pick(q, 'q', lang)}
          </Txt>
        </Card>
        {options.map((opt, i) => {
          const isAnswer = i === answer;
          const isPicked = i === picked;
          const revealed = picked !== null;
          return (
            <Card
              key={i}
              style={{
                ...styles.option,
                ...(revealed && isAnswer ? styles.optionCorrect : revealed && isPicked ? styles.optionWrong : styles.optionIdle),
              }}
              accessibilityLabel={opt}
              selected={isPicked}
              disabled={revealed}
              onPress={() => choose(i)}>
              <Badge
                label={revealed && isAnswer ? '✓' : revealed && isPicked ? '✕' : String.fromCharCode(65 + i)}
                color={revealed && isAnswer ? palette.green : revealed && isPicked ? palette.red : palette.accent}
              />
              <View style={shared.flex1}>
                <Txt variant="body" weight={isPicked || (revealed && isAnswer) ? 'bold' : 'regular'}>
                  {opt}
                </Txt>
              </View>
            </Card>
          );
        })}
        {picked !== null ? (
          <>
            <Card style={{...styles.feedback, ...(picked === answer ? styles.optionCorrect : styles.optionWrong)}}>
              <Txt variant="body" weight="bold" color={picked === answer ? palette.green : palette.red}>
                {picked === answer ? t('correct', lang) : t('wrong', lang)}
              </Txt>
              <Txt variant="small" color={palette.textSoft} mt="xs">
                {t('explanation', lang)}: {pick(q, 'explain', lang)}
              </Txt>
            </Card>
            <View style={styles.nextWrap}>
              <PrimaryButton label={t('next', lang)} onPress={next} />
            </View>
          </>
        ) : null}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  questionCard: {marginTop: spacing.lg, backgroundColor: palette.cardElevated, borderColor: palette.border},
  option: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm, minHeight: 60},
  optionIdle: {backgroundColor: palette.surface, borderColor: palette.borderSoft},
  optionCorrect: {backgroundColor: palette.successBg, borderColor: palette.successBorder},
  optionWrong: {backgroundColor: palette.dangerBg, borderColor: palette.dangerBorder},
  feedback: {marginTop: spacing.lg},
  nextWrap: {marginTop: spacing.lg},
});
