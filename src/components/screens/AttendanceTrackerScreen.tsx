import React from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  CalendarCheck,
  AlertTriangle,
  Plus,
  Award,
} from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

export const AttendanceTrackerScreen: React.FC = () => {
  const { goBack, courses, markAttendance, theme, language, t } = useApp();

  const isDark = theme === "dark" || theme === "code";
  const totalAttended = courses.reduce((sum, c) => sum + c.attendanceAttended, 0);
  const totalClasses = courses.reduce((sum, c) => sum + c.attendanceTotal, 0);
  const overallRate = Math.round((totalAttended / totalClasses) * 100);

  const handleMark = (courseId: string) => {
    markAttendance(courseId);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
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

        <h1 className="text-sm font-semibold">
          {t.attendanceTitle}
        </h1>

        <div className="w-5" />
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-24">
        {/* Card 1: Overall Rate Gauge */}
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
            <span className="text-[10px] font-mono font-bold text-orange-500 uppercase">
              {language === "ar" ? "المعدل العام للحضور" : "Overall Metric"}
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold font-mono">
                {overallRate}%
              </span>
              <span className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                ({totalAttended}/{totalClasses} {language === "ar" ? "محاضرة" : "Sessions"})
              </span>
            </div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-medium mt-1">
              <Award className="w-3.5 h-3.5" />
              <span>{language === "ar" ? "الحالة: وضع أكاديمي ممتاز" : "Status: Optimal Standing"}</span>
            </div>
          </div>

          {/* Circular Progress Gauge */}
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
                strokeDashoffset={2 * Math.PI * 40 * (1 - overallRate / 100)}
                strokeLinecap="round"
              />
            </svg>
            <CalendarCheck className="w-6 h-6 text-orange-500 absolute" />
          </div>
        </motion.div>

        {/* Warning Banner */}
        <div
          className={`border rounded-2xl p-3.5 flex items-start gap-2.5 ${
            isDark ? "bg-amber-950/20 border-amber-500/40" : "bg-amber-50 border-amber-300"
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className={`text-xs leading-relaxed ${isDark ? "text-amber-200/90" : "text-amber-900"}`}>
            <strong className={isDark ? "text-amber-300 font-semibold" : "text-amber-950 font-bold"}>
              {language === "ar" ? "تنبيه اللائحة الجامعية: " : "Policy Alert: "}
            </strong>
            {language === "ar"
              ? "يجب الحفاظ على نسبة حضور لا تقل عن ٨٠٪ لدخول الاختبارات النهائية."
              : "Maintain minimum 80% attendance in all courses to retain examination eligibility."}
          </p>
        </div>

        {/* Course Cards List */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider">
            {language === "ar" ? "المقررات المسجلة" : "Enrolled Courses"}
          </h2>

          {courses.map((c) => {
            const courseRate = Math.round((c.attendanceAttended / c.attendanceTotal) * 100);
            const isWarning = courseRate < 85;

            return (
              <div
                key={c.id}
                className={`rounded-3xl p-4 border space-y-3 ${
                  isDark
                    ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-white border-slate-200 shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span
                      className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${
                        isDark ? "bg-white/[0.04] border border-white/10 text-orange-400" : "bg-orange-50 border border-orange-200 text-orange-600"
                      }`}
                    >
                      {c.code}
                    </span>
                    <h3 className="text-xs font-semibold mt-1.5">
                      {c.name}
                    </h3>
                    <p className={`text-[10px] ${isDark ? "text-white/50" : "text-slate-500"}`}>{c.instructor}</p>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-base font-mono font-bold ${
                        isWarning ? "text-amber-500" : "text-orange-500"
                      }`}
                    >
                      {courseRate}%
                    </span>
                    <p className={`text-[9px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                      {c.attendanceAttended}/{c.attendanceTotal}
                    </p>
                  </div>
                </div>

                <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? "bg-white/5" : "bg-slate-200"}`}>
                  <div
                    className={`h-full rounded-full transition-all ${
                      isWarning ? "bg-amber-500" : "bg-orange-600"
                    }`}
                    style={{ width: `${courseRate}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                    {c.currentGradeStatus}
                  </span>

                  <button
                    onClick={() => handleMark(c.id)}
                    className={`py-1.5 px-3 font-mono text-[10px] uppercase font-bold rounded-xl border transition-colors flex items-center gap-1 ${
                      isDark
                        ? "bg-white/[0.05] hover:bg-white/[0.1] text-orange-400 border-white/10"
                        : "bg-slate-100 hover:bg-slate-200 text-orange-600 border-slate-200"
                    }`}
                  >
                    <Plus className="w-3 h-3" />
                    <span>{language === "ar" ? "تسجيل حضور" : "Check In"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
