// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel
// Owner / author: VahidBoush. Builds are released only from the official repo.
// Anti-theft: ownership marking + build watermark + integrity check (see
// SECURITY.md). No phone-home, no tracking, no remote kill-switch — this app
// never sends data anywhere. Do not remove this branding.

/// Single source of truth for ownership, branding and build identity.
/// Every screen, data file, doc and release must use these constants so a
/// copied build still carries its owner.
class Branding {
  static const String appName = 'SOC Sentinel';
  static const String appNameFa = 'سنتینل ساک';
  static const String fullName = 'SOC Sentinel by VahidBoush';
  static const String fullNameFa = 'سنتینل ساک — ساخته‌ی وحید بوش';
  static const String owner = 'VahidBoush';
  static const String ownerFa = 'وحید بوش';
  static const String repo = 'https://github.com/vahidboush/soc-sentinel';
  static const String repoShort = 'vahidboush/soc-sentinel';
  static const String version = '1.0.3';
  static const int buildNumber = 1;
  // Build watermark embedded in the app, in every data file and in releases.
  // Format: SOCS-<version>-<owner>. Changing it without a release is a
  // tamper signal; the data-integrity check in data_loader.dart verifies it.
  static const String buildId = 'SOCS-1.0.3-VahidBoush';
  static const String copyrightEn =
      'Copyright (c) 2026 VahidBoush. All rights reserved.';
  static const String copyrightFa =
      '© ۲۰۲۶ وحید بوش — تمامی حقوق محفوظ است.';
  static const String licenceNoteEn =
      'SOC Sentinel by VahidBoush. Free for personal learning use. '
      'Redistribution must keep this notice and credit VahidBoush.';
  static const String licenceNoteFa =
      'سنتینل ساک، ساخته‌ی وحید بوش. استفاده‌ی شخصی و آموزشی آزاد است. '
      'بازتوزیع فقط با حفظ این اطلاعیه و ذکر نام وحید بوش مجاز است.';
  static const String antiTheftNoteEn =
      'Official builds are released only from github.com/vahidboush/soc-sentinel. '
      'If this copy came from anywhere else, it is unofficial.';
  static const String antiTheftNoteFa =
      'نسخه‌های رسمی فقط از github.com/vahidboush/soc-sentinel منتشر می‌شوند. '
      'هر نسخه‌ی دیگری غیررسمی است.';
}
