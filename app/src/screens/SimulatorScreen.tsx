// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// SOC Simulator: timed-feel incident scenarios. An alert arrives, the user
// picks the next action; every choice is scored and debriefed. Built from
// the app's own vectors / rules / case studies — no invented IOCs.
import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {t} from '../i18n';
import {useProgress} from '../store';
import {palette, spacing} from '../theme';
import {shared, Dir, Badge, Card, Hero, ListRow, PrimaryButton, ProgressBar, ScreenHeader, Txt} from '../components/ui';

type Option = {en: string; fa: string; correct: boolean; whyEn: string; whyFa: string};
type Step = {alertEn: string; alertFa: string; options: Option[]};
type Scenario = {id: string; titleEn: string; titleFa: string; introEn: string; introFa: string; steps: Step[]};

const SCENARIOS: Scenario[] = [
  {
    id: 'phish-creds',
    titleEn: 'Phishing → stolen credentials',
    titleFa: 'فیشینگ → سرقت اعتبار',
    introEn: '08:12 — 14 users clicked a fake Microsoft 365 login page. One VP entered credentials.',
    introFa: '۰۸:۱۲ — ۱۴ کاربر روی صفحه ورود جعلی مایکروسافت ۳۶۵ کلیک کردند. یک مدیر ارشد اعتبارش را وارد کرد.',
    steps: [
      {
        alertEn: 'Impossible travel: VP logs in from Tehran, then 4 minutes later from Amsterdam.',
        alertFa: 'سفر غیرممکن: مدیر ارشد از تهران وارد شد، ۴ دقیقه بعد از آمستردام.',
        options: [
          {en: 'Reset the VP password + revoke sessions now', fa: 'پسورد مدیر را ریست + نشست‌ها را باطل کن', correct: true, whyEn: 'Containment first — stolen sessions are live.', whyFa: 'اول مهار — نشست‌های دزدیده‌شده فعال‌اند.'},
          {en: 'Email the VP and wait for a reply', fa: 'به مدیر ایمیل بزن و منتظر جواب بمان', correct: false, whyEn: 'Waiting lets the attacker use the session.', whyFa: 'انتظار به مهاجم فرصت استفاده از نشست را می‌دهد.'},
          {en: 'Block the phishing domain only', fa: 'فقط دامنه فیشینگ را بلاک کن', correct: false, whyEn: 'The credentials are already stolen — blocking the lure is too late.', whyFa: 'اعتبارها دزدیده شده‌اند — بلاک کردن طعمه دیر است.'},
        ],
      },
      {
        alertEn: 'The VP mailbox sent 200 external emails in 10 minutes.',
        alertFa: 'صندوق مدیر در ۱۰ دقیقه ۲۰۰ ایمیل خارجی فرستاد.',
        options: [
          {en: 'Disable the account + check mail rules and forwarding', fa: 'حساب را غیرفعال + رول‌ها و فوروارد ایمیل را چک کن', correct: true, whyEn: 'Attackers hide persistence in mailbox rules.', whyFa: 'مهاجم ماندگاری را در رول‌های صندوق پنهان می‌کند.'},
          {en: 'Delete the sent emails', fa: 'ایمیل‌های فرستاده‌شده را پاک کن', correct: false, whyEn: 'Deletion destroys evidence and does not stop the attacker.', whyFa: 'پاک کردن مدرک را نابود می‌کند و مهاجم را متوقف نمی‌کند.'},
          {en: 'Ignore — probably a mailing list', fa: 'نادیده بگیر — احتمالا لیست ایمیلی است', correct: false, whyEn: '200 external emails in 10 minutes is not a mailing list.', whyFa: '۲۰۰ ایمیل خارجی در ۱۰ دقیقه لیست ایمیلی نیست.'},
        ],
      },
      {
        alertEn: 'A login from the same attacker IP hit the VPN with the VP credentials.',
        alertFa: 'ورود از همان آی‌پی مهاجم با اعتبار مدیر به VPN رسید.',
        options: [
          {en: 'Block the IP, force MFA reset, hunt lateral movement', fa: 'آی‌پی را بلاک کن، MFA را ریست کن، حرکت جانبی را شکار کن', correct: true, whyEn: 'Assume breach: check what the account touched.', whyFa: 'فرض کن نفوذ شده: ببین حساب به چه چیزی دست زده.'},
          {en: 'Close the ticket — password was reset', fa: 'تیکت را ببند — پسورد ریست شد', correct: false, whyEn: 'Reset without hunting leaves the attacker inside.', whyFa: 'ریست بدون شکار، مهاجم را داخل نگه می‌دارد.'},
          {en: 'Ask the VP to change the password again', fa: 'از مدیر بخواه دوباره پسورد را عوض کند', correct: false, whyEn: 'The session and MFA state are the problem, not the password alone.', whyFa: 'مشکل نشست و MFA است، نه فقط پسورد.'},
        ],
      },
    ],
  },
  {
    id: 'ps-encoded',
    titleEn: 'Encoded PowerShell on a workstation',
    titleFa: 'پاورشل رمزگذاری‌شده روی ورک‌استیشن',
    introEn: 'Sysmon Event 1: powershell.exe -enc <base64> on a finance workstation.',
    introFa: 'Sysmon Event 1: powershell.exe -enc روی ورک‌استیشن مالی.',
    steps: [
      {
        alertEn: 'Encoded PowerShell, parent process: OUTLOOK.EXE.',
        alertFa: 'پاورشل رمزگذاری‌شده، پردازش والد: OUTLOOK.EXE.',
        options: [
          {en: 'Isolate the host + capture the decoded command', fa: 'هاست را ایزوله کن + دستور دیکدشده را بگیر', correct: true, whyEn: 'Outlook spawning PowerShell is a classic phishing payload (T1566 → T1059.001).', whyFa: 'اوت‌لوک که پاورشل اجرا کند، محموله کلاسیک فیشینگ است.'},
          {en: 'Mark as false positive — finance uses macros', fa: 'False Positive بزن — مالی ماکرو استفاده می‌کند', correct: false, whyEn: 'Encoded (-enc) PowerShell is never normal admin behaviour.', whyFa: 'پاورشل -enc هرگز رفتار عادی ادمین نیست.'},
          {en: 'Restart the workstation', fa: 'ورک‌استیشن را ریستارت کن', correct: false, whyEn: 'Restart destroys volatile evidence and may trigger persistence.', whyFa: 'ریستارت مدرک فرار را نابود می‌کند.'},
        ],
      },
      {
        alertEn: 'The decoded command downloads a file from a new domain, then deletes itself.',
        alertFa: 'دستور دیکدشده فایلی از دامنه‌ای جدید دانلود و خودش را پاک می‌کند.',
        options: [
          {en: 'Block the domain + hunt for the dropped file hash across the fleet', fa: 'دامنه را بلاک کن + هش فایل را در کل شبکه شکار کن', correct: true, whyEn: 'One host is a foothold; the fleet hunt finds the spread.', whyFa: 'یک هاست جای پاست؛ شکار در کل شبکه پخش‌شدن را پیدا می‌کند.'},
          {en: 'Only block the domain', fa: 'فقط دامنه را بلاک کن', correct: false, whyEn: 'The payload may already be on other hosts.', whyFa: 'محموله شاید روی هاست‌های دیگر هم هست.'},
          {en: 'Wait for the EDR to quarantine it', fa: 'منتظر قرنطینه EDR بمان', correct: false, whyEn: 'EDR may miss it; the SOC must verify, not assume.', whyFa: 'EDR شاید آن را نگیرد؛ ساک باید بررسی کند، نه فرض کند.'},
        ],
      },
    ],
  },
  {
    id: 'ransomware',
    titleEn: 'Ransomware at 03:00',
    titleFa: 'باج‌افزار ساعت ۳ صبح',
    introEn: '03:00 — file server shares are being encrypted. Ransom note on desktops.',
    introFa: '۰۳:۰۰ — اشتراک‌های فایل سرور در حال رمزگذاری‌اند. یادداشت باج روی دسکتاپ‌ها.',
    steps: [
      {
        alertEn: 'Mass file renames + ransom notes on 40 endpoints.',
        alertFa: 'تغییر نام انبوه فایل‌ها + یادداشت باج روی ۴۰ سیستم.',
        options: [
          {en: 'Isolate the file server + affected endpoints from the network NOW', fa: 'فایل سرور + سیستم‌های آلوده را همین حالا از شبکه جدا کن', correct: true, whyEn: 'Every minute of spread is more encrypted data.', whyFa: 'هر دقیقه پخش‌شدن، داده‌ی رمزگذاری‌شده‌ی بیشتری است.'},
          {en: 'Call the ransom negotiator first', fa: 'اول با مذاکره‌کننده باج تماس بگیر', correct: false, whyEn: 'Containment beats negotiation while encryption is spreading.', whyFa: 'مهار در حال پخش‌شدن رمزگذاری، مهم‌تر از مذاکره است.'},
          {en: 'Shut down the whole network', fa: 'کل شبکه را خاموش کن', correct: false, whyEn: 'Blind shutdown kills evidence and business; isolate surgically.', whyFa: 'خاموشی کور مدرک و کسب‌وکار را می‌کشد؛ جراحی جدا کن.'},
        ],
      },
      {
        alertEn: 'Backups exist — but the backup server is also encrypted.',
        alertFa: 'بکاپ هست — ولی سرور بکاپ هم رمزگذاری شده.',
        options: [
          {en: 'Check offline / immutable backups; declare incident, involve legal + management', fa: 'بکاپ آفلاین/تغییرناپذیر را چک کن؛ حادثه را اعلام کن، حقوقی و مدیریت را خبر کن', correct: true, whyEn: 'Online backups are the first thing ransomware kills. Offline copies decide recovery.', whyFa: 'بکاپ آنلاین اولین چیزی است که باج‌افزار می‌کشد. نسخه آفلاین سرنوشت بازیابی است.'},
          {en: 'Pay the ransom immediately', fa: 'فورا باج را بپرداز', correct: false, whyEn: 'Payment does not guarantee decryption and funds the next attack.', whyFa: 'پرداخت، دیکریپشن را تضمین نمی‌کند و حمله بعدی را تامین مالی می‌کند.'},
          {en: 'Restore from the encrypted backup server', fa: 'از سرور بکاپ رمزگذاری‌شده ریستور کن', correct: false, whyEn: 'Encrypted backups are not backups.', whyFa: 'بکاپ رمزگذاری‌شده بکاپ نیست.'},
        ],
      },
    ],
  },
];

