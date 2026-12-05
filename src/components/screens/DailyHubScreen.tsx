import React from "react";
import { useApp } from "../../context/AppContext";
import {
  BookOpen,
  Code2,
  CheckCircle2,
  AlertCircle,
  Brain,
  Sparkles,
  ArrowRight,
  Clock,
  Layers,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";

export const DailyHubScreen: React.FC = () => {
  const { courses, tasks, toggleTask, navigateTo, scheduleEvents, theme, language, t } = useApp();

  const hasConflict = scheduleEvents.some((e) => e.hasConflict);
  const isDark = theme === "dark" || theme === "code";

  return (
    <div
      className={`flex-1 flex flex-col justify-between min-h-full p-4 overflow-y-auto select-none transition-colors ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-2 pb-3"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-orange-500 font-mono">
              {t.appName}
            </span>
            <h1 className="text-2xl font-light serif italic mt-0.5">
              {language === "ar" ? "صباح الخير، سارة" : "Good Morning, Sarah"}
            </h1>
          </div>
          <div
            className={`w-9 h-9 rounded-2xl border flex items-center justify-center text-xs font-bold text-orange-500 shadow-sm ${
              isDark ? "bg-white/[0.04] border-white/10" : "bg-white border-slate-200"
            }`}
          >
            SC
          </div>
        </div>

        <div
          className={`flex items-center gap-2 text-[11px] mt-1.5 font-medium ${
            isDark ? "text-white/50" : "text-slate-500"
          }`}
        >
          <span className="text-orange-500 font-semibold bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20">
            {language === "ar" ? "⛅ ٢٤° م، طقس صافٍ" : "⛅ 72°F, Clear Sky"}
          </span>
          <span>•</span>
          <span className="font-mono text-[10px]">
            {t.todayDate}
          </span>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="flex flex-col gap-3.5 my-auto">
        {/* Card 1: Academic Pulse */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          onClick={() => navigateTo("academic_hub")}
          className={`rounded-3xl p-4 border cursor-pointer transition-all active:scale-[0.99] group ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 hover:border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 hover:border-slate-300 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500">
                <BookOpen className="w-3.5 h-3.5" />
              </div>
              <h2 className="text-sm font-semibold tracking-wide">
                {t.academicCore}
              </h2>
            </div>
            <span className="text-[10px] font-mono text-orange-500 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full">
              {language === "ar" ? "محاضرتان اليوم" : "2 Lectures"}
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            <p className={`font-medium ${isDark ? "text-white/90" : "text-slate-700"}`}>
              {language === "ar" ? "مقررات اليوم الدراسية:" : "Today's Schedule:"}
            </p>
            <div className={`flex items-center justify-between text-[11px] ${isDark ? "text-white/60" : "text-slate-500"}`}>
              <span>{language === "ar" ? "CS101 مقدمة الخوارزميات" : "CS101 Intro to Alg."}</span>
              <span className="font-mono text-orange-500">{language === "ar" ? "٩:٠٠ ص" : "9:00 AM"}</span>
            </div>
            <div className={`flex items-center justify-between text-[11px] ${isDark ? "text-white/60" : "text-slate-500"}`}>
              <span>{language === "ar" ? "HIST202 تاريخ حديث" : "HIST202 World History"}</span>
              <span className="font-mono text-orange-500">{language === "ar" ? "١:٠٠ م" : "1:00 PM"}</span>
            </div>
          </div>

          <div className={`mt-3 pt-2.5 border-t flex items-start gap-2 ${isDark ? "border-white/5" : "border-slate-100"}`}>
            <span className="text-sm">🧠</span>
            <div className="text-[11px]">
              <span className={`font-semibold ${isDark ? "text-white/90" : "text-slate-800"}`}>
                {language === "ar" ? "مراجعة ذكية سريعة: " : "Quick Review: "}
              </span>
              <span className={isDark ? "text-white/50" : "text-slate-500"}>
                {language === "ar" ? "مفهوم Big O الأساسي في CS101." : "CS101 key concept: Big O notation fundamentals."}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Card 2 & 3: Split Grid for Agency Focus and Conflict Watch */}
        <div className="grid grid-cols-5 gap-3">
          {/* Agency Focus (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`col-span-3 rounded-3xl p-3.5 border flex flex-col justify-between ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-[10px] font-bold text-orange-500 font-mono">
                    {t.agency}
                  </h3>
                  <h4 className="text-sm font-light serif italic">
                    {language === "ar" ? "استوديو الماجيكو" : "Elmajiku Code"}
                  </h4>
                </div>
                <div
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center ${
                    isDark ? "bg-white/5 border-white/10" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5 text-orange-500" />
                </div>
              </div>

              <div className="mb-2">
                <p className={`text-[10px] font-bold uppercase mb-1 ${isDark ? "text-white/60" : "text-slate-500"}`}>
                  {t.actionItems}:
                </p>
                <div className="space-y-1 text-xs">
                  {tasks.slice(0, 2).map((task, idx) => (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className="flex items-center gap-1.5 cursor-pointer select-none group"
                    >
                      <span className="opacity-40 font-mono text-[10px]">
                        0{idx + 1}.
                      </span>
                      <span
                        className={`truncate text-[11px] ${
                          task.completed
                            ? "line-through opacity-40"
                            : isDark
                            ? "text-white/80 group-hover:text-orange-400"
                            : "text-slate-700 group-hover:text-orange-600"
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`pt-2 border-t ${isDark ? "border-white/5" : "border-slate-100"}`}>
              <p className={`text-[9px] font-bold uppercase ${isDark ? "text-white/40" : "text-slate-400"}`}>
                {language === "ar" ? "مكالمات اليوم:" : "Today's Calls:"}
              </p>
              <p className={`text-[11px] truncate mt-0.5 ${isDark ? "text-white/60" : "text-slate-600"}`}>
                {language === "ar" ? "١١:٣٠ ص - زووم مع العميل" : "11:30 AM Zoom with Client A"}
              </p>
            </div>
          </motion.div>

          {/* Conflict Watch (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            onClick={() => navigateTo(hasConflict ? "scheduler" : "conflict_settings")}
            className={`col-span-2 rounded-3xl p-3 border flex flex-col items-center justify-center text-center cursor-pointer transition-all active:scale-[0.98] ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 hover:border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                : "bg-white border-slate-200 hover:border-slate-300 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
            }`}
          >
            {hasConflict ? (
              <div className="w-9 h-9 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-500 mb-2 shadow-lg shadow-orange-500/20 animate-pulse">
                <AlertCircle className="w-5 h-5" />
              </div>
            ) : (
              <div className="w-9 h-9 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mb-2">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}

            <h4 className="text-xs font-semibold tracking-wide">
              {hasConflict ? (language === "ar" ? "تعارض مواعيد!" : "Conflict Alert") : t.noConflicts}
            </h4>
            <p className={`text-[10px] mt-1 leading-tight ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {hasConflict
                ? (language === "ar" ? "اضغط هنا لحل التعارض" : "Tap to resolve overlap")
                : (language === "ar" ? "الجدول منظم ومحمي" : "Synced & Protected")}
            </p>
          </motion.div>
        </div>

        {/* Quick Launch Cards */}
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => navigateTo("scanner")}
            className={`p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all group ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 hover:border-orange-500/30 hover:bg-white/[0.03]"
                : "bg-white border-slate-200 hover:border-orange-500/40 hover:bg-orange-50/30 shadow-xs"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${
                isDark ? "bg-white/5 text-orange-400" : "bg-orange-50 text-orange-600"
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
            </div>
            <span className={`text-[10px] font-medium ${isDark ? "text-white/70" : "text-slate-700"}`}>
              {t.lectureScanner}
            </span>
          </button>

          <button
            onClick={() => navigateTo("analytics")}
            className={`p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all group ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 hover:border-orange-500/30 hover:bg-white/[0.03]"
                : "bg-white border-slate-200 hover:border-orange-500/40 hover:bg-orange-50/30 shadow-xs"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${
                isDark ? "bg-white/5 text-orange-400" : "bg-orange-50 text-orange-600"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className={`text-[10px] font-medium ${isDark ? "text-white/70" : "text-slate-700"}`}>
              {t.analytics}
            </span>
          </button>

          <button
            onClick={() => navigateTo("deep_work_timer")}
            className={`p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all group ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 hover:border-orange-500/30 hover:bg-white/[0.03]"
                : "bg-white border-slate-200 hover:border-orange-500/40 hover:bg-orange-50/30 shadow-xs"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${
                isDark ? "bg-white/5 text-orange-400" : "bg-orange-50 text-orange-600"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
            </div>
            <span className={`text-[10px] font-medium ${isDark ? "text-white/70" : "text-slate-700"}`}>
              {t.deepWorkHub}
            </span>
          </button>
        </div>
      </div>

      {/* Big Action CTA: Start Day */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="pt-3 pb-1"
      >
        <button
          onClick={() => navigateTo("scheduler")}
          className="w-full py-3.5 px-6 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
        >
          <span>{language === "ar" ? "بدء يومي المتزامن" : "Start My Synchronized Day"}</span>
          <ArrowRight className={`w-4 h-4 ${language === "ar" ? "rotate-180" : ""}`} />
        </button>
      </motion.div>
    </div>
  );
};
