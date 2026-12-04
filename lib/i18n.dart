// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel

/// Minimal bilingual strings (EN / FA). No external localisation package is
/// needed for v1: every user-visible string lives here so translators and
/// agents can audit both languages in one place.
class Strings {
  final bool fa;
  const Strings(this.fa);
  String t(String en, String faText) => fa ? faText : en;

  String get appTitle => t('SOC Sentinel by VahidBoush', 'سنتینل ساک — وحید بوش');
  String get tagline => t(
      'Learn, practise and operate a SOC — in English and Persian.',
      'یاد بگیر، تمرین کن و یک مرکز عملیات امنیت را اداره کن — فارسی و انگلیسی.');
  String get home => t('Academy', 'آموزشگاه');
  String get learn => t('Learn', 'آموزش');
  String get siem => t('SIEM', 'سایم');
  String get mitre => t('MITRE ATT&CK', 'مایتر اتک');
  String get playbooks => t('Playbooks', 'دستورالعمل‌ها');
  String get labs => t('Labs', 'آزمایشگاه');
  String get quizzes => t('Quizzes', 'آزمون‌ها');
  String get exams => t('Exams', 'آزمون‌های بین‌المللی');
  String get glossary => t('Glossary', 'واژه‌نامه');
  String get about => t('About & Licence', 'درباره و مجوز');
  String get language => t('Language / زبان', 'زبان / Language');
  String get dashboard => t('SOC Dashboard', 'داشبورد مرکز عملیات امنیت');
  String get triage => t('Alert Triage', 'بررسی هشدار');
  String get searchHint => t('Search lessons, terms, rules…', 'جستجو در درس‌ها، اصطلاحات، قوانین…');
  String get startLearning => t('Start learning', 'شروع یادگیری');
  String get openLab => t('Open lab guide', 'باز کردن راهنمای آزمایشگاه');
  String get takeQuiz => t('Take quiz', 'شرکت در آزمون');
  String get ownerLine => t('Owner & author: VahidBoush', 'مالک و نویسنده: وحید بوش');
  String get integrityOk => t('Content integrity: verified (owner VahidBoush)',
      'یکپارچگی محتوا: تایید شد (مالک وحید بوش)');
  String get integrityWarn => t(
      'Content integrity: WARNING — data files do not carry the VahidBoush watermark. This copy may be tampered with.',
      'یکپارچگی محتوا: هشدار — فایل‌های داده واترمارک وحید بوش را ندارند. این نسخه ممکن است دست‌کاری شده باشد.');
}
