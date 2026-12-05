import React from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  User,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { motion } from "motion/react";

export const AnalyticsScreen: React.FC = () => {
  const { goBack, navigateTo, theme, language, t } = useApp();
  const isDark = theme === "dark" || theme === "code";

  return (
    <div
      className={`flex-1 flex flex-col min-h-full overflow-y-auto select-none transition-colors ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {/* Top Bar */}
      <div
        className={`px-4 pt-3 pb-2.5 flex items-center justify-between sticky top-0 backdrop-blur-md z-10 border-b ${
          isDark ? "bg-[#050505]/95 border-white/10" : "bg-white/95 border-slate-200"
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            onClick={goBack}
            className={`p-1 -ml-1 rounded-full transition-colors ${
              isDark ? "text-orange-400 hover:text-orange-300" : "text-orange-600 hover:text-orange-700"
            }`}
          >
            <ChevronLeft className={`w-5 h-5 ${language === "ar" ? "rotate-180" : ""}`} />
          </button>
          <div>
            <span className="text-[10px] uppercase font-mono text-orange-500 font-bold">
              {language === "ar" ? "المقاييس والتحليلات" : "Metrics"}
            </span>
            <h1 className="text-sm font-semibold leading-tight">
              {t.analyticsTitle}
            </h1>
          </div>
        </div>

        <button
          onClick={() => navigateTo("profile_settings")}
          className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors ${
            isDark ? "bg-white/[0.04] border-white/10 text-orange-400 hover:border-orange-500/40" : "bg-slate-50 border-slate-200 text-orange-600 hover:border-orange-500"
          }`}
        >
          <User className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-20">
        {/* Section 1: GPA Projection */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-4 border overflow-hidden relative ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          {/* Header pill */}
          <div
            className={`font-bold text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md inline-block mb-3 border ${
              isDark ? "bg-orange-600/15 border-orange-500/30 text-orange-400" : "bg-orange-50 border-orange-200 text-orange-600"
            }`}
          >
            {language === "ar" ? "المسار الأكاديمي" : "Academic Trajectory"}
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <div>
              <p className={`text-[10px] uppercase font-medium ${isDark ? "text-white/50" : "text-slate-500"}`}>
                {language === "ar" ? "المعدل التراكمي العام (GPA)" : "Cumulative GPA"}
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-mono">3.84</span>
                <span className={`text-xs font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>/ 4.0</span>
              </div>
              <p className="text-[10px] text-emerald-500 font-mono mt-0.5 uppercase tracking-wider font-bold">
                {language === "ar" ? "↑ مرتبة الشرف الأولى" : "↑ Summa Cum Laude Track"}
              </p>
            </div>
            <div className="text-right">
              <span className={`text-[10px] uppercase font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                {language === "ar" ? "المستهدف" : "Target"}
              </span>
              <p className="text-base font-mono font-bold text-orange-500">3.90</p>
            </div>
          </div>

          {/* SVG Smooth Curve Graph */}
          <div className="h-28 w-full my-2 relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 300 90" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gpaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ea580c" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area Fill */}
              <path
                d="M 20 70 C 80 70, 120 45, 170 45 C 220 45, 250 15, 280 15 L 280 90 L 20 90 Z"
                fill="url(#gpaGradient)"
              />

              {/* Stroke Line */}
              <path
                d="M 20 70 C 80 70, 120 45, 170 45 C 220 45, 250 15, 280 15"
                fill="none"
                stroke="#ea580c"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Points */}
              <circle cx="20" cy="70" r="4" fill="#ea580c" stroke={isDark ? "#050505" : "#ffffff"} strokeWidth="2" />
              <circle cx="170" cy="45" r="4" fill="#ea580c" stroke={isDark ? "#050505" : "#ffffff"} strokeWidth="2" />
              <circle cx="280" cy="15" r="5" fill="#ea580c" stroke="#FFFFFF" strokeWidth="2" />
            </svg>

            {/* Labels below points */}
            <div className={`absolute top-12 left-2 text-[9px] font-mono ${isDark ? "text-white/50" : "text-slate-500"}`}>
              <p className="font-bold">{language === "ar" ? "فصل ١" : "Sem 1"}</p>
              <p>3.50</p>
            </div>
            <div className={`absolute top-6 left-38 text-[9px] font-mono text-center ${isDark ? "text-white/50" : "text-slate-500"}`}>
              <p className="font-bold">{language === "ar" ? "نصفي" : "Midterm"}</p>
              <p>3.70</p>
            </div>
            <div className="absolute top-1 right-1 text-[9px] font-mono text-orange-500 text-right">
              <p className="font-bold">{language === "ar" ? "الحالي" : "Current"}</p>
              <p>3.84</p>
            </div>
          </div>
        </motion.div>

        {/* Section 2: Agency Productivity */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`rounded-3xl p-4 border ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div
            className={`font-bold text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-md inline-block mb-3 border ${
              isDark ? "bg-white/[0.04] border-white/10 text-white/80" : "bg-slate-100 border-slate-200 text-slate-700"
            }`}
          >
            {language === "ar" ? "ساعات العمل المفوترة للعملاء" : "Elmajiku Code • Billable Hours"}
          </div>

          <div className="flex items-center justify-between">
            {/* Bar Chart */}
            <div className="flex items-end gap-3 h-24 pt-2">
              {[
                { label: language === "ar" ? "أ١" : "W1", hours: 25, height: "60%" },
                { label: language === "ar" ? "أ٢" : "W2", hours: 30, height: "75%" },
                { label: language === "ar" ? "أ٣" : "W3", hours: 28, height: "70%" },
                { label: language === "ar" ? "الحالي" : "Now", hours: 35, height: "90%", active: true },
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <span className={`text-[9px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                    {bar.hours}{language === "ar" ? "س" : "h"}
                  </span>
                  <div className={`w-6 h-16 rounded-md flex items-end overflow-hidden p-0.5 border ${isDark ? "bg-white/[0.03] border-white/5" : "bg-slate-50 border-slate-200"}`}>
                    <div
                      className={`w-full rounded-xs transition-all ${
                        bar.active ? "bg-orange-600 shadow-sm" : isDark ? "bg-white/20" : "bg-slate-300"
                      }`}
                      style={{ height: bar.height }}
                    />
                  </div>
                  <span
                    className={`text-[9px] uppercase font-medium ${
                      bar.active
                        ? "font-bold text-orange-500"
                        : isDark ? "text-white/40" : "text-slate-400"
                    }`}
                  >
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Total Metric */}
            <div className={`pl-3 border-l flex flex-col justify-center ${isDark ? "border-white/10" : "border-slate-200"}`}>
              <span className="text-2xl font-bold font-mono">
                118{language === "ar" ? "س" : "h"}
              </span>
              <p className={`text-[10px] uppercase font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                {language === "ar" ? "هذا الشهر" : "This Month"}
              </p>
              <div className="flex items-center gap-1 text-emerald-500 font-mono text-[10px] mt-1 font-bold">
                <TrendingUp className="w-3 h-3" />
                <span>{language === "ar" ? "+١٢٪ عن السابق" : "+12% vs Prev"}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 3: Life Balance Radar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-3xl p-4 border ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "ميزان التوازن الحياتي" : "Life Balance Equilibrium"}
            </h3>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-md border font-bold ${
                isDark ? "bg-orange-600/10 border-orange-500/20 text-orange-400" : "bg-orange-50 border-orange-200 text-orange-600"
              }`}
            >
              {language === "ar" ? "التقييم: ٧٨/١٠٠" : "Score: 78/100"}
            </span>
          </div>

          <div className="flex items-center justify-center my-2 relative">
            <svg width="220" height="180" viewBox="0 0 220 180" className="overflow-visible">
              <polygon
                points="110,20 190,75 160,155 60,155 30,75"
                fill="none"
                stroke={isDark ? "#262626" : "#e2e8f0"}
                strokeWidth="1"
              />
              <polygon
                points="110,40 165,80 145,135 75,135 55,80"
                fill="none"
                stroke={isDark ? "#1f1f1f" : "#cbd5e1"}
                strokeWidth="1"
              />

              {/* Data Shape */}
              <polygon
                points="110,35 175,80 110,135 45,95"
                fill="url(#radarGradient)"
                stroke="#ea580c"
                strokeWidth="2"
                opacity="0.9"
              />

              <defs>
                <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ea580c" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#c2410c" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              {/* Center Balance Badge */}
              <circle cx="110" cy="90" r="22" fill={isDark ? "#050505" : "#ffffff"} stroke="#ea580c" strokeWidth="1.5" />
              <text x="110" y="88" textAnchor="middle" fill={isDark ? "#f5f2ed" : "#0f172a"} fontSize="10" fontWeight="bold">
                78%
              </text>
              <text x="110" y="98" textAnchor="middle" fill="#ea580c" fontSize="7" letterSpacing="1">
                SYNC
              </text>

              {/* Radar Corner Nodes & Labels */}
              <text x="110" y="14" textAnchor="middle" fill="#64748b" fontSize="8" letterSpacing="1">
                {language === "ar" ? "الدراسة ٧٠٪" : "STUDY 70%"}
              </text>
              <text x="195" y="80" textAnchor="start" fill="#64748b" fontSize="8" letterSpacing="1">
                {language === "ar" ? "٨٠٪ تطوير" : "80% DEV"}
              </text>
              <text x="110" y="170" textAnchor="middle" fill="#64748b" fontSize="8" letterSpacing="1">
                {language === "ar" ? "الاجتماعات ٥٠٪" : "MEETINGS 50%"}
              </text>
              <text x="25" y="80" textAnchor="end" fill="#64748b" fontSize="8" letterSpacing="1">
                {language === "ar" ? "الراحة ٦٥٪" : "REST 65%"}
              </text>
            </svg>
          </div>
        </motion.div>

        {/* Section 4: Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Most Productive Day */}
          <div
            className={`rounded-3xl p-3.5 border flex flex-col justify-between ${
              isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
            }`}
          >
            <span className={`text-[10px] uppercase font-semibold ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {language === "ar" ? "أعلى أيام التركيز" : "Peak Focus Day"}
            </span>
            <div className="flex items-center gap-2.5 my-2">
              <div
                className={`w-8 h-8 rounded-xl border flex items-center justify-center ${
                  isDark ? "bg-orange-600/10 border-orange-500/30 text-orange-400" : "bg-orange-50 border-orange-200 text-orange-600"
                }`}
              >
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold">{language === "ar" ? "الثلاثاء" : "Tuesday"}</p>
                <p className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                  {language === "ar" ? "٩.٥ س تركيز" : "9.5h Deep Work"}
                </p>
              </div>
            </div>
          </div>

          {/* Syllabus Completion Rate */}
          <div
            onClick={() => navigateTo("academic_hub")}
            className={`rounded-3xl p-3.5 border flex flex-col justify-between cursor-pointer transition-all ${
              isDark ? "bg-[#0f0f0f] border-white/10 hover:border-orange-500/40" : "bg-white border-slate-200 hover:border-orange-500 shadow-xs"
            }`}
          >
            <span className={`text-[10px] uppercase font-semibold ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {language === "ar" ? "المنهج الأكاديمي" : "Curriculum"}
            </span>
            <div className="flex items-center gap-2.5 my-2">
              <div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent flex items-center justify-center text-[10px] font-mono font-bold text-orange-500">
                85%
              </div>
              <div>
                <p className="text-xs font-bold">{language === "ar" ? "تم إنجازه" : "Covered"}</p>
                <p className={`text-[10px] font-mono truncate ${isDark ? "text-white/40" : "text-slate-400"}`}>
                  {language === "ar" ? "التالي: Graphs" : "Next: Graphs"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
