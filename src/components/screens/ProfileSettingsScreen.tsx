import React from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  Moon,
  Sun,
  Globe,
  Cloud,
  Database,
  Sparkles,
  Smartphone,
  Monitor,
  GraduationCap,
  ClipboardList,
  ShieldAlert,
  BrainCircuit,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";

export const ProfileSettingsScreen: React.FC = () => {
  const {
    goBack,
    profile,
    theme,
    setTheme,
    language,
    setLanguage,
    t,
    isFrameMode,
    setIsFrameMode,
    navigateTo,
  } = useApp();

  const isDark = theme === "dark" || theme === "code";

  return (
    <div
      className={`flex-1 flex flex-col min-h-full overflow-y-auto select-none transition-colors ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {/* Top Header */}
      <div
        className={`px-4 pt-3 pb-2.5 flex items-center justify-between sticky top-0 backdrop-blur-md z-10 border-b ${
          isDark ? "bg-[#050505]/95 border-white/10" : "bg-white/95 border-slate-200"
        }`}
      >
        <button
          onClick={goBack}
          className={`flex items-center gap-1 text-xs font-mono transition-colors ${
            isDark ? "text-white/60 hover:text-orange-400" : "text-slate-500 hover:text-orange-600"
          }`}
        >
          <ChevronLeft className={`w-4 h-4 ${language === "ar" ? "rotate-180" : ""}`} />
          <span>{t.back}</span>
        </button>

        <h1 className="text-sm font-semibold tracking-tight">
          {t.profileTitle}
        </h1>

        <div className="w-5" />
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-24">
        {/* User Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-5 border space-y-4 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center gap-3.5">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-16 h-16 rounded-2xl object-cover border border-orange-500/40 shadow-md"
            />
            <div>
              <h2 className="text-base font-bold">
                {language === "ar" ? "سارة الشريف" : profile.name}
              </h2>
              <p className="text-xs text-orange-500 font-mono mt-0.5">
                {language === "ar" ? "السنة الرابعة • هندسة ذكاء اصطناعي" : `${profile.academicYear} • ${profile.academicMajor}`}
              </p>
              <p className={`text-xs font-light ${isDark ? "text-white/60" : "text-slate-600"}`}>
                {language === "ar" ? "مؤسس تقني" : profile.agencyRole} @{" "}
                <span className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                  {language === "ar" ? "وكالة الماجيكو" : profile.agencyName}
                </span>
              </p>
            </div>
          </div>

          {/* Badges Grid */}
          <div className={`grid grid-cols-2 gap-2 pt-2 border-t text-center ${isDark ? "border-white/10" : "border-slate-100"}`}>
            <div className={`p-2.5 rounded-2xl border ${isDark ? "bg-white/[0.02] border-white/5" : "bg-slate-50 border-slate-100"}`}>
              <span className="text-[9px] uppercase font-mono text-orange-500 font-bold">
                {t.academicStanding}
              </span>
              <p className="text-sm font-semibold mt-0.5">
                {language === "ar" ? "GPA ٣.٩٤ (مرتبة الشرف)" : `GPA ${profile.gpa} (First Honors)`}
              </p>
            </div>
            <div className={`p-2.5 rounded-2xl border ${isDark ? "bg-white/[0.02] border-white/5" : "bg-slate-50 border-slate-100"}`}>
              <span className={`text-[9px] uppercase font-mono ${isDark ? "text-white/50" : "text-slate-500"}`}>
                {t.agencyRevenue}
              </span>
              <p className="text-sm font-semibold mt-0.5 text-emerald-500">
                {language === "ar" ? "+١٢٥,٠٠٠ $ عقود" : "$125,000+ Closed"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Language Selection */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {t.displayLanguage}
            </h3>
            <span className="text-[10px] opacity-60 font-mono">{t.selectLanguage}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => setLanguage("ar")}
              className={`py-3 px-3 rounded-2xl border flex items-center justify-center gap-2 font-bold text-xs transition-all ${
                language === "ar"
                  ? "bg-orange-600 border-orange-500 text-white shadow-md shadow-orange-600/30"
                  : isDark
                  ? "bg-[#050505] border-white/10 text-white/60 hover:text-white"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>العربية (Arabic)</span>
            </button>

            <button
              onClick={() => setLanguage("en")}
              className={`py-3 px-3 rounded-2xl border flex items-center justify-center gap-2 font-bold text-xs transition-all ${
                language === "en"
                  ? "bg-orange-600 border-orange-500 text-white shadow-md shadow-orange-600/30"
                  : isDark
                  ? "bg-[#050505] border-white/10 text-white/60 hover:text-white"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>English (الإنجليزية)</span>
            </button>
          </div>
        </div>

        {/* Theme Preference Switcher */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {t.displayTheme}
            </h3>
            <span className="text-[10px] opacity-60 font-mono">{t.selectTheme}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => setTheme("dark")}
              className={`py-3.5 px-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                isDark
                  ? "bg-orange-600 border-orange-500 text-white font-bold shadow-md shadow-orange-600/30"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Moon className="w-4 h-4" />
              <span className="text-xs font-medium">{t.darkMode}</span>
            </button>

            <button
              onClick={() => setTheme("light")}
              className={`py-3.5 px-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                !isDark
                  ? "bg-orange-600 border-orange-500 text-white font-bold shadow-md shadow-orange-600/30"
                  : "bg-[#050505] border-white/10 text-white/60 hover:text-white"
              }`}
            >
              <Sun className="w-4 h-4" />
              <span className="text-xs font-medium">{t.lightMode}</span>
            </button>
          </div>
        </div>

        {/* Device Frame Viewport Toggle */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider">
            {language === "ar" ? "هيكل عرض النموذج (Shell)" : "Device Mockup Shell"}
          </h3>

          <div
            className={`grid grid-cols-2 gap-2 p-1.5 rounded-2xl border ${
              isDark ? "bg-[#050505] border-white/5" : "bg-slate-100 border-slate-200"
            }`}
          >
            <button
              onClick={() => setIsFrameMode(true)}
              className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                isFrameMode
                  ? "bg-orange-600 text-white shadow-xs"
                  : isDark
                  ? "text-white/50 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{t.frameMode}</span>
            </button>
            <button
              onClick={() => setIsFrameMode(false)}
              className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                !isFrameMode
                  ? "bg-orange-600 text-white shadow-xs"
                  : isDark
                  ? "text-white/50 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>{t.fullMode}</span>
            </button>
          </div>
        </div>

        {/* Connected Ecosystem Integrations */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider">
            {t.cloudIntegrations}
          </h3>

          <div className="space-y-2">
            <div
              className={`flex items-center justify-between p-3 rounded-2xl border ${
                isDark ? "bg-white/[0.02] border-white/5" : "bg-slate-50 border-slate-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl border text-orange-500 flex items-center justify-center ${
                    isDark ? "bg-white/[0.04] border-white/10" : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <Cloud className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold">
                    {t.driveSync}
                  </h4>
                  <p className={`text-[10px] ${isDark ? "text-white/40" : "text-slate-500"}`}>
                    {language === "ar" ? "المحاضرات وملفات مشروع التخرج" : "Lectures, OCR & Capstone Artifacts"}
                  </p>
                </div>
              </div>
              <span className="text-[9px] font-mono uppercase font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                {t.connected}
              </span>
            </div>

            <div
              className={`flex items-center justify-between p-3 rounded-2xl border ${
                isDark ? "bg-white/[0.02] border-white/5" : "bg-slate-50 border-slate-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl border text-orange-500 flex items-center justify-center ${
                    isDark ? "bg-white/[0.04] border-white/10" : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold">
                    {t.geminiEngine}
                  </h4>
                  <p className={`text-[10px] ${isDark ? "text-white/40" : "text-slate-500"}`}>
                    {language === "ar" ? "معالجة متعددة الوسائط والتلخيص" : "Server Proxy API (Multimodal + Synthesis)"}
                  </p>
                </div>
              </div>
              <span className="text-[9px] font-mono uppercase font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                {t.active}
              </span>
            </div>

            <div
              className={`flex items-center justify-between p-3 rounded-2xl border ${
                isDark ? "bg-white/[0.02] border-white/5" : "bg-slate-50 border-slate-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl border text-orange-500 flex items-center justify-center ${
                    isDark ? "bg-white/[0.04] border-white/10" : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold">
                    {t.firestoreSync}
                  </h4>
                  <p className={`text-[10px] ${isDark ? "text-white/40" : "text-slate-500"}`}>
                    {language === "ar" ? "مزامنة فورية وتخزين محلي مؤقت" : "Real-time Persistence & Offline Cache"}
                  </p>
                </div>
              </div>
              <span className="text-[9px] font-mono uppercase font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20">
                {t.online}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Navigation Portal */}
        <div
          className={`rounded-3xl p-5 border space-y-2 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider mb-2">
            {language === "ar" ? "دليل الشاشات والأنظمة" : "Ecosystem Directory"}
          </h3>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => navigateTo("graduation_project")}
              className={`p-3 rounded-2xl border text-left flex items-center gap-2 group transition-all ${
                isDark
                  ? "bg-white/[0.02] hover:bg-white/[0.06] border-white/5"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-100"
              }`}
            >
              <GraduationCap className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="truncate group-hover:text-orange-500 font-medium">
                {t.capstoneTitle}
              </span>
            </button>
            <button
              onClick={() => navigateTo("attendance_tracker")}
              className={`p-3 rounded-2xl border text-left flex items-center gap-2 group transition-all ${
                isDark
                  ? "bg-white/[0.02] hover:bg-white/[0.06] border-white/5"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-100"
              }`}
            >
              <ClipboardList className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="truncate group-hover:text-orange-500 font-medium">
                {t.attendanceTracker}
              </span>
            </button>
            <button
              onClick={() => navigateTo("conflict_settings")}
              className={`p-3 rounded-2xl border text-left flex items-center gap-2 group transition-all ${
                isDark
                  ? "bg-white/[0.02] hover:bg-white/[0.06] border-white/5"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-100"
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="truncate group-hover:text-orange-500 font-medium">
                {t.conflictShieldActive}
              </span>
            </button>
            <button
              onClick={() => navigateTo("smart_summary")}
              className={`p-3 rounded-2xl border text-left flex items-center gap-2 group transition-all ${
                isDark
                  ? "bg-white/[0.02] hover:bg-white/[0.06] border-white/5"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-100"
              }`}
            >
              <BrainCircuit className="w-4 h-4 text-orange-500 shrink-0" />
              <span className="truncate group-hover:text-orange-500 font-medium">
                {t.smartSummaryTitle}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
