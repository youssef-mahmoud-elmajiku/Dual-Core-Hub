import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  AlertTriangle,
  Sparkles,
  Clock,
  MapPin,
  Video,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

export const SchedulerScreen: React.FC = () => {
  const { goBack, scheduleEvents, resolveConflict, showToast, theme, language, t } = useApp();
  const [selectedDay, setSelectedDay] = useState<number>(3); // Wednesday 25
  const [showConflictModal, setShowConflictModal] = useState<boolean>(false);
  const [isResolving, setIsResolving] = useState<boolean>(false);

  const isDark = theme === "dark" || theme === "code";

  const daysOfWeek = language === "ar" ? [
    { day: "أحد", date: 22 },
    { day: "إثنين", date: 23 },
    { day: "ثلاثاء", date: 24 },
    { day: "أربعاء", date: 25 },
    { day: "خميس", date: 26 },
    { day: "جمعة", date: 27 },
    { day: "سبت", date: 28 },
  ] : [
    { day: "Sun", date: 22 },
    { day: "Mon", date: 23 },
    { day: "Tue", date: 24 },
    { day: "Wed", date: 25 },
    { day: "Thu", date: 26 },
    { day: "Fri", date: 27 },
    { day: "Sat", date: 28 },
  ];

  const hasConflict = scheduleEvents.some((e) => e.hasConflict);

  const handleAiResolution = async (strategy: "reschedule_agency" | "async_lecture" | "split") => {
    setIsResolving(true);
    try {
      await fetch("/api/gemini/resolve-conflict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventA: { title: "Advanced AI Lecture", time: "10:00 AM - 11:30 AM", type: "Academic" },
          eventB: { title: "Client Pitch: InnovateCorp", time: "11:00 AM - 12:00 PM", type: "Agency" },
          strategy,
        }),
      });

      resolveConflict("ev-1", strategy);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      setShowConflictModal(false);
    } catch {
      resolveConflict("ev-1", strategy);
      setShowConflictModal(false);
    } finally {
      setIsResolving(false);
    }
  };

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

        <h1 className="text-sm font-semibold">
          {t.schedulerTitle}
        </h1>

        <button
          onClick={() => showToast("Add Event", language === "ar" ? "إضافة موعد أو محاضرة للجدول" : "Custom calendar event creator", "info")}
          className="p-1 text-orange-500 hover:text-orange-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Week Selector Bar */}
      <div
        className={`px-4 py-2.5 border-b ${
          isDark ? "bg-[#0a0a0a] border-white/10" : "bg-white border-slate-200"
        }`}
      >
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-bold uppercase tracking-wider font-mono">
            {language === "ar" ? "أكتوبر ٢٠٢٤" : "October 2024"}
          </span>
          <span className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
            {language === "ar" ? "الأسبوع ٤٣" : "Week 43"}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {daysOfWeek.map((item, idx) => {
            const isSelected = selectedDay === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedDay(idx)}
                className={`py-2 rounded-xl flex flex-col items-center justify-center transition-all ${
                  isSelected
                    ? "bg-orange-600 text-white font-bold shadow-md"
                    : isDark
                    ? "hover:bg-white/[0.04] text-white/60"
                    : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                <span className="text-[9px] uppercase font-mono">{item.day}</span>
                <span className="text-xs font-semibold mt-0.5">{item.date}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-24">
        {/* Conflict Alert Banner if detected */}
        {hasConflict && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`border rounded-3xl p-4 shadow-lg space-y-3 ${
              isDark
                ? "bg-amber-950/20 border-amber-500/50"
                : "bg-amber-50 border-amber-300"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-500/20 text-amber-500 rounded-xl border border-amber-500/30 shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`text-xs font-bold uppercase font-mono ${isDark ? "text-amber-300" : "text-amber-900"}`}>
                  {language === "ar" ? "تم اكتشاف تعارض في الجدول!" : "Schedule Conflict Detected!"}
                </h3>
                <p className={`text-xs mt-0.5 ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>
                  <strong className={isDark ? "text-white" : "text-slate-900"}>
                    {language === "ar" ? "محاضرة الذكاء الاصطناعي" : "Advanced AI Lecture"}
                  </strong>{" "}
                  {language === "ar" ? "تتعارض مع" : "overlaps with"}{" "}
                  <strong className={isDark ? "text-white" : "text-slate-900"}>
                    {language === "ar" ? "عرض مشروع العميل: InnovateCorp" : "Client Pitch: InnovateCorp"}
                  </strong>{" "}
                  {language === "ar" ? "في تمام ١١:٠٠ صباحاً." : "at 11:00 AM."}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowConflictModal(true)}
              className="w-full py-2.5 px-4 bg-orange-600 hover:bg-orange-500 text-white font-bold uppercase tracking-wider text-[10px] rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.resolveWithAI}</span>
            </button>
          </motion.div>
        )}

        {/* Legend */}
        <div className={`flex items-center justify-between text-[10px] font-mono uppercase px-1 ${isDark ? "text-white/50" : "text-slate-500"}`}>
          <span>{language === "ar" ? "جدول يوم الأربعاء" : "Wednesday Schedule"}</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span>{t.academicCore}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isDark ? "bg-white" : "bg-slate-700"}`} />
              <span>{t.agency}</span>
            </div>
          </div>
        </div>

        {/* Timeline Events List */}
        <div className="space-y-3">
          {scheduleEvents.map((ev) => (
            <div
              key={ev.id}
              className={`p-4 rounded-3xl border transition-all ${
                ev.hasConflict
                  ? isDark
                    ? "bg-amber-950/10 border-amber-500/40"
                    : "bg-amber-50/70 border-amber-300"
                  : isDark
                  ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                  : "bg-white border-slate-200 shadow-xs"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${
                        ev.category === "academic"
                          ? "bg-orange-500/10 border border-orange-500/30 text-orange-500"
                          : isDark
                          ? "bg-white/[0.04] border border-white/10 text-white/80"
                          : "bg-slate-100 border border-slate-200 text-slate-700"
                      }`}
                    >
                      {ev.category === "academic" ? (language === "ar" ? "أكاديمي" : "Academic") : (language === "ar" ? "الوكالة" : "Agency")}
                    </span>
                    {ev.hasConflict && (
                      <span className="text-[9px] font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-md">
                        {language === "ar" ? "تعارض توقيت" : "Overlap Conflict"}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xs font-semibold mt-2">
                    {ev.title}
                  </h3>

                  <div className={`flex items-center gap-3 text-[10px] font-mono mt-1 ${isDark ? "text-white/50" : "text-slate-500"}`}>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-500" />
                      <span>
                        {ev.startTime} - {ev.endTime}
                      </span>
                    </div>
                    {ev.location && (
                      <div className="flex items-center gap-1">
                        {ev.location.includes("Zoom") ? (
                          <Video className="w-3 h-3 text-blue-500" />
                        ) : (
                          <MapPin className="w-3 h-3 text-orange-500" />
                        )}
                        <span>{ev.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Conflict Resolution Modal */}
      {showConflictModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`rounded-3xl p-5 border max-w-sm w-full space-y-4 shadow-2xl ${
              isDark ? "bg-[#0f0f0f] border-white/10 text-[#f5f2ed]" : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                {t.resolveWithAI}
              </h2>
            </div>

            <p className={`text-xs font-light leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>
              {language === "ar"
                ? "قام درع الذكاء الاصطناعي بتحليل الأهمية الأكاديمية والتزامات العميل. اختر استراتيجية الحل المناسبة:"
                : "Gemini analyzed university syllabus and client SLAs. Select optimal mitigation:"}
            </p>

            <div className="space-y-2">
              {/* Option 1 */}
              <button
                onClick={() => handleAiResolution("reschedule_agency")}
                disabled={isResolving}
                className={`w-full p-3 rounded-2xl border text-left transition-all group ${
                  isDark
                    ? "border-white/10 bg-white/[0.02] hover:bg-white/[0.06]"
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                <p className="text-xs font-semibold group-hover:text-orange-500">
                  {language === "ar" ? "١. إعادة جدولة مكالمة العميل إلى ١:٠٠ م" : "1. Reschedule Agency Pitch to 1:00 PM"}
                </p>
                <p className={`text-[10px] mt-0.5 ${isDark ? "text-white/50" : "text-slate-500"}`}>
                  {language === "ar"
                    ? "يتوفر موعد فارغ لتقويم العميل الساعة ١:٠٠ ظهراً لحضور المحاضرة كاملة."
                    : "Client calendar slot open at 1 PM. Attends complete AI lecture live."}
                </p>
              </button>

              {/* Option 2 */}
              <button
                onClick={() => handleAiResolution("async_lecture")}
                disabled={isResolving}
                className={`w-full p-3 rounded-2xl border text-left transition-all group ${
                  isDark
                    ? "border-white/10 bg-white/[0.02] hover:bg-white/[0.06]"
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                <p className="text-xs font-semibold group-hover:text-orange-500">
                  {language === "ar" ? "٢. الحفاظ على الموعد وتوليد تلخيص المحاضرة آلياً" : "2. Keep Pitch & Trigger AI Lecture Synthesis"}
                </p>
                <p className={`text-[10px] mt-0.5 ${isDark ? "text-white/50" : "text-slate-500"}`}>
                  {language === "ar"
                    ? "تسجيل صوت المحاضرة وتوليد ملخص وبطاقات تعليمية فورية."
                    : "Records lecture audio & auto-generates Smart Summary + Flashcards."}
                </p>
              </button>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowConflictModal(false)}
                className={`py-2 px-4 text-xs font-mono uppercase ${isDark ? "text-white/40 hover:text-white" : "text-slate-400 hover:text-slate-700"}`}
              >
                {t.cancel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
