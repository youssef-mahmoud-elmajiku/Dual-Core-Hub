export type AppLanguage = "en" | "ar";

export interface Translations {
  // Navigation & Core
  appName: string;
  systemSub: string;
  daily: string;
  academic: string;
  agency: string;
  schedule: string;
  profile: string;
  analytics: string;
  screens: string;
  switchScreen: string;
  selectScreenDesc: string;
  back: string;
  resolve: string;
  cancel: string;
  save: string;
  delete: string;
  done: string;
  close: string;
  active: string;
  connected: string;
  online: string;
  offline: string;

  // Header Toolbar
  language: string;
  arabic: string;
  english: string;
  theme: string;
  darkMode: string;
  lightMode: string;
  frameMode: string;
  fullMode: string;
  firebaseSync: string;
  latency: string;

  // Daily Hub
  dailyOperations: string;
  todayDate: string;
  scheduleConflictDetected: string;
  scheduleConflictDesc: string;
  academicMetric: string;
  gpaStatus: string;
  agencyVolume: string;
  monthlyRetainer: string;
  autonomousTools: string;
  lectureScanner: string;
  lectureScannerDesc: string;
  deepWorkHub: string;
  deepWorkHubDesc: string;
  spacedFlashcards: string;
  flashcardsDueDesc: string;
  capstoneProject: string;
  capstoneProgressDesc: string;
  todaysAgenda: string;
  upcomingMeetings: string;
  noConflicts: string;

  // Academic Hub
  academicCore: string;
  academicSub: string;
  activeCourses: string;
  attendanceRate: string;
  checkIn: string;
  gradeStanding: string;
  instructor: string;
  lecturesAttended: string;
  scanLecture: string;
  takeExamPrep: string;

  // Agency Dashboard
  agencyDashboard: string;
  agencySub: string;
  mrr: string;
  vsLastMonth: string;
  activeClients: string;
  clientDiscovery: string;
  actionItems: string;
  contractValue: string;
  addNewTask: string;
  generateInvoice: string;

  // Scheduler & Conflict Shield
  smartScheduler: string;
  timetableSub: string;
  overlapConflict: string;
  academicEvent: string;
  agencyEvent: string;
  conflictShieldActive: string;
  resolveStrategyTitle: string;
  rescheduleAgency: string;
  attendAsync: string;

  // Scanner & AI Summary
  cameraScanner: string;
  scannerPrompt: string;
  ocrProcessing: string;
  captureAnalyze: string;
  smartSummaryTitle: string;
  examAlert: string;
  keyTakeaways: string;
  practiceCards: string;

  // Deep Work & Flashcards
  deepWorkSession: string;
  focusing: string;
  ready: string;
  startFocus: string;
  pauseSession: string;
  flipCardHint: string;
  flipBackHint: string;
  again: string;
  hard: string;
  good: string;
  easy: string;
  masteryScore: string;
  totalCards: string;

  // Capstone & Attendance
  capstoneTitle: string;
  milestones: string;
  attendanceTracker: string;
  safeAttendance: string;
  warningAttendance: string;

  // Profile & Settings
  profileTitle: string;
  accountEcosystem: string;
  academicStanding: string;
  agencyRevenue: string;
  cloudIntegrations: string;
  driveSync: string;
  geminiEngine: string;
  firestoreSync: string;
  displayTheme: string;
  displayLanguage: string;
  selectTheme: string;
  selectLanguage: string;
}

