import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Brain,
  PenTool,
  Globe,
  MessageSquare,
  FlaskConical,
  Code,
  Sparkles,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";

export const FlashcardsHomeScreen: React.FC = () => {
  const { decks, dailyGoalReviewed, dailyGoalTarget, navigateTo, setActiveDeckId, theme, language, t } = useApp();

  const isDark = theme === "dark" || theme === "code";
  const aiDecks = decks.filter((d) => d.isAiRecommended);
  const myDecks = decks.filter((d) => !d.isAiRecommended);

  const getDeckIcon = (category: string) => {
    switch (category) {
      case "Biology":
        return <Brain className="w-4 h-4 text-orange-500" />;
      case "Art History":
        return <PenTool className="w-4 h-4 text-orange-500" />;
      case "History":
        return <Globe className="w-4 h-4 text-orange-500" />;
      case "Languages":
        return <MessageSquare className="w-4 h-4 text-orange-500" />;
      case "Chemistry":
        return <FlaskConical className="w-4 h-4 text-orange-500" />;
      case "Computer Science":
      default:
        return <Code className="w-4 h-4 text-orange-500" />;
    }
  };

  const handleStartDeck = (deckId: string) => {
    setActiveDeckId(deckId);
    navigateTo("flashcard_session");
  };

  const progressPercentage = Math.min(100, Math.round((dailyGoalReviewed / dailyGoalTarget) * 100));

  return (
    <div
      className={`flex-1 flex flex-col min-h-full overflow-y-auto select-none transition-colors ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {/* Top Daily Goal Ring Header */}
      <div
        className={`pt-6 pb-4 px-4 flex flex-col items-center justify-center border-b ${
          isDark ? "bg-[#0a0a0a] border-white/10" : "bg-white border-slate-200"
        }`}
      >
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Track */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke={isDark ? "#1a1a1a" : "#e2e8f0"}
              strokeWidth="6"
            />
            {/* Fill */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#ea580c"
              strokeWidth="6"
              strokeDasharray={2 * Math.PI * 40}
              strokeDashoffset={2 * Math.PI * 40 * (1 - progressPercentage / 100)}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Center text */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className={`text-[10px] font-mono uppercase font-bold ${isDark ? "text-white/50" : "text-slate-400"}`}>
              {language === "ar" ? "الهدف اليومي" : "Daily Goal"}
            </span>
            <div className="flex items-baseline gap-1 my-0.5">
              <span className="text-2xl font-bold font-mono">
                {dailyGoalReviewed}
              </span>
              <span className={`text-xs font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>/ {dailyGoalTarget}</span>
            </div>
            <span className={`text-[9px] font-medium leading-tight ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {language === "ar" ? "بطاقات أُتقنت اليوم" : "Cards Mastered"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6 pb-24">
        {/* Section 1: AI Recommended */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>{language === "ar" ? "بطاقات موصى بها بالذكاء الاصطناعي" : "AI Recommended Decks"}</span>
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {aiDecks.map((deck) => (
              <motion.div
                key={deck.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl p-4 border flex flex-col justify-between ${
                  isDark
                    ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-white border-slate-200 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <div
                      className={`p-1.5 rounded-xl border ${
                        isDark ? "bg-white/[0.04] border-white/10" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      {getDeckIcon(deck.category)}
                    </div>
                    <h3 className="text-xs font-semibold leading-snug">
                      {deck.title}
                    </h3>
                  </div>

                  <p className={`text-[10px] font-mono ${isDark ? "text-white/50" : "text-slate-500"}`}>
                    {deck.cardCount} {language === "ar" ? "بطاقة" : "cards"}
                  </p>
                  <p className="text-[10px] font-mono font-bold text-orange-500">
                    {language === "ar" ? `نسبة الحفظ: ${deck.masteryScore}٪` : `Mastery: ${deck.masteryScore}%`}
                  </p>

                  <p className={`text-[9px] italic mt-1 leading-snug ${isDark ? "text-white/40" : "text-slate-400"}`}>
                    {deck.reason}
                  </p>
                </div>

                <button
                  onClick={() => handleStartDeck(deck.id)}
                  className="w-full mt-3 py-2 px-3 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-bold uppercase tracking-wider text-[10px] rounded-xl transition-all shadow-sm shadow-orange-600/30"
                >
                  {t.practiceCards}
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: My Decks */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "جميع الحزم والمجموعات" : "All Collections"}
            </h2>
            <button
              onClick={() => handleStartDeck("deck-cs")}
              className="text-[10px] font-mono uppercase tracking-wider font-bold text-orange-500 flex items-center gap-1 hover:text-orange-600"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === "ar" ? "إنشاء حزمة" : "Create Deck"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {myDecks.map((deck) => (
              <motion.div
                key={deck.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl p-4 border flex flex-col justify-between ${
                  isDark
                    ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-white border-slate-200 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <div
                      className={`p-1.5 rounded-xl border ${
                        isDark ? "bg-white/[0.04] border-white/10" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      {getDeckIcon(deck.category)}
                    </div>
                    <h3 className="text-xs font-semibold leading-snug">
                      {deck.title}
                    </h3>
                  </div>

                  <p className={`text-[10px] font-mono ${isDark ? "text-white/50" : "text-slate-500"}`}>
                    {deck.cardCount} {language === "ar" ? "بطاقة" : "cards"}
                  </p>
                  <p className="text-[10px] font-mono font-bold text-orange-500">
                    {language === "ar" ? `نسبة الإتقان: ${deck.masteryScore}٪` : `Mastery: ${deck.masteryScore}%`}
                  </p>
                </div>

                <button
                  onClick={() => handleStartDeck(deck.id)}
                  className={`w-full mt-3 py-2 px-3 border font-bold uppercase tracking-wider text-[10px] rounded-xl transition-all shadow-xs ${
                    isDark
                      ? "bg-white/[0.05] hover:bg-white/[0.1] border-white/10 text-white"
                      : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                  }`}
                >
                  {t.practiceCards}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
