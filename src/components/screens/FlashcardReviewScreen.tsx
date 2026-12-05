import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  RotateCw,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

export const FlashcardReviewScreen: React.FC = () => {
  const { goBack, activeDeckId, decks, reviewFlashcard, showToast, theme, language, t } = useApp();
  const deck = decks.find((d) => d.id === activeDeckId) || decks[0];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const isDark = theme === "dark" || theme === "code";
  const currentCard = deck.cards[currentIndex] || deck.cards[0];
  const totalCards = deck.cards.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalCards) * 100);

  const handleRate = (rating: "again" | "hard" | "good" | "easy") => {
    if (currentCard) {
      reviewFlashcard(deck.id, currentCard.id, rating);
    }

    if (currentIndex + 1 < totalCards) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      showToast(
        language === "ar" ? "اكتملت الجلسة بنجاح!" : "Session Complete!",
        language === "ar"
          ? `تمت مراجعة جميع الـ ${totalCards} بطاقات في ${deck.title}.`
          : `You've reviewed all ${totalCards} cards in ${deck.title}.`,
        "success"
      );
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
  };

  return (
    <div
      className={`flex-1 flex flex-col min-h-full justify-between select-none transition-colors ${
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
          {deck.title}
        </h1>

        <span className="text-[10px] font-mono text-orange-500 font-bold">
          {currentIndex + 1}/{totalCards}
        </span>
      </div>

      {/* Progress Bar Container */}
      <div
        className={`px-4 py-2 border-b ${
          isDark ? "bg-[#0a0a0a] border-white/5" : "bg-white border-slate-200"
        }`}
      >
        <div className={`flex items-center justify-between text-[10px] font-mono uppercase mb-1 ${isDark ? "text-white/50" : "text-slate-500"}`}>
          <span>{language === "ar" ? "الحزمة النشطة" : "Active Deck"}</span>
          <span>{progressPercent}% {language === "ar" ? "مكتمل" : "Complete"}</span>
        </div>
        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
          <div
            className="bg-orange-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Flashcard Card Body */}
      <div className="p-4 flex-1 flex flex-col items-center justify-center">
        {isCompleted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`rounded-3xl p-6 border text-center max-w-sm w-full space-y-4 ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                : "bg-white border-slate-200 shadow-xl"
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl border text-emerald-500 mx-auto flex items-center justify-center ${
                isDark ? "bg-white/[0.04] border-white/10" : "bg-emerald-50 border-emerald-200"
              }`}
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-lg font-bold">
                {language === "ar" ? "اكتملت الجلسة بنجاح!" : "Session Concluded"}
              </h2>
              <p className={`text-xs mt-1 ${isDark ? "text-white/60" : "text-slate-600"}`}>
                {language === "ar"
                  ? `وصلت نسبة الإتقان لـ ${deck.title} إلى ${deck.masteryScore}٪.`
                  : `Mastery for ${deck.title} reached ${deck.masteryScore}%.`}
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={handleRestart}
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shadow-orange-600/30"
              >
                {language === "ar" ? "مراجعة الجلسة مرة أخرى" : "Review Again"}
              </button>
              <button
                onClick={goBack}
                className={`w-full py-3 border text-xs font-bold uppercase tracking-wider rounded-xl transition-colors ${
                  isDark
                    ? "bg-white/[0.05] hover:bg-white/[0.1] border-white/10 text-white"
                    : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                }`}
              >
                {language === "ar" ? "العودة إلى مكتبة البطاقات" : "Back to Decks"}
              </button>
            </div>
          </motion.div>
        ) : (
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full max-w-sm h-96 perspective-1000 cursor-pointer group"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-full relative preserve-3d"
            >
              {/* Front Side */}
              <div
                className={`absolute inset-0 backface-hidden rounded-3xl p-6 border flex flex-col justify-between ${
                  isDark
                    ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-white border-slate-200 shadow-xl"
                }`}
              >
                {/* AI Insight Pill */}
                <div
                  className={`text-[10px] font-mono font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 self-start border ${
                    isDark
                      ? "bg-white/[0.04] border-white/10 text-orange-400"
                      : "bg-orange-50 border-orange-200 text-orange-600"
                  }`}
                >
                  <Lightbulb className="w-3 h-3 text-orange-500" />
                  <span>
                    {language === "ar" ? "تلميح الذكاء الاصطناعي: مرتبط بالمحاضرة ٧" : `AI Hint: ${currentCard.aiInsight || "Connects to Lecture 7"}`}
                  </span>
                </div>

                {/* Question */}
                <div className="my-auto text-center space-y-2">
                  <span className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? "text-white/40" : "text-slate-400"}`}>
                    {language === "ar" ? "السؤال" : "Question"}
                  </span>
                  <h2 className="text-base font-semibold leading-snug">
                    {currentCard.question}
                  </h2>
                </div>

                {/* Flip Hint */}
                <div
                  className={`flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase tracking-wider transition-colors ${
                    isDark ? "text-white/40 group-hover:text-orange-400" : "text-slate-400 group-hover:text-orange-600"
                  }`}
                >
                  <RotateCw className="w-3 h-3" />
                  <span>{language === "ar" ? "انقر على البطاقة لكشف الإجابة" : "Tap card to reveal answer"}</span>
                </div>
              </div>

              {/* Back Side */}
              <div
                className={`absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-6 border flex flex-col justify-between ${
                  isDark
                    ? "bg-[#121212] border-orange-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-slate-50 border-orange-300 shadow-xl"
                }`}
              >
                <div
                  className={`text-[10px] font-mono font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 self-start border ${
                    isDark
                      ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-400"
                      : "bg-emerald-50 border-emerald-200 text-emerald-700"
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{language === "ar" ? "الشرح والإجابة النموذجية" : "Key Explanation"}</span>
                </div>

                {/* Answer Content */}
                <div className="my-auto text-center space-y-2">
                  <span className="text-[10px] font-mono uppercase text-orange-500 font-bold tracking-wider">
                    {language === "ar" ? "الإجابة" : "Answer"}
                  </span>
                  <p className={`text-xs leading-relaxed ${isDark ? "text-white/90" : "text-slate-800"}`}>
                    {currentCard.answer}
                  </p>
                </div>

                {/* Flip Hint */}
                <div className={`flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase tracking-wider ${isDark ? "text-white/40" : "text-slate-400"}`}>
                  <RotateCw className="w-3 h-3" />
                  <span>{language === "ar" ? "انقر للعودة للسؤال" : "Tap to flip front"}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Spaced Repetition Rating Buttons */}
      <div className="p-4 pb-6">
        <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
          {/* Again (Red) */}
          <button
            onClick={() => handleRate("again")}
            className="py-2.5 px-1 rounded-2xl border border-red-500/40 bg-red-500/10 text-red-500 font-mono font-bold text-[10px] uppercase hover:bg-red-500/20 active:scale-95 transition-all flex flex-col items-center justify-center"
          >
            <span>{language === "ar" ? "مجدداً" : "Again"}</span>
            <span className="text-[9px] opacity-60 font-normal">1m</span>
          </button>

          {/* Hard (Amber) */}
          <button
            onClick={() => handleRate("hard")}
            className="py-2.5 px-1 rounded-2xl border border-amber-500/40 bg-amber-500/10 text-amber-500 font-mono font-bold text-[10px] uppercase hover:bg-amber-500/20 active:scale-95 transition-all flex flex-col items-center justify-center"
          >
            <span>{language === "ar" ? "صعب" : "Hard"}</span>
            <span className="text-[9px] opacity-60 font-normal">10m</span>
          </button>

          {/* Good (Emerald) */}
          <button
            onClick={() => handleRate("good")}
            className="py-2.5 px-1 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-500 font-mono font-bold text-[10px] uppercase hover:bg-emerald-500/20 active:scale-95 transition-all flex flex-col items-center justify-center"
          >
            <span>{language === "ar" ? "جيد" : "Good"}</span>
            <span className="text-[9px] opacity-60 font-normal">1d</span>
          </button>

          {/* Easy (Orange) */}
          <button
            onClick={() => handleRate("easy")}
            className="py-2.5 px-1 rounded-2xl border border-orange-500/40 bg-orange-500/10 text-orange-500 font-mono font-bold text-[10px] uppercase hover:bg-orange-500/20 active:scale-95 transition-all flex flex-col items-center justify-center"
          >
            <span>{language === "ar" ? "سهل" : "Easy"}</span>
            <span className="text-[9px] opacity-60 font-normal">4d</span>
          </button>
        </div>
      </div>
    </div>
  );
};
