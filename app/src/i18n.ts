// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Bilingual UI strings. Content (lessons, rules, cases…) lives in the JSON
// data files and is rendered with its own _en/_fa fields — this file is only
// for the app chrome. Technique names and IDs are never translated.
import type {Lang} from './theme';

type Dict = Record<string, {en: string; fa: string}>;

export const strings: Dict = {
  home: {en: 'Home', fa: 'خانه'},
  learn: {en: 'Learn', fa: 'آموزش'},
  academy: {en: 'Academy', fa: 'آکادمی'},
  practice: {en: 'Practice', fa: 'تمرین'},
  settings: {en: 'Settings', fa: 'تنظیمات'},
  search: {en: 'Search…', fa: 'جستجو…'},
  searchPlaceholder: {en: 'Search everything…', fa: 'همه‌چیز را جستجو کن…'},
  back: {en: 'Back', fa: 'بازگشت'},
  details: {en: 'Details', fa: 'جزئیات'},
  overview: {en: 'Overview', fa: 'نمای کلی'},
  lessons: {en: 'Lessons', fa: 'درس‌ها'},
  branches: {en: 'Branches', fa: 'شاخه‌ها'},
  vectors: {en: 'Intrusion vectors', fa: 'بردارهای نفوذ'},
  rules: {en: 'Detection rules', fa: 'رول‌های تشخیص'},
  labs: {en: 'Labs', fa: 'لابراتورها'},
  exams: {en: 'Exams', fa: 'آزمون‌ها'},
  tools: {en: 'Tools', fa: 'ابزارها'},
  cases: {en: 'Case studies', fa: 'نمونه‌های واقعی'},
  solutions: {en: 'Practical solutions', fa: 'راهکارهای عملی'},
  glossary: {en: 'Glossary', fa: 'واژه‌نامه'},
  playbooks: {en: 'Playbooks', fa: 'پلی‌بوک‌ها'},
  framework: {en: 'Frameworks', fa: 'چارچوب‌ها'},
  logs: {en: 'Log samples', fa: 'نمونه لاگ‌ها'},
  leadership: {en: 'Leadership', fa: 'رهبری'},
  redteam: {en: 'Red team', fa: 'تیم قرمز'},
  platforms: {en: 'Platforms', fa: 'پلتفرم‌ها'},
  mitre: {en: 'ATT&CK matrix', fa: 'ماتریس اتک'},
  quiz: {en: 'Quiz', fa: 'آزمون'},
  simulator: {en: 'SOC Simulator', fa: 'شبیه‌ساز ساک'},
  heatmap: {en: 'ATT&CK heatmap', fa: 'نقشه حرارتی اتک'},
  flashcards: {en: 'Flashcards', fa: 'فلش‌کارت'},
  health: {en: 'Health score', fa: 'امتیاز سلامت'},
  cheatsheets: {en: 'Cheat sheets', fa: 'چیت‌شیت‌ها'},
  soc100: {en: 'SOC 100', fa: 'ساک ۱۰۰'},
  studyPlan: {en: 'Study plan', fa: 'برنامه مطالعه'},
  dailyBrief: {en: 'Daily briefing', fa: 'بریفینگ روزانه'},
  continueLearning: {en: 'Continue learning', fa: 'ادامه یادگیری'},
  quickActions: {en: 'Quick actions', fa: 'دسترسی سریع'},
  todaysCase: {en: "Today's case", fa: 'نمونه امروز'},
  start: {en: 'Start', fa: 'شروع'},
  next: {en: 'Next', fa: 'بعدی'},
  finish: {en: 'Finish', fa: 'پایان'},
  score: {en: 'Score', fa: 'امتیاز'},
  correct: {en: 'Correct', fa: 'درست'},
  wrong: {en: 'Not quite', fa: 'اشتباه'},
  explanation: {en: 'Why', fa: 'چرا'},
  tapToReveal: {en: 'Tap to reveal', fa: 'برای دیدن بزن'},
  known: {en: 'I know this', fa: 'بلدم'},
  stillLearning: {en: 'Still learning', fa: 'هنوز یاد نگرفتم'},
  markLearned: {en: 'Mark learned', fa: 'یاد گرفتم'},
  learned: {en: 'Learned', fa: 'یاد گرفته‌شده'},
  coverage: {en: 'Coverage', fa: 'پوشش'},
  bookmark: {en: 'Bookmark', fa: 'نشان‌کردن'},
  bookmarked: {en: 'Bookmarked', fa: 'نشان‌شده'},
  myBookmarks: {en: 'My bookmarks', fa: 'نشان‌های من'},
  myNotes: {en: 'My notes', fa: 'یادداشت‌های من'},
  addNote: {en: 'Add a note…', fa: 'یادداشت بنویس…'},
  save: {en: 'Save', fa: 'ذخیره'},
  xp: {en: 'XP', fa: 'امتیاز'},
  level: {en: 'Level', fa: 'سطح'},
  language: {en: 'Language', fa: 'زبان'},
  about: {en: 'About', fa: 'درباره'},
  version: {en: 'Version', fa: 'نسخه'},
  buildId: {en: 'Build ID', fa: 'شناسه بیلد'},
  offlineNote: {
    en: 'Offline-first — all content is bundled, no internet needed.',
    fa: 'آفلاین — همه‌ی محتوا داخل اپ است، اینترنت لازم نیست.',
  },
  noTrackingNote: {
    en: 'No tracking, no phone-home. Your progress stays on this device.',
    fa: 'بدون ردیابی. پیشرفت شما فقط روی همین دستگاه می‌ماند.',
  },
  emptySearch: {en: 'Nothing found. Try another word.', fa: 'چیزی پیدا نشد. واژه دیگری را امتحان کن.'},
  emptyBookmarks: {en: 'No bookmarks yet. Tap the bookmark icon on any item.', fa: 'هنوز نشانی نیست. روی هر مورد، نشان را بزن.'},
  resetProgress: {en: 'Reset progress', fa: 'ریست پیشرفت'},
  resetConfirm: {en: 'Progress, XP and bookmarks will be cleared.', fa: 'پیشرفت، امتیاز و نشان‌ها پاک می‌شوند.'},
  cancel: {en: 'Cancel', fa: 'لغو'},
  confirm: {en: 'Confirm', fa: 'تایید'},
  done: {en: 'Done', fa: 'تمام'},
  loading: {en: 'Loading…', fa: 'در حال بارگذاری…'},
  errorLoading: {en: 'Could not load content.', fa: 'محتوا بارگذاری نشد.'},
  severity: {en: 'Severity', fa: 'شدت'},
  attck: {en: 'MITRE ATT&CK', fa: 'مایتر اتک'},
  logSource: {en: 'Log source', fa: 'منبع لاگ'},
  response: {en: 'Response', fa: 'پاسخ'},
  detection: {en: 'Detection', fa: 'تشخیص'},
  prevention: {en: 'Prevention', fa: 'پیشگیری'},
  impact: {en: 'Impact', fa: 'اثر'},
  lesson: {en: 'SOC lesson', fa: 'درس ساک'},
  victim: {en: 'Victim', fa: 'قربانی'},
  attacker: {en: 'Attacker', fa: 'مهاجم'},
  year: {en: 'Year', fa: 'سال'},
  vector: {en: 'Entry vector', fa: 'بردار ورود'},
  attribution: {en: 'Attribution', fa: 'انتساب'},
  howItWorks: {en: 'How it works', fa: 'چطور کار می‌کند'},
  steps: {en: 'Steps', fa: 'قدم‌ها'},
  verify: {en: 'Verify', fa: 'راستی‌آزمایی'},
  freeTools: {en: 'Free tools', fa: 'ابزارهای رایگان'},
  question: {en: 'Question', fa: 'سوال'},
  of: {en: 'of', fa: 'از'},
  tryAgain: {en: 'Try again', fa: 'دوباره'},
  viewResults: {en: 'View results', fa: 'دیدن نتیجه'},
  streak: {en: 'Streak', fa: 'رشته'},
  tier1: {en: 'Tier 1', fa: 'سطح ۱'},
  tier2: {en: 'Tier 2', fa: 'سطح ۲'},
  tier3: {en: 'Tier 3', fa: 'سطح ۳'},
  lead: {en: 'Lead', fa: 'لید'},
  beginner: {en: 'Beginner', fa: 'مبتدی'},
  intermediate: {en: 'Intermediate', fa: 'متوسط'},
  advanced: {en: 'Advanced', fa: 'پیشرفته'},
  expert: {en: 'Expert / Lead', fa: 'متخصص / لید'},
  all: {en: 'All', fa: 'همه'},
  irCases: {en: 'Iran', fa: 'ایران'},
  worldCases: {en: 'World', fa: 'دنیا'},
  dataSources: {en: 'Data sources', fa: 'منابع داده'},
  sourcesNote: {
    en: 'MITRE ATT&CK v19 · NIST CSF 2.0 · NIST SP 800-61 Rev 3 · CISA KEV · DBIR 2026 · IBM 2025 · SOC study guide',
    fa: 'مایتر اتک نسخه ۱۹ · NIST CSF 2.0 · NIST SP 800-61 Rev 3 · CISA KEV · DBIR 2026 · IBM 2025 · کتاب آموزشی ساک',
  },
};

export function t(key: keyof typeof strings, lang: Lang): string {
  return strings[key][lang];
}

/** Pick the right language string from a data item field pair. */
export function pick(item: Record<string, unknown>, base: string, lang: Lang): string {
  const v = item[`${base}_${lang}`] ?? item[`${base}_en`] ?? item[base];
  return typeof v === 'string' ? v : '';
}

/** Pick an array field (e.g. tools, techniques) in the current language. */
export function pickList(item: Record<string, unknown>, base: string, lang: Lang): string[] {
  const v = item[`${base}_${lang}`] ?? item[`${base}_en`] ?? item[base];
  return Array.isArray(v) ? (v as unknown[]).map(String) : [];
}
