import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Volume2,
  Zap,
  Moon,
  Sun,
} from "lucide-react";
import confetti from "canvas-confetti";

export const DeepWorkTimerScreen: React.FC = () => {
  const { goBack, showToast, theme, language, t } = useApp();
  const [totalSeconds] = useState<number>(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState<number>(23 * 60 + 45);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [sessionCount, setSessionCount] = useState<number>(3);
  const [soundscape, setSoundscape] = useState<"lofi" | "rain" | "white_noise" | "off">("lofi");

  const isDark = theme === "dark" || theme === "code";

  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      showToast(
        language === "ar" ? "اكتملت جلسة التركيز العميق!" : "Deep Work Complete!",
        language === "ar" ? "خذ استراحة لمدة ٥ دقائق. تم تسجيل جلسة التركيز." : "Take a 5-minute break. Focus session locked.",
        "success"
      );
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft, showToast, language]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  const toggleTimer = () => {
    setIsActive(!isActive);
    if (!isActive) {
      showToast(
        language === "ar" ? "بدأت جلسة العمل العميق" : "Deep Work Started",
        language === "ar" ? "تم تفعيل عدم الإزعاج وعزل المشتتات." : "Do Not Disturb activated. Focus mode engaged.",
        "info"
      );
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setSecondsLeft(25 * 60);
  };

  const skipSession = () => {
    setIsActive(false);
    setSessionCount((prev) => Math.min(4, prev + 1));
    setSecondsLeft(25 * 60);
    showToast(
      language === "ar" ? "تم الانتقال للجلسة التالية" : "Session Advanced",
      language === "ar" ? "الانتقال لكتلة بومودورو التالية." : "Moved to next Pomodoro block.",
      "info"
    );
  };

  return (
    <div
      className={`flex-1 flex flex-col min-h-full justify-between select-none overflow-y-auto transition-colors ${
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

        <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 px-3 py-1 rounded-full text-orange-500 text-[10px] font-bold uppercase tracking-wider font-mono">
          <Zap className="w-3 h-3 text-orange-500" />
          <span>{language === "ar" ? "بروتوكول التركيز العميق" : "Deep Focus Protocol"}</span>
        </div>

        <div className="w-6" />
      </div>

      {/* Main Focus Body */}
      <div className="p-4 flex-1 flex flex-col items-center justify-center space-y-6">
        {/* Active Task Card */}
        <div
          className={`border px-5 py-3 rounded-3xl text-center shadow-lg max-w-xs ${
            isDark ? "bg-[#0f0f0f] border-white/10" : "bg-white border-slate-200"
          }`}
        >
          <span className="text-[9px] font-bold text-orange-500 uppercase font-mono">
            {language === "ar" ? "المهمة النشطة الآن" : "Active Deep Task"}
          </span>
          <h2 className="text-xs font-medium serif italic mt-0.5">
            {language === "ar" ? "تطوير واجهة الـ API لعميل الوكالة (المرحلة ٢)" : "Developing API for Client X (Sprint 2)"}
          </h2>
        </div>

        {/* Circular Neon Timer */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background Track */}
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="transparent"
              stroke={isDark ? "#1a1a1a" : "#e2e8f0"}
              strokeWidth="4"
            />
            {/* Progress Arc */}
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="transparent"
              stroke="#ea580c"
              strokeWidth="4.5"
              strokeDasharray={2 * Math.PI * 44}
              strokeDashoffset={2 * Math.PI * 44 * (1 - progress / 100)}
              strokeLinecap="round"
              className="drop-shadow-[0_0_15px_rgba(242,125,38,0.6)] transition-all duration-500"
            />
          </svg>

          {/* Center Digital Display */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-light font-mono tracking-tight">
              {minutes < 10 ? "0" + minutes : minutes}:{seconds < 10 ? "0" + seconds : seconds}
            </span>
            <span className="text-[10px] uppercase font-mono text-orange-500 mt-1 font-bold">
              {language === "ar" ? `الجلسة ${sessionCount} من ٤` : `Block ${sessionCount} of 4`}
            </span>
            <div className="flex items-center gap-1.5 mt-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i <= sessionCount ? "bg-orange-500 shadow-[0_0_8px_#f97316]" : isDark ? "bg-white/20" : "bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={resetTimer}
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all active:scale-95 ${
              isDark ? "bg-white/[0.04] border-white/10 text-white/50 hover:text-white" : "bg-white border-slate-200 text-slate-500 hover:text-slate-900"
            }`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={toggleTimer}
            className="w-18 h-18 rounded-3xl bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-600/30 transition-all active:scale-95"
          >
            {isActive ? <Pause className="w-7 h-7 stroke-[2.5]" /> : <Play className="w-7 h-7 ml-1 fill-white stroke-[2.5]" />}
          </button>

          <button
            onClick={skipSession}
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all active:scale-95 ${
              isDark ? "bg-white/[0.04] border-white/10 text-white/50 hover:text-white" : "bg-white border-slate-200 text-slate-500 hover:text-slate-900"
            }`}
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Ambient Soundscape Pills */}
        <div className="w-full max-w-xs space-y-2">
          <div className={`flex items-center justify-between text-[10px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-slate-500"}`}>
            <span className="font-semibold">{language === "ar" ? "أصوات التركيز والخلفية" : "Binaural Soundscape"}</span>
            <Volume2 className="w-3.5 h-3.5 text-orange-500" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "lofi", labelEn: "Lo-Fi Beats", labelAr: "لو فاي" },
              { id: "rain", labelEn: "Night Rain", labelAr: "مطر ليلي" },
              { id: "white_noise", labelEn: "White Noise", labelAr: "ضوضاء بيضاء" },
            ].map((sound) => (
              <button
                key={sound.id}
                onClick={() => {
                  setSoundscape(sound.id as any);
                  showToast(
                    language === "ar" ? "تم تفعيل الصوت" : "Soundscape Active",
                    language === "ar" ? `تشغيل مولد ${sound.labelAr}` : `Streaming ${sound.labelEn} generator`,
                    "info"
                  );
                }}
                className={`py-2 px-1 text-[10px] uppercase font-bold rounded-xl border transition-all ${
                  soundscape === sound.id
                    ? "bg-orange-500/20 border-orange-500/50 text-orange-500 shadow-xs"
                    : isDark
                    ? "bg-white/[0.02] border-white/10 text-white/50 hover:text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                {language === "ar" ? sound.labelAr : sound.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Summary Bar */}
      <div
        className={`p-4 border-t text-xs flex items-center justify-between ${
          isDark ? "bg-[#0f0f0f] border-white/10" : "bg-white border-slate-200"
        }`}
      >
        <div>
          <p className={`text-[10px] uppercase font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
            {language === "ar" ? "سجل تركيز اليوم" : "Today's Focus Log"}
          </p>
          <p className="text-xs font-mono font-bold">
            {language === "ar" ? "٤ س ١٥ د تركيز عميق" : "4h 15m Concentrated"}
          </p>
        </div>
        <div className="text-right">
          <p className={`text-[10px] uppercase font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
            {language === "ar" ? "الهدف اليومي" : "Daily Target"}
          </p>
          <p className="text-xs font-mono font-bold text-emerald-500">
            {language === "ar" ? "٨٥٪ مكتمل" : "85% Met"}
          </p>
        </div>
      </div>
    </div>
  );
};