export default function SimulatorScreen() {
  const {lang, addXp, setSimulatorBest} = useProgress();
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  if (!scenario) {
    return (
      <ScrollView style={shared.root} contentContainerStyle={shared.content}>
        <Dir>
          <ScreenHeader
            title={t('simulator', lang)}
            subtitle={
              lang === 'fa'
                ? 'حادثه می‌رسد، تو تصمیم می‌گیری. هر انتخاب نمره دارد و دلیلش توضیح داده می‌شود.'
                : 'Incidents arrive, you decide. Every choice is scored and debriefed.'
            }
          />
          {SCENARIOS.map(s => (
            <ListRow
              key={s.id}
              meta={`${s.steps.length} ${lang === 'fa' ? 'قدم' : 'steps'}`}
              title={lang === 'fa' ? s.titleFa : s.titleEn}
              subtitle={lang === 'fa' ? s.introFa : s.introEn}
              subtitleLines={3}
              onPress={() => {
                setScenario(s);
                setStep(0);
                setPicked(null);
                setScore(0);
                setDone(false);
              }}
            />
          ))}
        </Dir>
      </ScrollView>
    );
  }

  const current = scenario.steps[step];

  if (done) {
    const pct = Math.round((score / scenario.steps.length) * 100);
    return (
      <ScrollView style={shared.root} contentContainerStyle={shared.content}>
        <Dir>
        <Hero accentColor={pct === 100 ? palette.green : palette.amber}>
          <Txt variant="display" weight="bold" color={palette.accent} align="center">
            {pct}%
          </Txt>
          <ProgressBar value={pct} color={pct === 100 ? palette.green : palette.amber} accessibilityLabel={`${t('score', lang)} ${pct}%`} />
          <Txt variant="h2" weight="bold" mt="md" align="center">
            {t('score', lang)}: {score} / {scenario.steps.length}
          </Txt>
          <Txt variant="small" color={palette.muted} mt="sm" align="center">
            {pct === 100
              ? lang === 'fa'
                ? 'واکنش بی‌نقص — مثل یک تحلیلگر Tier 2.'
                : 'Flawless response — Tier 2 analyst level.'
              : lang === 'fa'
                ? 'دبریف را مرور کن و دوباره امتحان کن.'
                : 'Review the debrief and run it again.'}
          </Txt>
        </Hero>
          <View style={shared.ctaWrap}>
            <PrimaryButton
              label={t('tryAgain', lang)}
              onPress={() => {
                setScenario(null);
                setDone(false);
              }}
            />
          </View>
        </Dir>
      </ScrollView>
    );
  }

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (current.options[i].correct) {
      setScore(s => s + 1);
      addXp(15);
    }
  };

  const next = () => {
    if (step + 1 >= scenario.steps.length) {
      const finalScore = score;
      setSimulatorBest(Math.round((finalScore / scenario.steps.length) * 100));
      setDone(true);
      return;
    }
    setStep(step + 1);
    setPicked(null);
  };

  return (
    <ScrollView style={shared.root} contentContainerStyle={shared.content}>
      <Dir>
        <Txt variant="caption" color={palette.muted}>
          {lang === 'fa' ? scenario.titleFa : scenario.titleEn} · {t('question', lang)} {step + 1} {t('of', lang)}{' '}
          {scenario.steps.length}
        </Txt>
        <ProgressBar value={((step + (picked !== null ? 1 : 0)) / scenario.steps.length) * 100} accessibilityLabel={`${t('question', lang)} ${step + 1} ${t('of', lang)} ${scenario.steps.length}`} />
        <Card style={styles.alertCard}>
          <Txt variant="overline" weight="bold" color={palette.red}>
            ALERT
          </Txt>
          <Txt variant="body" weight="bold" mt="xs">
            {lang === 'fa' ? current.alertFa : current.alertEn}
          </Txt>
        </Card>
        {current.options.map((o, i) => {
          const isAnswer = o.correct;
          const isPicked = i === picked;
          const revealed = picked !== null;
          return (
            <Card
              key={i}
              style={{
                ...styles.option,
                ...(revealed && isAnswer ? styles.optionCorrect : revealed && isPicked ? styles.optionWrong : styles.optionIdle),
              }}
              accessibilityLabel={lang === 'fa' ? o.fa : o.en}
              selected={isPicked}
              disabled={revealed}
              onPress={() => choose(i)}>
              <Badge
                label={revealed && isAnswer ? '✓' : revealed && isPicked ? '✕' : String.fromCharCode(65 + i)}
                color={revealed && isAnswer ? palette.green : revealed && isPicked ? palette.red : palette.accent}
              />
              <View style={shared.flex1}>
                <Txt variant="body" weight={isPicked || (revealed && isAnswer) ? 'bold' : 'regular'}>
                  {lang === 'fa' ? o.fa : o.en}
                </Txt>
                {revealed && (isPicked || isAnswer) ? (
                  <Txt variant="small" color={palette.textSoft} mt="xs">
                    {lang === 'fa' ? o.whyFa : o.whyEn}
                  </Txt>
                ) : null}
              </View>
            </Card>
          );
        })}
        {picked !== null ? (
          <View style={styles.nextWrap}>
            <PrimaryButton label={t('next', lang)} onPress={next} />
          </View>
        ) : null}
      </Dir>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  alertCard: {marginTop: spacing.lg, backgroundColor: palette.dangerBg, borderColor: palette.dangerBorder},
  option: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm, minHeight: 60},
  optionIdle: {backgroundColor: palette.surface, borderColor: palette.borderSoft},
  optionCorrect: {backgroundColor: palette.successBg, borderColor: palette.successBorder},
  optionWrong: {backgroundColor: palette.dangerBg, borderColor: palette.dangerBorder},
  nextWrap: {marginTop: spacing.lg},
});
