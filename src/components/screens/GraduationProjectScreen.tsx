import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";

export const GraduationProjectScreen: React.FC = () => {
  const {
    goBack,
    milestones,
    milestoneTasks,
    addMilestoneTask,
    toggleMilestoneTask,
    showToast,
    theme,
    language,
    t,
  } = useApp();

  const [newTaskInput, setNewTaskInput] = useState<string>("");
  const isDark = theme === "dark" || theme === "code";

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    addMilestoneTask(newTaskInput);
    setNewTaskInput("");
    showToast(
      language === "ar" ? "تمت إضافة المهمة" : "Task Added",
      language === "ar" ? "تمت إضافة متطلب جديد لقائمة مشروع التخرج." : "Milestone sub-item added to capstone checklist.",
      "success"
    );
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
          className={`flex items-center gap-1 text-xs font-mono uppercase transition-colors ${
            isDark ? "text-white/60 hover:text-orange-400" : "text-slate-500 hover:text-orange-600"
          }`}
        >
          <ChevronLeft className={`w-4 h-4 ${language === "ar" ? "rotate-180" : ""}`} />
          <span>{t.back}</span>
        </button>

        <h1 className="text-sm font-semibold truncate max-w-[200px]">
          {t.capstoneTitle}
        </h1>

        <div className="w-5" />
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-20">
        {/* Card 1: Project Overview & Progress Ring */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-5 border flex items-center justify-between ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <div className="flex items-center gap-1.5 text-orange-500">
              <GraduationCap className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase font-mono">
                {language === "ar" ? "أطروحة التخرج" : "Senior Thesis"}
              </span>
            </div>
            <h2 className="text-base font-semibold serif italic mt-1">
              {language === "ar" ? "نظام الوكلاء المستقلين الذكي" : "Autonomous AI Agent Ecosystem"}
            </h2>
            <p className={`text-[11px] mt-0.5 ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {language === "ar" ? "المشرف الأكاديمي: د. إليزابيث فانس" : "Supervisor: Prof. Dr. Elizabeth Vance"}
            </p>
          </div>

          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke={isDark ? "#1a1a1a" : "#e2e8f0"}
                strokeWidth="7"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#ea580c"
                strokeWidth="7"
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={2 * Math.PI * 40 * (1 - 0.75)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-sm font-mono font-bold">
              75%
            </span>
          </div>
        </motion.div>

        {/* Card 2: Milestones Roadmap */}
        <div
          className={`rounded-3xl p-5 border space-y-4 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "مراحل وخطة المشروع" : "Project Roadmap"}
            </h3>
            <span className="text-[10px] uppercase text-orange-500 font-mono font-bold">
              {language === "ar" ? "المرحلة ٣ من ٤" : "Stage 3 of 4"}
            </span>
          </div>

          <div className={`relative ${language === "ar" ? "pr-6 before:right-2.5" : "pl-6 before:left-2.5"} space-y-3 before:absolute before:top-2 before:bottom-2 before:w-0.5 ${isDark ? "before:bg-white/10" : "before:bg-slate-200"}`}>
            {milestones.map((m) => (
              <div key={m.id} className="relative">
                {/* Dot */}
                <div
                  className={`absolute ${language === "ar" ? "-right-6" : "-left-6"} top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    isDark ? "border-[#0f0f0f]" : "border-white"
                  } ${
                    m.status === "Completed"
                      ? "bg-emerald-500 text-white font-bold"
                      : m.status === "In Progress"
                      ? "bg-orange-600 text-white animate-pulse"
                      : "bg-slate-300 text-transparent"
                  }`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-current" />
                </div>

                <div
                  className={`border p-3 rounded-2xl flex items-center justify-between ${
                    isDark ? "bg-white/[0.02] border-white/5" : "bg-slate-50 border-slate-100"
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-semibold">
                      {m.title}
                    </h4>
                    <span className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>{m.dateStr}</span>
                  </div>

                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono ${
                      m.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                        : m.status === "In Progress"
                        ? "bg-orange-500/10 text-orange-500 border border-orange-500/20"
                        : "bg-slate-100 text-slate-500 border border-slate-200"
                    }`}
                  >
                    {m.status === "Completed"
                      ? (language === "ar" ? "مكتمل" : "Completed")
                      : m.status === "In Progress"
                      ? (language === "ar" ? "قيد التنفيذ" : "In Progress")
                      : (language === "ar" ? "قادم" : "Upcoming")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Supervisor Meetings Card */}
        <div
          className={`border rounded-3xl p-5 space-y-2 shadow-md ${
            isDark
              ? "bg-gradient-to-r from-stone-900 to-black border-white/10 text-white"
              : "bg-orange-50/50 border-orange-200 text-slate-900"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-orange-500 font-mono">
              {language === "ar" ? "جلسة مناقشة المشرف القادمة" : "Supervisor Defense Review"}
            </span>
            <Calendar className="w-4 h-4 text-orange-500" />
          </div>

          <p className="text-sm font-semibold font-mono">
            {language === "ar" ? "٥ ديسمبر، ١١:٠٠ صباحاً" : "Dec 5, 11:00 AM EST"}
          </p>
          <p className={`text-xs leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>
            {language === "ar"
              ? "الأجندة: مراجعة كود النموذج الأولي وتقييم بنية الوكلاء الذكية المتعددة."
              : "Agenda: Midterm MVP code review & multi-agent architecture evaluation."}
          </p>
        </div>

        {/* Card 4: Action Items Checklist */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "المهام والمخرجات التنفيذية" : "Action Deliverables"}
            </h3>
            <span className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
              {milestoneTasks.filter((t) => t.done).length}/{milestoneTasks.length} {language === "ar" ? "مكتمل" : "Done"}
            </span>
          </div>

          <div className="space-y-1.5">
            {milestoneTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleMilestoneTask(task.id)}
                className={`flex items-center gap-2.5 p-2 rounded-xl cursor-pointer select-none transition-colors ${
                  isDark ? "hover:bg-white/[0.04]" : "hover:bg-slate-50"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                    task.done
                      ? "bg-orange-600 border-orange-600 text-white font-bold"
                      : isDark
                      ? "border-white/20"
                      : "border-slate-300"
                  }`}
                >
                  {task.done && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <span
                  className={`text-xs ${
                    task.done
                      ? "line-through opacity-40"
                      : isDark
                      ? "text-white/80 font-normal"
                      : "text-slate-700 font-medium"
                  }`}
                >
                  {task.text}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddTask} className="flex items-center gap-2 pt-2">
            <input
              type="text"
              placeholder={language === "ar" ? "إضافة متطلب جديد للمشروع..." : "Add capstone task..."}
              value={newTaskInput}
              onChange={(e) => setNewTaskInput(e.target.value)}
              className={`flex-1 p-2.5 border rounded-xl text-xs focus:outline-none focus:border-orange-500 ${
                isDark
                  ? "bg-white/[0.03] border-white/10 text-white placeholder-white/20"
                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
              }`}
            />
            <button
              type="submit"
              className="p-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
