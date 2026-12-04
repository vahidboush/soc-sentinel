// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Security Health Score: answer 10 yes/no questions about an organisation's
// posture and get a score + the prioritised fix list. Self-assessment only.
import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, radius, spacing} from '../theme';
import {Dir, Card, PrimaryButton, ProgressBar, Txt} from '../components/ui';

const QUESTIONS: {en: string; fa: string; weight: number; fixEn: string; fixFa: string}[] = [
  {en: 'MFA enforced for all users, including admins?', fa: 'MFA برای همه کاربران، از جمله ادمین‌ها، اجباری است؟', weight: 15, fixEn: 'Enforce MFA everywhere; phishing-resistant MFA for admins.', fixFa: 'MFA را همه‌جا اجباری کن؛ برای ادمین‌ها MFA مقاوم در برابر فیشینگ.'},
  {en: 'Critical patches applied within days (CISA KEV priority)?', fa: 'پچ‌های حیاتی ظرف چند روز نصب می‌شوند (اولویت CISA KEV)؟', weight: 12, fixEn: 'Patch KEV vulnerabilities first, on a 3-day SLA for criticals.', fixFa: 'اول آسیب‌پذیری‌های KEV را پچ کن؛ برای حیاتی‌ها ۳ روز مهلت.'},
  {en: 'EDR deployed on all endpoints with alerts triaged daily?', fa: 'EDR روی همه سیستم‌ها نصب است و آلرت‌ها روزانه بررسی می‌شوند؟', weight: 12, fixEn: 'Deploy EDR everywhere; triage alerts every shift.', fixFa: 'EDR را همه‌جا نصب کن؛ آلرت‌ها را هر شیفت بررسی کن.'},
  {en: 'Backups offline/immutable and restore-tested?', fa: 'بکاپ آفلاین/تغییرناپذیر است و ریستورش تست شده؟', weight: 12, fixEn: 'Keep offline immutable backups; test a restore every quarter.', fixFa: 'بکاپ آفلاین و تغییرناپذیر نگه دار؛ هر فصل یک ریستور تست کن.'},
  {en: 'Logs from endpoints, servers and cloud flow into a SIEM?', fa: 'لاگ سیستم‌ها، سرورها و کلاد وارد SIEM می‌شود؟', weight: 10, fixEn: 'Forward all key logs to the SIEM; check coverage monthly.', fixFa: 'همه لاگ‌های کلیدی را به SIEM بفرست؛ پوشش را ماهانه چک کن.'},
  {en: 'Least privilege enforced (no standing admin, no shared accounts)?', fa: 'حداقل دسترسی رعایت می‌شود (ادمین دائمی و حساب مشترک نیست)؟', weight: 10, fixEn: 'Remove standing admin; use just-in-time elevation.', fixFa: 'ادمین دائمی را حذف کن؛ دسترسی موقت بده.'},
  {en: 'Email protected (DMARC/DKIM/SPF + attachment sandboxing)?', fa: 'ایمیل محافظت شده (DMARC/DKIM/SPF + سندباکس پیوست)؟', weight: 8, fixEn: 'Set DMARC to reject; sandbox attachments.', fixFa: 'DMARC را روی reject بگذار؛ پیوست‌ها را سندباکس کن.'},
  {en: 'Incident response plan written and exercised (tabletop)?', fa: 'طرح واکنش به حادثه نوشته و تمرین شده (تئاتر رومیزی)؟', weight: 8, fixEn: 'Write the IR plan; run a tabletop every 6 months.', fixFa: 'طرح IR را بنویس؛ هر ۶ ماه یک تئاتر رومیزی اجرا کن.'},
  {en: 'Phishing simulation + training in the last 6 months?', fa: 'در ۶ ماه گذشته شبیه‌سازی فیشینگ + آموزش انجام شده؟', weight: 7, fixEn: 'Run phishing simulations; train on the failures.', fixFa: 'شبیه‌سازی فیشینگ اجرا کن؛ روی شکست‌ها آموزش بده.'},
  {en: 'Vulnerability scans run regularly and findings tracked?', fa: 'اسکن آسیب‌پذیری مرتب انجام و یافته‌ها پیگیری می‌شوند؟', weight: 6, fixEn: 'Scan monthly; track findings to closure.', fixFa: 'ماهانه اسکن کن؛ یافته‌ها را تا بسته‌شدن پیگیری کن.'},
];

