import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  Search,
  Camera,
  Layers,
  Cloud,
  ArrowRight,
  Link2,
  Brain,
  Calendar,
  Check,
} from "lucide-react";
import { motion } from "motion/react";

export const AcademicHubScreen: React.FC = () => {
  const { goBack, navigateTo, courses, showToast, theme, language, t } = useApp();
  const course = courses[0]; // CS101 / Data Structures
  const isDark = theme === "dark" || theme === "code";

  const [checklist, setChecklist] = useState([
    { id: 1, textEn: "Master BFS/DFS implementation", textAr: "إتقان تطبيق خوارزميات BFS و DFS", done: true },
    { id: 2, textEn: "Understand Dijkstra's logic", textAr: "فهم منطق خوارزمية ديكسترا لأقصر مسار", done: true },
    { id: 3, textEn: "Review Prim's vs Kruskal's", textAr: "مراجعة الفرق بين خوارزميتي Prim و Kruskal", done: false },
  ]);

  const toggleCheck = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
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
        <div className="flex items-center gap-1.5">
          <button
            onClick={goBack}
            className="p-1 -ml-1 text-orange-500 hover:text-orange-600 rounded-full transition-colors flex items-center gap-0.5 text-xs font-semibold uppercase tracking-wider"
          >
            <ChevronLeft className={`w-4 h-4 ${language === "ar" ? "rotate-180" : ""}`} />
            <span>{t.academicCore}</span>
          </button>
          <span className="opacity-30">/</span>
          <h1 className="text-xs font-semibold truncate serif italic">
            {language === "ar" ? "هياكل البيانات والخوارزميات" : "Data Structures & AI"}
          </h1>
        </div>

        <button
          onClick={() => showToast("Search", language === "ar" ? "جارٍ البحث في الملاحظات والمحاضرات..." : "Searching syllabus, notes, and transcripts...", "info")}
          className={`p-1.5 rounded-xl transition-colors ${
            isDark ? "text-white/50 hover:text-orange-400 hover:bg-white/5" : "text-slate-500 hover:text-orange-600 hover:bg-slate-100"
          }`}
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-20">
        {/* Card 1: Syllabus Completion */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-4 border space-y-2.5 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-orange-500 font-mono">
                {language === "ar" ? "نسبة الإنجاز" : "Progress"}
              </span>
              <h2 className="text-sm font-semibold">
                {language === "ar" ? "إتمام الخطة الدراسية (Syllabus)" : "Syllabus Completion"}
              </h2>
            </div>
            <button
              onClick={() => showToast("Syllabus", language === "ar" ? "١٢ محاضرة مقررة للفصل الدراسي الأول" : "12 Lectures planned for Semester 1", "info")}
              className="text-[10px] uppercase font-semibold text-orange-500 hover:underline"
            >
              {language === "ar" ? "عرض الكل (١٢)" : "View All (12)"}
            </button>
          </div>

          {/* Progress Bar */}
          <div
            className={`w-full h-5 rounded-full overflow-hidden p-0.5 relative flex items-center border ${
              isDark ? "bg-white/5 border-white/5" : "bg-slate-100 border-slate-200"
            }`}
          >
            <div
              className="bg-orange-600 h-full rounded-full transition-all flex items-center justify-start px-3 text-white text-[10px] font-bold shadow-md"
              style={{ width: "65%" }}
            >
              {language === "ar" ? "٦٥٪ مكتمل" : "65% Done"}
            </div>
          </div>

          <p className={`text-[11px] font-mono ${isDark ? "text-white/50" : "text-slate-500"}`}>
            {language === "ar" ? "المحاضرة ٠٨ من ١٢ مكتملة" : "Lecture 08 of 12 Completed"}
          </p>
        </motion.div>

        {/* Card 2: Lecture 8 Main Container */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`rounded-3xl p-4 border space-y-3 ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div>
            <span className="text-[10px] uppercase font-bold text-orange-500 font-mono">
              {language === "ar" ? "المحاضرة الحالية" : "Current Module"}
            </span>
            <h2 className="text-base font-semibold serif italic mt-0.5">
              {language === "ar" ? "المحاضرة ٨: خوارزميات الرسوم البيانية المتقدمة" : "Lecture 8: Advanced Graph Algorithms"}
            </h2>
            <div className={`flex items-center gap-1.5 text-[11px] font-mono mt-1 ${isDark ? "text-white/40" : "text-slate-500"}`}>
              <Calendar className="w-3 h-3 text-orange-500" />
              <span>{language === "ar" ? "٢٥ أكتوبر ٢٠٢٤" : "Oct 25, 2024"}</span>
            </div>
          </div>

          {/* Smart Summary Box (AI Generated) */}
          <div
            className={`rounded-2xl p-3.5 border space-y-2.5 ${
              isDark ? "bg-white/[0.02] border-white/10" : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-orange-500 font-bold text-xs uppercase tracking-wider">
                <Brain className="w-3.5 h-3.5" />
                <span>{t.smartSummaryTitle}</span>
              </div>
              <span className="text-[9px] uppercase font-semibold text-orange-500 bg-orange-500/10 border border-orange-500/30 px-2 py-0.5 rounded-md font-mono">
                Gemini AI
              </span>
            </div>

            <p className={`text-[11px] leading-relaxed ${isDark ? "text-white/70" : "text-slate-600"}`}>
              {language === "ar"
                ? "أهم المفاهيم: التنقل في الرسوم البيانية (BFS, DFS)، خوارزميات المسار الأقصر (Dijkstra، Bellman-Ford)، وشجرة التفرع الأدنى. التركيز على التعقيد الزمني وتحليل التطبيقات العملية."
                : "Key concepts: Graph traversal (BFS, DFS), shortest path algorithms (Dijkstra's, Bellman-Ford), and minimum spanning trees. Focus on time complexity analysis and practical network routing applications."}
            </p>

            {/* Interactive Action Checklist */}
            <div className="space-y-1.5 pt-1">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className="flex items-center gap-2 cursor-pointer text-xs select-none group"
                >
                  <div
                    className={`w-4 h-4 rounded-md flex items-center justify-center transition-all ${
                      item.done
                        ? "bg-orange-600 text-white font-bold"
                        : isDark
                        ? "border border-white/20 group-hover:border-orange-500"
                        : "border border-slate-300 group-hover:border-orange-500"
                    }`}
                  >
                    {item.done && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span
                    className={
                      item.done
                        ? "line-through opacity-40"
                        : isDark
                        ? "text-white/80 group-hover:text-white"
                        : "text-slate-700 group-hover:text-slate-900 font-medium"
                    }
                  >
                    {language === "ar" ? item.textAr : item.textEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick 3 Actions Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              onClick={() => navigateTo("scanner")}
              className="py-3 px-2 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-bold flex flex-col items-center justify-center gap-1.5 shadow-md shadow-orange-600/30 transition-all active:scale-[0.98]"
            >
              <Camera className="w-4 h-4" />
              <span>{t.lectureScanner}</span>
            </button>

            <button
              onClick={() => navigateTo("flashcard_session")}
              className={`py-3 px-2 rounded-2xl border text-[10px] font-semibold flex flex-col items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${
                isDark
                  ? "bg-white/[0.05] hover:bg-white/[0.09] text-white border-white/10"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200"
              }`}
            >
              <Layers className="w-4 h-4 text-orange-500" />
              <span>{t.spacedFlashcards}</span>
            </button>

            <button
              onClick={() => showToast("Google Drive", language === "ar" ? "جارٍ فتح مجلد درايف للمقرر..." : "Accessing CS101 cloud directory...", "info")}
              className={`py-3 px-2 rounded-2xl border text-[10px] font-medium flex flex-col items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${
                isDark
                  ? "bg-white/[0.03] hover:bg-white/[0.07] text-white/70 border-white/5"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              <Cloud className="w-4 h-4 text-orange-500" />
              <span>{language === "ar" ? "ملفات درايف" : "Drive Files"}</span>
            </button>
          </div>

          {/* Cumulative Notes Connection Flow */}
          <div className={`pt-2 border-t space-y-2 ${isDark ? "border-white/10" : "border-slate-100"}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className={`text-[10px] uppercase font-mono font-bold ${isDark ? "text-white/40" : "text-slate-400"}`}>
                  {language === "ar" ? "الرابط المعرفي التراكمي" : "Knowledge Graph Connection"}
                </span>
              </div>
              <Link2 className="w-3.5 h-3.5 text-orange-500" />
            </div>

            <p className={`text-[10px] ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {language === "ar" ? "ربط محتوى اليوم بأساسيات المحاضرة الأولى" : "Connecting today's content to Lecture 1 fundamentals"}
            </p>

            {/* 2 Linked Node Cards */}
            <div className="flex items-center gap-2 pt-1">
              <div className={`flex-1 border p-2.5 rounded-2xl ${isDark ? "bg-white/[0.03] border-white/10" : "bg-slate-50 border-slate-200"}`}>
                <p className="text-[10px] font-bold text-orange-500">
                  {language === "ar" ? "خوارزمية ديكسترا" : "Dijkstra's Algorithm"}
                </p>
                <p className={`text-[10px] mt-0.5 leading-snug ${isDark ? "text-white/50" : "text-slate-500"}`}>
                  {language === "ar" ? "إيجاد أقصر مسار برؤوس موجبة." : "Single-source greedy shortest path."}
                </p>
              </div>

              <ArrowRight className={`w-3.5 h-3.5 opacity-40 shrink-0 ${language === "ar" ? "rotate-180" : ""}`} />

              <div className={`flex-1 border p-2.5 rounded-2xl ${isDark ? "bg-white/[0.03] border-white/10" : "bg-slate-50 border-slate-200"}`}>
                <p className={`text-[10px] font-bold ${isDark ? "text-white/70" : "text-slate-700"}`}>
                  {language === "ar" ? "المحاضرة ٠١: الرسوم" : "Lecture 01: Graphs"}
                </p>
                <p className={`text-[10px] mt-0.5 leading-snug ${isDark ? "text-white/50" : "text-slate-500"}`}>
                  {language === "ar" ? "العقد، الحواف، الرسوم الموزونة." : "Nodes, edges, weighted graphs."}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigateTo("smart_summary")}
              className={`w-full mt-2 py-2.5 px-4 rounded-2xl border text-[10px] font-bold uppercase tracking-wider transition-colors ${
                isDark
                  ? "border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-[#f5f2ed]"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
              }`}
            >
              {language === "ar" ? "مراجعة الروابط والملاحظات التراكمية" : "Review Connection & Notes"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
