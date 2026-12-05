import React from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  ShieldAlert,
  Bell,
} from "lucide-react";
import { motion } from "motion/react";

export const ConflictSettingsScreen: React.FC = () => {
  const { goBack, settings, updateSettings, showToast, theme, language, t } = useApp();
  const isDark = theme === "dark" || theme === "code";

  const handleTestAlert = () => {
    showToast(
      language === "ar" ? "⚠️ درع حماية التعارض الذكي" : "⚠️ Conflict Alert Shield",
      language === "ar"
        ? "مكالمة استكشاف العميل تتعارض مع محاضرة الخوارزميات الساعة ١٠:٠٠ ص."
        : "Client Discovery Call overlaps with Graph Algorithms lecture at 10:00 AM.",
      "conflict"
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

        <h1 className="text-sm font-semibold">
          {language === "ar" ? "إعدادات درع التعارض الذكي" : "Conflict Shield Config"}
        </h1>

        <div className="w-5" />
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-24">
        {/* Toggle 1: Smart Conflict Shield */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-2xl border ${
                  isDark ? "bg-white/[0.04] border-white/10 text-orange-400" : "bg-orange-50 border-orange-200 text-orange-600"
                }`}
              >
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider">
                  {language === "ar" ? "درع التعارض المستقل (Shield)" : "Autonomous Conflict Shield"}
                </h2>
                <p className={`text-[10px] ${isDark ? "text-white/50" : "text-slate-500"}`}>
                  {language === "ar"
                    ? "توفيق تلقائي ومستمر بين مواعيد المحاضرات ومكالمات العملاء"
                    : "Continuous multi-stream syllabus vs client calendar reconciliation"}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                updateSettings({ smartConflictShield: !settings.smartConflictShield })
              }
              className={`w-12 h-7 rounded-full transition-colors relative p-0.5 ${
                settings.smartConflictShield ? "bg-orange-600" : isDark ? "bg-white/10" : "bg-slate-300"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                  settings.smartConflictShield ? (language === "ar" ? "-translate-x-5" : "translate-x-5") : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </motion.div>

        {/* Priority Context Selector */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider">
            {language === "ar" ? "أولوية حل التعارضات" : "Resolution Priority Hierarchy"}
          </h3>
          <div className={`grid grid-cols-2 gap-2 p-1.5 rounded-2xl border ${isDark ? "bg-[#050505] border-white/5" : "bg-slate-100 border-slate-200"}`}>
            <button
              onClick={() => updateSettings({ priorityContext: "Academic" })}
              className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                settings.priorityContext === "Academic"
                  ? "bg-orange-600 text-white shadow-xs"
                  : isDark ? "text-white/50 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {language === "ar" ? "الأولوية للأكاديمي" : "Academic Anchor"}
            </button>
            <button
              onClick={() => updateSettings({ priorityContext: "Agency" })}
              className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                settings.priorityContext === "Agency"
                  ? "bg-orange-600 text-white shadow-xs"
                  : isDark ? "text-white/50 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {language === "ar" ? "الأولوية للوكالة" : "Agency Anchor"}
            </button>
          </div>
        </div>

        {/* Academic Alerts Checklist */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <h3 className="text-[10px] font-mono font-bold text-orange-500 uppercase tracking-wider">
            {language === "ar" ? "إشارات وتنبيهات الدراسة" : "Academic Signals"}
          </h3>

          <div className="space-y-2 text-xs">
            <label className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"}`}>
              <span>{language === "ar" ? "تعديلات مواعيد المحاضرات" : "Lecture Schedule Alterations"}</span>
              <input
                type="checkbox"
                checked={settings.academicAlerts.lectures}
                onChange={(e) =>
                  updateSettings({
                    academicAlerts: { ...settings.academicAlerts, lectures: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded text-orange-600 accent-orange-600"
              />
            </label>

            <label className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"}`}>
              <span>{language === "ar" ? "اقتراب موعد الاختبارات الفصلية" : "Exam Timetable Proximity"}</span>
              <input
                type="checkbox"
                checked={settings.academicAlerts.exams}
                onChange={(e) =>
                  updateSettings({
                    academicAlerts: { ...settings.academicAlerts, exams: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded text-orange-600 accent-orange-600"
              />
            </label>

            <label className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"}`}>
              <span>{language === "ar" ? "قائمة مراجعة البطاقات الذكية" : "Spaced Repetition Review Queue"}</span>
              <input
                type="checkbox"
                checked={settings.academicAlerts.flashcards}
                onChange={(e) =>
                  updateSettings({
                    academicAlerts: { ...settings.academicAlerts, flashcards: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded text-orange-600 accent-orange-600"
              />
            </label>
          </div>
        </div>

        {/* Agency Alerts Checklist */}
        <div
          className={`rounded-3xl p-5 border space-y-3 ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <h3 className="text-[10px] font-mono font-bold text-orange-500 uppercase tracking-wider">
            {language === "ar" ? "إشارات وتنبيهات الوكالة والعملاء" : "Agency Signals"}
          </h3>

          <div className="space-y-2 text-xs">
            <label className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"}`}>
              <span>{language === "ar" ? "تنبيه قبل اجتماعات العملاء بـ ١٥ دقيقة" : "Client Meeting Countdown (15m)"}</span>
              <input
                type="checkbox"
                checked={settings.agencyAlerts.meetings}
                onChange={(e) =>
                  updateSettings({
                    agencyAlerts: { ...settings.agencyAlerts, meetings: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded text-orange-600 accent-orange-600"
              />
            </label>

            <label className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"}`}>
              <span>{language === "ar" ? "تذكير تسليم مراحل المشاريع والدفعات" : "Milestone Retainer & Due Reminders"}</span>
              <input
                type="checkbox"
                checked={settings.agencyAlerts.paymentDue}
                onChange={(e) =>
                  updateSettings({
                    agencyAlerts: { ...settings.agencyAlerts, paymentDue: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded text-orange-600 accent-orange-600"
              />
            </label>
          </div>
        </div>

        {/* Test Alert Button */}
        <button
          onClick={handleTestAlert}
          className={`w-full py-3.5 border font-bold uppercase tracking-wider text-[10px] rounded-2xl transition-all flex items-center justify-center gap-2 ${
            isDark
              ? "bg-white/[0.05] hover:bg-white/[0.1] border-white/10 text-white"
              : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
          }`}
        >
          <Bell className="w-4 h-4 text-orange-500" />
          <span>{language === "ar" ? "محاكاة إشعار وتنبيه التعارض" : "Simulate Conflict Notification"}</span>
        </button>
      </div>
    </div>
  );
};
