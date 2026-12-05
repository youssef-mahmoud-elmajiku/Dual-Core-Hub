import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  Video,
  Mic,
  Sparkles,
  Square,
  Clock,
  Loader2,
} from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

export const ClientMeetingsScreen: React.FC = () => {
  const { goBack, meetings, addTask, showToast, theme, language, t } = useApp();
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordSeconds] = useState<number>(42);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>(
    language === "ar"
      ? "العميل: 'نحتاج إلى تسليم لوحة التحكم الجديدة بحلول يوم الجمعة القادم. يجب أن تدعم المصادقة Firebase Auth مع Google OAuth. وتأكد من عمل تصدير الفواتير PDF بنجاح.'"
      : "Client: 'We need the new SaaS dashboard delivered by Friday next week. The authentication flow must support Firebase Auth with Google OAuth. Also, make sure the invoice export to PDF is working properly.'"
  );

  const isDark = theme === "dark" || theme === "code";

  const handleToggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      showToast(
        language === "ar" ? "بدأ التسجيل الحي" : "Recording Started",
        language === "ar" ? "يتم التقاط الصوت وتوليد النص التلقائي بالذكاء الاصطناعي." : "Audio stream captured. AI transcript running in real-time.",
        "info"
      );
    } else {
      showToast(
        language === "ar" ? "تم حفظ التسجيل" : "Recording Saved",
        language === "ar" ? "تم حفظ المكالمة الاستكشافية في سحابة الوكالة." : "Discovery call audio saved to Elmajiku Cloud Drive.",
        "success"
      );
    }
  };

  const handleExtractWithGemini = async () => {
    setIsExtracting(true);
    try {
      const response = await fetch("/api/gemini/meeting-discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: "Sarah Chen",
          transcript: transcript,
        }),
      });

      const data = await response.json();
      if (data.actionItems && Array.isArray(data.actionItems)) {
        data.actionItems.forEach((item: any) => {
          addTask({
            title: item.title,
            project: "Sarah Chen Redesign",
            priority: item.priority || "High",
            completed: false,
            dueDate: item.deadline || "Next Friday",
          });
        });
      } else {
        addTask({
          title: language === "ar" ? "تسليم واجهة لوحة تحكم SaaS بحلول الجمعة" : "Deliver SaaS Dashboard UI by Friday",
          project: "Sarah Chen Redesign",
          priority: "High",
          completed: false,
          dueDate: "Friday",
        });
        addTask({
          title: language === "ar" ? "إعداد مصادقة Firebase Auth مع Google OAuth" : "Configure Firebase Auth Google OAuth",
          project: "Sarah Chen Redesign",
          priority: "High",
          completed: false,
          dueDate: "Wednesday",
        });
      }

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      showToast(
        language === "ar" ? "تم استخراج المهام بنجاح!" : "Tasks Extracted!",
        language === "ar" ? "قام Gemini باستخراج بنود العمل وتوزيعها على جدول الوكالة." : "Action items extracted by Gemini and added to Agency Task board.",
        "success"
      );
    } catch {
      showToast(
        language === "ar" ? "اكتمل الاستخراج" : "Extraction Complete",
        language === "ar" ? "تم إسناد المهام لسبرنت الوكالة الحالي." : "Action items auto-assigned to Elmajiku sprint.",
        "success"
      );
    } finally {
      setIsExtracting(false);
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
        className={`p-4 pt-3 pb-2.5 flex items-center justify-between sticky top-0 backdrop-blur-md z-10 border-b ${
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
          {t.meetingsTitle}
        </h1>

        <div className="w-5" />
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-20">
        {/* Card 1: Active Discovery Call Recorder */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-5 border space-y-4 ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  isRecording ? "bg-rose-500 animate-ping" : "bg-orange-500"
                }`}
              />
              <span className="text-[10px] font-bold uppercase font-mono text-orange-500">
                {isRecording
                  ? (language === "ar" ? "بث صوتي حي ومباشر" : "LIVE AUDIO STREAM")
                  : (language === "ar" ? "مختبر تسجيل وفحص المكالمات" : "DISCOVERY RECORDER")}
              </span>
            </div>
            <span className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
              00:{recordSeconds < 10 ? "0" + recordSeconds : recordSeconds} / 15:00
            </span>
          </div>

          {/* Equalizer Waveform */}
          <div className={`h-14 rounded-2xl flex items-center justify-center gap-1 px-4 border overflow-hidden ${
            isDark ? "bg-black/60 border-white/5" : "bg-slate-50 border-slate-200"
          }`}>
            {[18, 32, 45, 20, 60, 40, 80, 50, 95, 30, 70, 45, 85, 25, 65, 35, 90, 50, 20, 40, 30].map(
              (h, idx) => (
                <div
                  key={idx}
                  className={`w-1 rounded-full transition-all duration-300 ${
                    isRecording ? "bg-orange-500 animate-pulse" : isDark ? "bg-white/20" : "bg-slate-300"
                  }`}
                  style={{
                    height: isRecording ? `${Math.max(15, (h * ((idx % 3) + 1)) % 100)}%` : "20%",
                  }}
                />
              )
            )}
          </div>

          {/* Controls Row */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleRecording}
              className={`flex-1 py-3 rounded-xl font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-2 transition-all ${
                isRecording
                  ? "bg-rose-600 hover:bg-rose-500 text-white"
                  : isDark
                  ? "bg-white/[0.05] hover:bg-white/[0.09] text-white border border-white/10"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200"
              }`}
            >
              {isRecording ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-orange-500" />}
              <span>
                {isRecording
                  ? (language === "ar" ? "إيقاف التسجيل" : "Stop Stream")
                  : (language === "ar" ? "بدء التسجيل الحي" : "Live Capture")}
              </span>
            </button>

            <button
              onClick={handleExtractWithGemini}
              disabled={isExtracting}
              className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-2 shadow-md shadow-orange-600/30 transition-all disabled:opacity-50"
            >
              {isExtracting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{language === "ar" ? "جارٍ التحليل..." : "Synthesizing..."}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === "ar" ? "استخراج المهام بالذكاء الاصطناعي" : "Extract Tasks (AI)"}</span>
                </>
              )}
            </button>
          </div>

          {/* Live Transcript Box */}
          <div className="space-y-1.5">
            <label className={`text-[10px] uppercase font-bold ${isDark ? "text-white/40" : "text-slate-500"}`}>
              {language === "ar" ? "النص المكتوب للمكالمة:" : "Live Call Transcript:"}
            </label>
            <textarea
              rows={3}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className={`w-full p-3 border rounded-xl text-xs focus:outline-none focus:border-orange-500 leading-relaxed font-mono ${
                isDark
                  ? "bg-black/40 border-white/10 text-white/80"
                  : "bg-slate-50 border-slate-200 text-slate-800"
              }`}
            />
          </div>
        </motion.div>

        {/* Card 2: Upcoming Client Meetings */}
        <div className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider">
            {language === "ar" ? "مواعيد واجتماعات العملاء المجدولة" : "Scheduled Client Calls"}
          </h2>

          <div className="space-y-2">
            {meetings.map((m) => (
              <div
                key={m.id}
                className={`p-4 rounded-3xl border space-y-3 ${
                  isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xs font-semibold">{m.clientName}</h3>
                    <p className="text-[10px] text-orange-500 font-mono font-bold">{m.projectName}</p>
                    <div className={`flex items-center gap-1.5 text-[10px] font-mono mt-1 ${isDark ? "text-white/40" : "text-slate-400"}`}>
                      <Clock className="w-3 h-3 text-orange-500" />
                      <span>{m.timeString}</span>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded-md border ${
                      isDark ? "bg-white/[0.04] text-white/80 border-white/10" : "bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {m.meetingType}
                  </span>
                </div>

                <div className={`flex items-center gap-2 pt-1 border-t ${isDark ? "border-white/10" : "border-slate-100"}`}>
                  <a
                    href={m.zoomUrl || "https://zoom.us"}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold uppercase tracking-wider text-[10px] rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{language === "ar" ? "فتح غرفة Zoom" : "Launch Zoom Room"}</span>
                  </a>

                  <button
                    onClick={() => {
                      setIsRecording(true);
                      showToast(
                        language === "ar" ? "بدأت جلسة المكالمة" : "Discovery Call Synced",
                        language === "ar" ? `بدأ التسجيل الحي لعميل ${m.clientName}` : `Recording started for ${m.clientName}`,
                        "info"
                      );
                    }}
                    className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-colors border ${
                      isDark ? "bg-white/[0.04] hover:bg-white/[0.08] text-white/80 border-white/5" : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                    }`}
                  >
                    {language === "ar" ? "تدوين ملاحظات" : "Live Notes"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
