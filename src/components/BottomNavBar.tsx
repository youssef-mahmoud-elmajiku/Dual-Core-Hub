import React from "react";
import { useApp } from "../context/AppContext";
import {
  Home,
  Calendar,
  Briefcase,
  User,
  Layers,
} from "lucide-react";

interface BottomNavBarProps {
  variant?: "academic" | "agency" | "standard" | "decks" | "analytics";
  activeTab?: string;
  onTabSelect?: (tab: string) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = () => {
  const { currentScreen, navigateTo, theme, t, language } = useApp();

  // Highlight active bottom tab depending on current screen
  const isHomeActive = currentScreen === "daily_hub" || currentScreen === "academic_hub";
  const isCalendarActive = currentScreen === "scheduler";
  const isAgencyActive =
    currentScreen === "agency_dashboard" ||
    currentScreen === "client_meetings" ||
    currentScreen === "deep_work_timer";
  const isDecksActive =
    currentScreen === "flashcards_home" ||
    currentScreen === "flashcard_session" ||
    currentScreen === "smart_summary";
  const isProfileActive =
    currentScreen === "profile_settings" ||
    currentScreen === "conflict_settings" ||
    currentScreen === "analytics" ||
    currentScreen === "attendance_tracker" ||
    currentScreen === "graduation_project";

  const isDark = theme === "dark" || theme === "code";

  return (
    <div
      className={`w-full py-2.5 px-4 flex items-center justify-around border-t sticky bottom-0 z-40 select-none transition-colors ${
        isDark
          ? "border-white/10 bg-[#0a0a0a]/95 text-white/50 backdrop-blur-xl"
          : "border-slate-200 bg-white/95 text-slate-500 backdrop-blur-xl shadow-lg"
      }`}
    >
      {/* Home / Hub */}
      <button
        onClick={() => navigateTo("daily_hub")}
        className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-all ${
          isHomeActive
            ? "text-orange-500 scale-105"
            : isDark
            ? "hover:text-[#f5f2ed] text-white/40"
            : "hover:text-slate-900 text-slate-400"
        }`}
      >
        <Home className={`w-4 h-4 ${isHomeActive ? "text-orange-500" : ""}`} />
        <span>{t.daily}</span>
      </button>

      {/* Calendar / Scheduler */}
      <button
        onClick={() => navigateTo("scheduler")}
        className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-all ${
          isCalendarActive
            ? "text-orange-500 scale-105"
            : isDark
            ? "hover:text-[#f5f2ed] text-white/40"
            : "hover:text-slate-900 text-slate-400"
        }`}
      >
        <Calendar className={`w-4 h-4 ${isCalendarActive ? "text-orange-500" : ""}`} />
        <span>{t.schedule}</span>
      </button>

      {/* Agency Focus */}
      <button
        onClick={() => navigateTo("agency_dashboard")}
        className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-all ${
          isAgencyActive
            ? "text-orange-500 scale-105"
            : isDark
            ? "hover:text-[#f5f2ed] text-white/40"
            : "hover:text-slate-900 text-slate-400"
        }`}
      >
        <Briefcase className={`w-4 h-4 ${isAgencyActive ? "text-orange-500" : ""}`} />
        <span>{t.agency}</span>
      </button>

      {/* Flashcards / Study */}
      <button
        onClick={() => navigateTo("flashcards_home")}
        className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-all ${
          isDecksActive
            ? "text-orange-500 scale-105"
            : isDark
            ? "hover:text-[#f5f2ed] text-white/40"
            : "hover:text-slate-900 text-slate-400"
        }`}
      >
        <Layers className={`w-4 h-4 ${isDecksActive ? "text-orange-500" : ""}`} />
        <span>{language === "ar" ? "البطاقات" : "Decks"}</span>
      </button>

      {/* Profile */}
      <button
        onClick={() => navigateTo("profile_settings")}
        className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-all ${
          isProfileActive
            ? "text-orange-500 scale-105"
            : isDark
            ? "hover:text-[#f5f2ed] text-white/40"
            : "hover:text-slate-900 text-slate-400"
        }`}
      >
        <User className={`w-4 h-4 ${isProfileActive ? "text-orange-500" : ""}`} />
        <span>{t.profile}</span>
      </button>
    </div>
  );
};