export default function HealthScreen() {
  const {lang, addXp, setHealthScore} = useProgress();
  const [answers, setAnswers] = useState<(boolean | null)[]>(QUESTIONS.map(() => null));
  const [done, setDone] = useState(false);

  const answered = answers.filter(a => a !== null).length;
  const score = answers.reduce((n, a, i) => n + (a ? QUESTIONS[i].weight : 0), 0);

  const finish = () => {
    setHealthScore(score);
    addXp(20);
    setDone(true);
  };

  if (done) {
    const gaps = QUESTIONS.filter((_, i) => answers[i] === false);
    const verdict =
      score >= 80
        ? lang === 'fa'
          ? 'وضعیت قوی — تمرکز روی نگهداشت.'
          : 'Strong posture — focus on sustaining it.'
        : score >= 50
          ? lang === 'fa'
            ? 'وضعیت متوسط — لیست زیر را به ترتیب انجام بده.'
            : 'Medium posture — work the list below in order.'
          : lang === 'fa'
            ? 'وضعیت شکننده — از سه مورد اول شروع کن.'
            : 'Fragile posture — start with the first three.';
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <View style={styles.centered}>
          <Txt variant="display" weight="bold" color={score >= 80 ? palette.green : score >= 50 ? palette.amber : palette.red} align="center">
            {score}%
          </Txt>
          <Txt variant="body" color={palette.muted} mt="sm" align="center">
            {verdict}
          </Txt>
        </View>
        <Dir>
          {gaps.map((g, i) => (
            <Card key={i} style={{marginTop: spacing.sm}}>
              <Txt variant="body" weight="bold">
                {i + 1}. {lang === 'fa' ? g.fixFa : g.fixEn}
              </Txt>
            </Card>
          ))}
          {gaps.length === 0 ? (
            <Txt variant="body" color={palette.green} mt="lg" align="center">
              {lang === 'fa' ? 'همه‌ی موارد رعایت شده‌اند.' : 'All controls are in place.'}
            </Txt>
          ) : null}
          <View style={{marginTop: spacing.xl}}>
            <PrimaryButton
              label={t('tryAgain', lang)}
              onPress={() => {
                setAnswers(QUESTIONS.map(() => null));
                setDone(false);
              }}
            />
          </View>
        </Dir>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Dir>
        <Txt variant="h1" weight="bold">
          {t('health', lang)}
        </Txt>
        <Txt variant="small" color={palette.muted} mt="xs">
          {answered} / {QUESTIONS.length} · {lang === 'fa' ? 'ارزیابی شخصی — جایگزین ممیزی رسمی نیست.' : 'Self-assessment — not a formal audit.'}
        </Txt>
        <ProgressBar value={(answered / QUESTIONS.length) * 100} />
        {QUESTIONS.map((q, i) => (
          <Card key={i} style={{marginTop: spacing.sm}}>
            <Txt variant="body" weight="bold">
              {lang === 'fa' ? q.fa : q.en}
            </Txt>
            <View style={styles.yesNo}>
              {([true, false] as const).map(v => {
                const active = answers[i] === v;
                return (
                  <Pressable
                    key={String(v)}
                    onPress={() => setAnswers(a => a.map((x, j) => (j === i ? v : x)))}
                    style={[styles.yesNoBtn, {backgroundColor: active ? (v ? '#0E2E1F' : '#3A1620') : palette.surface, borderColor: active ? (v ? palette.green : palette.red) : palette.borderSoft}]}>
                    <Txt variant="body" weight="bold" color={active ? (v ? palette.green : palette.red) : palette.text} align="center">
                      {v ? (lang === 'fa' ? 'بله' : 'Yes') : lang === 'fa' ? 'خیر' : 'No'}
                    </Txt>
                  </Pressable>
                );
              })}
            </View>
          </Card>
        ))}
        <View style={{marginTop: spacing.lg}}>
          <PrimaryButton label={t('viewResults', lang)} onPress={finish} disabled={answered < QUESTIONS.length} />
        </View>
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {flex: 1, alignItems: 'center'},
  root: {flex: 1, backgroundColor: palette.bg},
  content: {padding: spacing.lg, paddingBottom: spacing.xxl},
  yesNo: {flexDirection: 'row', gap: spacing.md, marginTop: spacing.md},
  yesNoBtn: {flex: 1, borderWidth: 1, borderRadius: radius.md, paddingVertical: spacing.md},
});
