import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { ScreenId } from "../types";
import {
  Wifi,
  Battery,
  Signal,
  Sun,
  Moon,
  Globe,
  Smartphone,
  Monitor,
  Menu,
  X,
  ChevronDown,
  Bell,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { DailyHubScreen } from "./screens/DailyHubScreen";
import { AnalyticsScreen } from "./screens/AnalyticsScreen";
import { SmartSummaryScreen } from "./screens/SmartSummaryScreen";
import { ScannerScreen } from "./screens/ScannerScreen";
import { AcademicHubScreen } from "./screens/AcademicHubScreen";
import { FlashcardsHomeScreen } from "./screens/FlashcardsHomeScreen";
import { FlashcardReviewScreen } from "./screens/FlashcardReviewScreen";
import { AgencyDashboardScreen } from "./screens/AgencyDashboardScreen";
import { ClientMeetingsScreen } from "./screens/ClientMeetingsScreen";
import { DeepWorkTimerScreen } from "./screens/DeepWorkTimerScreen";
import { SchedulerScreen } from "./screens/SchedulerScreen";
import { GraduationProjectScreen } from "./screens/GraduationProjectScreen";
import { AttendanceTrackerScreen } from "./screens/AttendanceTrackerScreen";
import { ConflictSettingsScreen } from "./screens/ConflictSettingsScreen";
import { ProfileSettingsScreen } from "./screens/ProfileSettingsScreen";
import { BottomNavBar } from "./BottomNavBar";

export const PhoneContainer: React.FC = () => {
  const {
    currentScreen,
    navigateTo,
    theme,
    setTheme,
    language,
    setLanguage,
    t,
    isFrameMode,
    setIsFrameMode,
    toasts,
    dismissToast,
  } = useApp();

  const [showScreenDrawer, setShowScreenDrawer] = useState<boolean>(false);
  const isDark = theme === "dark" || theme === "code";

  const screenList: { id: ScreenId; labelEn: string; labelAr: string; icon: string; groupEn: string; groupAr: string }[] = [
    { id: "daily_hub", labelEn: "Daily Operations Hub", labelAr: "العمليات اليومية (الرئيسية)", icon: "☀️", groupEn: "Main", groupAr: "الرئيسية" },
    { id: "analytics", labelEn: "Dual-Core Analytics", labelAr: "تحليلات الأداء المزدوج", icon: "📊", groupEn: "Main", groupAr: "الرئيسية" },
    { id: "academic_hub", labelEn: "Academic Syllabus & Pulse", labelAr: "القلب الأكاديمي والمقررات", icon: "📚", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "scanner", labelEn: "AI Document Scanner", labelAr: "ماسح المستندات والمحاضرات", icon: "📷", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "smart_summary", labelEn: "Smart Summary & Synthesis", labelAr: "الملخص الذكي والتوليد", icon: "🧠", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "flashcards_home", labelEn: "Flashcards Decks", labelAr: "مكتبة البطاقات التعليمية", icon: "🗂️", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "flashcard_session", labelEn: "Flashcard Active Review", labelAr: "جلسة مراجعة البطاقات", icon: "⚡", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "attendance_tracker", labelEn: "Attendance Shield", labelAr: "درع متابعة الحضور والغياب", icon: "📋", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "graduation_project", labelEn: "Graduation Capstone", labelAr: "مشروع التخرج (Capstone)", icon: "🎓", groupEn: "Academic", groupAr: "أكاديمي" },
    { id: "agency_dashboard", labelEn: "Agency Business Hub", labelAr: "لوحة تحكم الوكالة والإيرادات", icon: "💼", groupEn: "Agency", groupAr: "الوكالة" },
    { id: "client_meetings", labelEn: "Client Discovery & Audio", labelAr: "مكالمات العملاء والملاحظات", icon: "🎙️", groupEn: "Agency", groupAr: "الوكالة" },
    { id: "deep_work_timer", labelEn: "Deep Work Focus Session", labelAr: "مؤقت التركيز والإنتاجية", icon: "⏱️", groupEn: "Agency", groupAr: "الوكالة" },
    { id: "scheduler", labelEn: "Smart Scheduler & Shield", labelAr: "الجدول الذكي وحل التعارض", icon: "📅", groupEn: "Productivity", groupAr: "الإنتاجية" },
    { id: "conflict_settings", labelEn: "Conflict Shield Settings", labelAr: "إعدادات درع التعارض", icon: "🛡️", groupEn: "Settings", groupAr: "الإعدادات" },
    { id: "profile_settings", labelEn: "Profile & Cloud Ecosystem", labelAr: "الملف الشخصي والأنظمة", icon: "👤", groupEn: "Settings", groupAr: "الإعدادات" },
  ];

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case "daily_hub":
        return <DailyHubScreen />;
      case "analytics":
        return <AnalyticsScreen />;
      case "smart_summary":
        return <SmartSummaryScreen />;
      case "scanner":
        return <ScannerScreen />;
      case "academic_hub":
        return <AcademicHubScreen />;
      case "flashcards_home":
        return <FlashcardsHomeScreen />;
      case "flashcard_session":
        return <FlashcardReviewScreen />;
      case "agency_dashboard":
        return <AgencyDashboardScreen />;
      case "client_meetings":
        return <ClientMeetingsScreen />;
      case "deep_work_timer":
        return <DeepWorkTimerScreen />;
      case "scheduler":
        return <SchedulerScreen />;
      case "graduation_project":
        return <GraduationProjectScreen />;
      case "attendance_tracker":
        return <AttendanceTrackerScreen />;
      case "conflict_settings":
        return <ConflictSettingsScreen />;
      case "profile_settings":
        return <ProfileSettingsScreen />;
      default:
        return <DailyHubScreen />;
    }
  };

  const hideBottomBar = currentScreen === "scanner" || currentScreen === "flashcard_session";

  const toggleLanguageMode = () => {
    setLanguage(language === "ar" ? "en" : "ar");
  };

  const toggleThemeMode = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-between p-2 sm:p-4 selection:bg-orange-500 selection:text-black transition-colors duration-300 ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f1f5f9] text-slate-900"
      }`}
    >
      {/* Top Workspace Toolbar */}
      <header
        className={`w-full max-w-5xl mb-3 flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 rounded-2xl backdrop-blur-md transition-all shadow-xl border ${
          isDark
            ? "bg-[#0a0a0a]/95 border-white/10 text-[#f5f2ed]"
            : "bg-white/95 border-slate-200 text-slate-800"
        }`}
      >
        {/* App Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-orange-600 rounded-xl flex items-center justify-center font-bold text-white italic text-sm select-none shadow-md shadow-orange-600/30">
            D
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-bold tracking-tight">
                {t.appName}
              </span>
              <span className="hidden sm:inline-block text-[9px] uppercase tracking-wider px-2 py-0.5 border rounded-md text-orange-500 bg-orange-500/10 border-orange-500/20 font-mono font-medium">
                v2.5
              </span>
            </div>
            <p className="text-[10px] opacity-60 hidden md:block">{t.systemSub}</p>
          </div>
        </div>

        {/* Center Status Indicators */}
        <div className="hidden lg:flex items-center gap-4 text-[10px] uppercase font-mono opacity-70">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>{t.firebaseSync}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-orange-500 font-bold">38ms</span>
            <span>{t.latency}</span>
          </div>
        </div>

        {/* Action Controls: Language Toggle, Theme Toggle, Screens Navigator, Frame Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher Button */}
          <button
            onClick={toggleLanguageMode}
            id="lang-toggle-btn"
            className={`flex items-center gap-1.5 py-1.5 px-2.5 sm:px-3 rounded-xl border text-xs font-bold transition-all active:scale-95 shadow-sm ${
              language === "ar"
                ? "bg-emerald-600/10 border-emerald-500/30 text-emerald-500 hover:bg-emerald-600/20"
                : "bg-blue-600/10 border-blue-500/30 text-blue-500 hover:bg-blue-600/20"
            }`}
            title="Switch Language (العربية / English)"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language === "ar" ? "العربية (AR)" : "English (EN)"}</span>
          </button>

          {/* Theme Switcher Button (Dark Mode / White Mode) */}
          <button
            onClick={toggleThemeMode}
            id="theme-toggle-btn"
            className={`flex items-center gap-1.5 py-1.5 px-2.5 sm:px-3 rounded-xl border text-xs font-bold transition-all active:scale-95 shadow-sm ${
              isDark
                ? "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20"
                : "bg-indigo-600/10 border-indigo-500/30 text-indigo-600 hover:bg-indigo-600/20"
            }`}
            title="Toggle Light / Dark Mode"
          >
            {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isDark ? t.darkMode : t.lightMode}</span>
          </button>

          {/* Screen Drawer Menu */}
          <button
            onClick={() => setShowScreenDrawer(!showScreenDrawer)}
            id="screen-menu-btn"
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-orange-600/20 transition-all active:scale-95"
          >
            <Menu className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.screens}</span>
            <span className="text-[10px] opacity-80">({screenList.length})</span>
            <ChevronDown className="w-3 h-3 opacity-80" />
          </button>

          {/* Phone Shell / Responsive Full-Width Toggle */}
          <button
            onClick={() => setIsFrameMode(!isFrameMode)}
            id="frame-toggle-btn"
            className={`p-2 rounded-xl border transition-colors ${
              isDark
                ? isFrameMode
                  ? "bg-white/10 border-white/20 text-orange-400"
                  : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                : isFrameMode
                ? "bg-slate-200 border-slate-300 text-orange-600"
                : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
            title="Toggle Flutter Phone Frame vs Full Web"
          >
            {isFrameMode ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Screen Navigator Modal / Drawer */}
      <AnimatePresence>
        {showScreenDrawer && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`rounded-3xl p-5 max-w-md w-full shadow-2xl space-y-4 max-h-[85vh] flex flex-col border ${
                isDark
                  ? "bg-[#0f0f0f] border-white/10 text-[#f5f2ed]"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between border-b pb-3 border-inherit/40">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-orange-600/10 border border-orange-500/30 flex items-center justify-center text-orange-500 font-bold text-sm">
                    ✦
                  </div>
                  <div>
                    <h3 className="text-sm font-bold tracking-tight">
                      {t.switchScreen}
                    </h3>
                    <p className="text-[10px] opacity-60">
                      {t.selectScreenDesc}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowScreenDrawer(false)}
                  className="p-1 opacity-60 hover:opacity-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 space-y-2 pr-1">
                {screenList.map((screen, idx) => (
                  <button
                    key={screen.id}
                    onClick={() => {
                      navigateTo(screen.id);
                      setShowScreenDrawer(false);
                    }}
                    className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all ${
                      currentScreen === screen.id
                        ? isDark
                          ? "bg-white/[0.08] border-orange-500/50 text-[#f5f2ed] shadow-lg shadow-orange-950/30"
                          : "bg-orange-50 border-orange-400 text-orange-950 shadow-sm"
                        : isDark
                        ? "bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/[0.05] hover:text-[#f5f2ed] hover:border-white/10"
                        : "bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100 hover:text-slate-900 hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] opacity-40 font-mono">{idx < 9 ? "0" + (idx + 1) : idx + 1}</span>
                      <span className="text-sm">{screen.icon}</span>
                      <span className="text-xs font-medium">
                        {language === "ar" ? screen.labelAr : screen.labelEn}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] uppercase font-mono opacity-50">
                        {language === "ar" ? screen.groupAr : screen.groupEn}
                      </span>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          currentScreen === screen.id ? "bg-orange-500 shadow-[0_0_8px_#f97316]" : "opacity-20 bg-current"
                        }`}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Push Toast Notifications System */}
      <div className="fixed top-16 left-0 right-0 max-w-sm mx-auto z-50 px-4 pointer-events-none space-y-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`p-3.5 rounded-2xl shadow-2xl border pointer-events-auto flex items-start gap-3 backdrop-blur-xl ${
                toast.type === "conflict"
                  ? isDark
                    ? "bg-[#140b05]/95 border-orange-500/50 text-orange-200"
                    : "bg-orange-50/95 border-orange-400 text-orange-950"
                  : toast.type === "success"
                  ? isDark
                    ? "bg-[#05140b]/95 border-emerald-500/50 text-emerald-200"
                    : "bg-emerald-50/95 border-emerald-400 text-emerald-950"
                  : isDark
                  ? "bg-[#0f0f0f]/95 border-white/10 text-[#f5f2ed]"
                  : "bg-white/95 border-slate-200 text-slate-800"
              }`}
            >
              <div className="p-1.5 rounded-lg bg-orange-600/20 text-orange-500 shrink-0 border border-orange-500/30">
                <Bell className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 text-xs">
                <h4 className="font-bold tracking-tight">{toast.title}</h4>
                <p className="opacity-80 mt-0.5 leading-snug">{toast.message}</p>
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="opacity-40 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Presentation Canvas: Mobile Phone Frame OR Full Responsive Tablet/Desktop */}
      <main
        className={`w-full transition-all duration-300 flex items-center justify-center ${
          isFrameMode ? "max-w-[420px]" : "max-w-4xl"
        }`}
      >
        <div
          className={`w-full overflow-hidden flex flex-col transition-all duration-300 ${
            isFrameMode
              ? `h-[844px] max-h-[92vh] rounded-[48px] border-[8px] relative ${
                  isDark
                    ? "border-[#1a1a1a] shadow-[0_40px_80px_rgba(0,0,0,0.8)] bg-[#0f0f0f]"
                    : "border-slate-300 shadow-[0_30px_60px_rgba(0,0,0,0.15)] bg-white"
                }`
              : `min-h-[85vh] rounded-3xl border shadow-xl ${
                  isDark
                    ? "border-white/10 bg-[#0f0f0f] text-[#f5f2ed]"
                    : "border-slate-200 bg-white text-slate-900"
                }`
          }`}
        >
          {/* iOS / Flutter Dynamic Island & Status Bar (in Frame Mode) */}
          {isFrameMode && (
            <div
              className={`w-full px-6 pt-3 pb-1.5 flex items-center justify-between select-none z-30 shrink-0 border-b ${
                isDark
                  ? "bg-[#050505] text-[#f5f2ed] border-white/5"
                  : "bg-[#f8fafc] text-slate-700 border-slate-100"
              }`}
            >
              {/* Left Clock */}
              <span className="text-xs font-mono font-bold tracking-tight opacity-90">
                {language === "ar" ? "٩:٤١" : "9:41"}
              </span>

              {/* Dynamic Island Pill */}
              <div
                className={`w-20 h-4 rounded-full flex items-center justify-end px-2 gap-1.5 ${
                  isDark ? "bg-[#1a1a1a]" : "bg-slate-200"
                }`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-orange-600/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Right Status Icons */}
              <div className="flex items-center gap-1.5 text-xs opacity-70">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5" />
              </div>
            </div>
          )}

          {/* Active Screen Viewport */}
          <div
            className={`flex-1 flex flex-col overflow-hidden relative transition-colors ${
              isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f8fafc] text-slate-900"
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen + "-" + theme + "-" + language}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.18 }}
                className="flex-1 flex flex-col overflow-hidden"
              >
                {renderActiveScreen()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Persistent Navigation Bar */}
          {!hideBottomBar && <BottomNavBar />}

          {/* iOS Home Indicator Bar */}
          {isFrameMode && (
            <div
              className={`w-full py-1.5 flex justify-center shrink-0 border-t ${
                isDark ? "bg-[#050505] border-white/5" : "bg-[#f8fafc] border-slate-100"
              }`}
            >
              <div
                className={`w-28 h-1 rounded-full ${
                  isDark ? "bg-white/20" : "bg-slate-300"
                }`}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer Branding */}
      <footer
        className={`mt-3 text-center text-[11px] font-medium tracking-wider transition-colors ${
          isDark ? "text-white/40" : "text-slate-400"
        }`}
      >
        {t.appName} • {isDark ? t.darkMode : t.lightMode} • {language === "ar" ? "اللغة العربية" : "English"} • Powered by Gemini 2.5 Pro
      </footer>
    </div>
  );
};
