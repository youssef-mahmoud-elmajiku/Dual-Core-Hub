import 'package:flutter/material.dart';

class AppLocalizations {
  final Locale locale;

  AppLocalizations(this.locale);

  static AppLocalizations of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations) ??
        AppLocalizations(const Locale('ar'));
  }

  static const LocalizationsDelegate<AppLocalizations> delegate =
      _AppLocalizationsDelegate();

  static final Map<String, Map<String, String>> _localizedValues = {
    'en': {
      'appName': 'Dual-Core Hub',
      'systemSub': 'Aura v2.4 • Academic & Agency',
      'daily': 'Daily',
      'academic': 'Academic',
      'agency': 'Agency',
      'schedule': 'Schedule',
      'profile': 'Profile',
      'analytics': 'Analytics',
      'dailyOperations': 'Daily Operations',
      'todayDate': 'Wednesday, Oct 24',
      'scheduleConflictDetected': 'SCHEDULE OVERLAP DETECTED',
      'scheduleConflictDesc': 'Client Pitch vs AI Lecture (11:00 AM)',
      'academicPulse': 'ACADEMIC PULSE',
      'agencyPulse': 'AGENCY RETENTION',
      'lectureScanner': 'Lecture Scanner',
      'lectureScannerDesc': 'Instant OCR & Cards',
      'deepWorkHub': 'Deep Work Hub',
      'deepWorkHubDesc': 'Focus Soundscapes',
      'flashcardsDue': 'Spaced Flashcards',
      'flashcardsDueDesc': '8 Cards Due Today',
      'capstoneProject': 'Capstone Project',
      'capstoneProgress': 'Phase 3: 68% Done',
      'resolveConflict': 'Resolve Conflict',
      'startFocus': 'Start Focus',
      'darkMode': 'Dark Mode',
      'lightMode': 'Light Mode',
      'language': 'Language',
      'arabic': 'العربية',
      'english': 'English',
    },
    'ar': {
      'appName': 'نظام دوال-كور المزدوج',
      'systemSub': 'نظام أورا v2.4 • للأكاديميين ورواد الأعمال',
      'daily': 'اليومي',
      'academic': 'الأكاديمي',
      'agency': 'الوكالة',
      'schedule': 'الجدول',
      'profile': 'الملف الشخصي',
      'analytics': 'الإحصائيات',
      'dailyOperations': 'العمليات اليومية',
      'todayDate': 'الأربعاء، ٢٤ أكتوبر',
      'scheduleConflictDetected': 'تم اكتشاف تعارض في المواعيد',
      'scheduleConflictDesc': 'عرض العميل vs محاضرة الذكاء الاصطناعي (١١:٠٠ ص)',
      'academicPulse': 'المؤشر الأكاديمي',
      'agencyPulse': 'إيرادات الوكالة',
      'lectureScanner': 'ماسح المحاضرات',
      'lectureScannerDesc': 'مسح فوري OCR وبطاقات',
      'deepWorkHub': 'مؤقت التركيز العميق',
      'deepWorkHubDesc': 'مؤثرات صوتية هادئة',
      'flashcardsDue': 'البطاقات المتباعدة',
      'flashcardsDueDesc': '٨ بطاقات مستحقة اليوم',
      'capstoneProject': 'مشروع التخرج',
      'capstoneProgress': 'المرحلة ٣: ٦٨٪ مكتمل',
      'resolveConflict': 'حل التعارض',
      'startFocus': 'بدء التركيز',
      'darkMode': 'الوضع الداكن',
      'lightMode': 'الوضع الفاتح (Light)',
      'language': 'اللغة',
      'arabic': 'العربية',
      'english': 'English',
    },
  };

  String translate(String key) {
    return _localizedValues[locale.languageCode]?[key] ?? key;
  }
}

class _AppLocalizationsDelegate
    extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  bool isSupported(Locale locale) => ['en', 'ar'].contains(locale.languageCode);

  @override
  Future<AppLocalizations> load(Locale locale) async {
    return AppLocalizations(locale);
  }

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}