export const translations: Record<AppLanguage, Translations> = {
  en: {
    appName: "Dual-Core System",
    systemSub: "Aura v2.4 • Academic & Agency",
    daily: "Daily",
    academic: "Academic",
    agency: "Agency",
    schedule: "Schedule",
    profile: "Profile",
    analytics: "Analytics",
    screens: "Screens",
    switchScreen: "Flutter Screen Switcher",
    selectScreenDesc: "Select any screen to preview",
    back: "Back",
    resolve: "Resolve",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    done: "Done",
    close: "Close",
    active: "Active",
    connected: "Connected",
    online: "Online",
    offline: "Offline",

    language: "Language",
    arabic: "العربية",
    english: "English",
    theme: "Theme",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    frameMode: "Phone Shell",
    fullMode: "Fluid View",
    firebaseSync: "Cloud Sync",
    latency: "Latency",

    dailyOperations: "Daily Operations",
    todayDate: "Wednesday, Oct 24",
    scheduleConflictDetected: "SCHEDULE OVERLAP DETECTED",
    scheduleConflictDesc: "Client Pitch vs. AI Algorithms Lecture (11:00 AM)",
    academicMetric: "ACADEMIC METRIC",
    gpaStatus: "GPA Status",
    agencyVolume: "AGENCY VOLUME",
    monthlyRetainer: "Oct Retainer",
    autonomousTools: "Autonomous Tools",
    lectureScanner: "Lecture Scanner",
    lectureScannerDesc: "Instant OCR & Cards",
    deepWorkHub: "Deep Work Hub",
    deepWorkHubDesc: "Focus Soundscapes",
    spacedFlashcards: "Spaced Flashcards",
    flashcardsDueDesc: "8 Cards Due Today",
    capstoneProject: "Capstone Project",
    capstoneProgressDesc: "Phase 3: 68% Done",
    todaysAgenda: "Today's Dual Schedule",
    upcomingMeetings: "Client Discovery Lab",
    noConflicts: "Zero Schedule Conflicts",

    academicCore: "Academic Core",
    academicSub: "Senior Year • Semester 1",
    activeCourses: "Active Courses & Attendance",
    attendanceRate: "Attendance Rate",
    checkIn: "Check In",
    gradeStanding: "Grade Standing",
    instructor: "Instructor",
    lecturesAttended: "Lectures Attended",
    scanLecture: "Scan Board / Notes",
    takeExamPrep: "Exam Prep Questions",

    agencyDashboard: "Agency Dashboard",
    agencySub: "Elmajiku AI Studios • Founder Hub",
    mrr: "Monthly Recurring Revenue",
    vsLastMonth: "+24% vs last month",
    activeClients: "Active Client Contracts",
    clientDiscovery: "Client Discovery & Zoom Notes",
    actionItems: "AI Action Items",
    contractValue: "Contract Value",
    addNewTask: "Add Agency Task",
    generateInvoice: "Create Invoice",

    smartScheduler: "Smart Scheduler",
    timetableSub: "Dual-Stream Synchronized Timetable",
    overlapConflict: "OVERLAP CONFLICT",
    academicEvent: "ACADEMIC",
    agencyEvent: "AGENCY",
    conflictShieldActive: "Conflict Shield Protected",
    resolveStrategyTitle: "AI Conflict Resolution",
    rescheduleAgency: "Reschedule Client Pitch to 1:00 PM",
    attendAsync: "Watch Lecture Async via Drive Recording",

    cameraScanner: "Lecture Camera Scanner",
    scannerPrompt: "Point Camera at Board or Lecture Slide",
    ocrProcessing: "Gemini Multimodal OCR in Progress...",
    captureAnalyze: "Capture & Analyze Lecture",
    smartSummaryTitle: "AI Smart Summary & Synthesis",
    examAlert: "CRITICAL EXAM ALERT",
    keyTakeaways: "Key Algorithmic Concepts",
    practiceCards: "Generated Spaced Cards",

    deepWorkSession: "Deep Work Session",
    focusing: "FOCUSING",
    ready: "READY",
    startFocus: "Start Focus Session",
    pauseSession: "Pause Session",
    flipCardHint: "Tap to reveal answer & proof",
    flipBackHint: "Tap to flip back to question",
    again: "Again (1m)",
    hard: "Hard (10m)",
    good: "Good (1d)",
    easy: "Easy (4d)",
    masteryScore: "Mastery Score",
    totalCards: "Total Cards",

    capstoneTitle: "Capstone Graduation Project",
    milestones: "Project Milestones",
    attendanceTracker: "University Attendance Shield",
    safeAttendance: "Safe (Above 80%)",
    warningAttendance: "Warning Threshold",

    profileTitle: "Dual-Core Profile & Systems",
    accountEcosystem: "Founder & Scholar Ecosystem",
    academicStanding: "Academic Standing",
    agencyRevenue: "Agency Closed Volume",
    cloudIntegrations: "Cloud & AI Infrastructure",
    driveSync: "Google Drive Sync",
    geminiEngine: "Gemini 2.5 Flash Engine",
    firestoreSync: "Firebase Cloud Firestore",
    displayTheme: "Display Theme",
    displayLanguage: "Language / اللغة",
    selectTheme: "Select App Theme",
    selectLanguage: "Select System Language",
  },
  ar: {
    appName: "نظام دوال-كور المزدوج",
    systemSub: "نظام أورا v2.4 • للأكاديميين ورواد الأعمال",
    daily: "اليومي",
    academic: "الأكاديمي",
    agency: "الوكالة",
    schedule: "الجدول",
    profile: "الملف الشخصي",
    analytics: "الإحصائيات",
    screens: "الشاشات",
    switchScreen: "مبدل شاشات فلاتر",
    selectScreenDesc: "اختر أي شاشة لمعاينتها مباشرة",
    back: "رجوع",
    resolve: "حل التعارض",
    cancel: "إلغاء",
    save: "حفظ",
    delete: "حذف",
    done: "تم",
    close: "إغلاق",
    active: "نشط",
    connected: "متصل",
    online: "متصل سحابياً",
    offline: "غير متصل",

    language: "اللغة",
    arabic: "العربية",
    english: "English",
    theme: "المظهر",
    darkMode: "الوضع الداكن (Dark)",
    lightMode: "الوضع الفاتح (Light)",
    frameMode: "إطار الهاتف",
    fullMode: "عرض متجاوب",
    firebaseSync: "مزامنة سحابية",
    latency: "الاستجابة",

    dailyOperations: "العمليات اليومية",
    todayDate: "الأربعاء، ٢٤ أكتوبر",
    scheduleConflictDetected: "تم اكتشاف تعارض في المواعيد",
    scheduleConflictDesc: "عرض العميل vs محاضرة الذكاء الاصطناعي (١١:٠٠ ص)",
    academicMetric: "المؤشر الأكاديمي",
    gpaStatus: "المعدل التراكمي GPA",
    agencyVolume: "إيرادات الوكالة",
    monthlyRetainer: "عقود شهر أكتوبر",
    autonomousTools: "الأدوات الذكية المستقلة",
    lectureScanner: "ماسح المحاضرات",
    lectureScannerDesc: "مسح فوري OCR وبطاقات",
    deepWorkHub: "مؤقت التركيز العميق",
    deepWorkHubDesc: "مؤثرات صوتية هادئة",
    spacedFlashcards: "البطاقات المتباعدة",
    flashcardsDueDesc: "٨ بطاقات مستحقة اليوم",
    capstoneProject: "مشروع التخرج",
    capstoneProgressDesc: "المرحلة ٣: ٦٨٪ مكتمل",
    todaysAgenda: "جدول اليوم المتزامن",
    upcomingMeetings: "مختبر اجتماعات العملاء",
    noConflicts: "لا توجد أي تعارضات",

    academicCore: "القلب الأكاديمي",
    academicSub: "السنة الرابعة • الفصل الدراسي الأول",
    activeCourses: "المقررات الدراسية والحضور",
    attendanceRate: "نسبة الحضور",
    checkIn: "تسجيل حضور",
    gradeStanding: "التقدير الحالي",
    instructor: "أستاذ المادة",
    lecturesAttended: "المحاضرات المحضورة",
    scanLecture: "مسح السبورة والملاحظات",
    takeExamPrep: "أسئلة مراجعة الامتحانات",

    agencyDashboard: "لوحة تحكم الوكالة",
    agencySub: "استوديوهات الماجيكو للذكاء الاصطناعي",
    mrr: "الإيراد الشهري المتكرر (MRR)",
    vsLastMonth: "+٢٤٪ مقارنة بالشهر السابق",
    activeClients: "عقود العملاء النشطة",
    clientDiscovery: "مكالمات العملاء والملاحظات",
    actionItems: "المهام المستخرجة بالذكاء الاصطناعي",
    contractValue: "قيمة العقد",
    addNewTask: "إضافة مهمة جديدة",
    generateInvoice: "إنشاء فاتورة",

    smartScheduler: "الجدول الذكي",
    timetableSub: "جدول متزامن بين الجامعة والوكالة",
    overlapConflict: "تعارض في التوقيت",
    academicEvent: "جامعي",
    agencyEvent: "وكالة",
    conflictShieldActive: "درع حماية المواعيد مفعّل",
    resolveStrategyTitle: "حل التعارض بالذكاء الاصطناعي",
    rescheduleAgency: "إعادة جدولة مكالمة العميل للساعة ١:٠٠ م",
    attendAsync: "حضور المحاضرة مسجلة عبر Google Drive",

    cameraScanner: "ماسح المحاضرات الذكي",
    scannerPrompt: "وجّه الكاميرا نحو السبورة أو شريحة العرض",
    ocrProcessing: "جارٍ تحليل المحتوى بواسطة Gemini Multimodal OCR...",
    captureAnalyze: "التقاط وتحليل المحاضرة",
    smartSummaryTitle: "الملخص الذكي والتوليد التلقائي",
    examAlert: "تنبيه هام للاختبار",
    keyTakeaways: "المفاهيم الخوارزمية الأساسية",
    practiceCards: "البطاقات التعليمية المولدة",

    deepWorkSession: "جلسة العمل المركز (Deep Work)",
    focusing: "جلسة تركيز جارية",
    ready: "جاهز للبدء",
    startFocus: "بدء جلسة التركيز",
    pauseSession: "إيقاف مؤقت",
    flipCardHint: "المس البطاقة لإظهار الإجابة والإثبات",
    flipBackHint: "المس للرجوع للسؤال",
    again: "إعادة (١ دقيقة)",
    hard: "صعب (١٠ دقائق)",
    good: "جيد (١ يوم)",
    easy: "سهل (٤ أيام)",
    masteryScore: "نسبة الإتقان",
    totalCards: "إجمالي البطاقات",

    capstoneTitle: "مشروع التخرج النهائي (Capstone)",
    milestones: "مراحل المشروع الرئيسية",
    attendanceTracker: "درع حماية الحضور والغياب",
    safeAttendance: "آمن (فوق ٨٠٪)",
    warningAttendance: "تحذير اقتراب الحرمان",

    profileTitle: "الملف المزدوج والأنظمة السحابية",
    accountEcosystem: "نظام الطالب ورائد الأعمال",
    academicStanding: "المستوى الأكاديمي",
    agencyRevenue: "إجمالي حجم عقود الوكالة",
    cloudIntegrations: "البنية السحابية والذكاء الاصطناعي",
    driveSync: "مزامنة Google Drive",
    geminiEngine: "محرك Gemini 2.5 Flash",
    firestoreSync: "قاعدة بيانات Firebase Firestore",
    displayTheme: "مظهر التطبيق",
    displayLanguage: "لغة العرض / Language",
    selectTheme: "اختر مظهر الواجهة",
    selectLanguage: "اختر لغة النظام",
  },
};
