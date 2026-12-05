import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ChevronLeft,
  Brain,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Cloud,
  Layers,
  Sparkles,
  HelpCircle,
  Link as LinkIcon,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

export const SmartSummaryScreen: React.FC = () => {
  const { goBack, navigateTo, showToast, theme, language, t } = useApp();
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(0);

  const isDark = theme === "dark" || theme === "code";

  const questions = language === "ar" ? [
    {
      id: 1,
      q: "اشرح مشكلة تلاشي التدرج (Vanishing Gradient) في الشبكات العميقة.",
      a: "عند الرجوع بالانتشار الخلفي عبر طبقات متعددة، يؤدي ضرب المشتقات الصغيرة المتكرر إلى اقتراب التدرجات من الصفر بشكل أسي، مما يعيق تحديث أوزان الطبقات الأولى.",
    },
    {
      id: 2,
      q: "قارن بين دوال التفعيل Sigmoid و ReLU.",
      a: "تتشبع دالة Sigmoid عند الأطراف مسببة تلاشي التدرج، بينما تمنع ReLU (max(0,x)) التلاشي للقيم الموجبة وتتميز بسرعة حسابية فائقة وتنشيط متفرق.",
    },
    {
      id: 3,
      q: "ما دور معدل التعلم (Learning Rate) في التحسين العشوائي؟",
      a: "يحدد حجم خطوة تحديث المعاملات. المعدل المرتفع جداً يسبب تشتتاً وعدم تقارب، بينما المنخفض جداً يبطئ التدريب ويحبس النموذج في استقرار محلي.",
    },
  ] : [
    {
      id: 1,
      q: "Explain the vanishing gradient problem in deep networks.",
      a: "As backpropagation moves backward through many layers, repeated multiplication by small derivatives causes gradients to shrink exponentially toward zero, preventing earlier layers from updating weights effectively.",
    },
    {
      id: 2,
      q: "Compare sigmoid and ReLU activation functions.",
      a: "Sigmoid saturates at both tails with vanishing gradients. ReLU (max(0,x)) prevents vanishing gradients for positive inputs, activates sparsely, and executes substantially faster.",
    },
    {
      id: 3,
      q: "What role does learning rate play in stochastic optimization?",
      a: "The learning rate scales the step size in parameter space. Excessively high rates diverge, while extremely low rates stall in local plateaus or require prohibitive epochs.",
    },
  ];

  const handleGenerateFlashcards = () => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    showToast(
      language === "ar" ? "تم توليد البطاقات التعليمية!" : "Flashcards Generated!",
      language === "ar" ? "تمت إضافة ٣ بطاقات تعليمية ذكية لحزمة الشبكات العصبية." : "3 AI-crafted flashcards added to your Neural Networks deck.",
      "success"
    );
    navigateTo("flashcards_home");
  };

  const handleSaveToDrive = () => {
    showToast(
      language === "ar" ? "تم الحفظ في Google Drive" : "Saved to Google Drive",
      language === "ar" ? "تمت مزامنة الملخص بصيغة PDF في مجلد الجامعة." : "PDF summary synced to 'University/CS101/Lecture4.pdf'",
      "success"
    );
  };

  const handleNotebookLM = () => {
    showToast(
      language === "ar" ? "جاهز لـ NotebookLM" : "NotebookLM Ready",
      language === "ar" ? "تم تصدير صوت وملاحظات المحاضرة لمساحة NotebookLM." : "Lecture audio & markdown exported to NotebookLM workspace.",
      "info"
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
        <div className="flex items-center gap-2">
          <button
            onClick={goBack}
            className={`p-1 -ml-1 transition-colors ${
              isDark ? "text-orange-400 hover:text-orange-300" : "text-orange-600 hover:text-orange-700"
            }`}
          >
            <ChevronLeft className={`w-5 h-5 ${language === "ar" ? "rotate-180" : ""}`} />
          </button>
          <h1 className="text-sm font-semibold">
            {t.summaryTitle}
          </h1>
        </div>

        <div
          className={`w-7 h-7 rounded-full border flex items-center justify-center ${
            isDark ? "bg-white/[0.04] border-white/10 text-orange-400" : "bg-orange-50 border-orange-200 text-orange-600"
          }`}
        >
          <Brain className="w-4 h-4" />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-28">
        {/* Cumulative Context Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-5 border relative overflow-hidden ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="relative z-10">
            <p className="text-[10px] uppercase font-bold text-orange-500 font-mono">
              {language === "ar" ? "سياق شبكة المعرفة الأكاديمية" : "Knowledge Graph Context"}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-base font-bold">
                {language === "ar" ? "٨٥٪ متصل بمفردات المنهج الدراسي" : "85% Linked to Course Curriculum"}
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
        </motion.div>

        {/* Smart Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`rounded-3xl p-5 border overflow-hidden space-y-2.5 ${
            isDark ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <h2 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "المستخلص الذكي للمحاضرة" : "Synthesis Abstract"}
            </h2>
          </div>

          <div className={`space-y-2 text-xs leading-relaxed ${isDark ? "text-white/70" : "text-slate-600"}`}>
            <p>
              <strong className={isDark ? "text-white font-semibold" : "text-slate-900 font-bold"}>
                {language === "ar" ? "ملخص المحاضرة الرابعة: مقدمة إلى الشبكات العصبية العميقة." : "Summary of Lecture 4: Introduction to Deep Neural Networks."}
              </strong>{" "}
              {language === "ar"
                ? "غطت الجلسة نماذج الخلايا العصبية الاصطناعية، والانتشار الأمامي، ودوال الخسارة وتقليل نسبة الخطأ عبر التدرج."
                : "This session covered artificial neuron models, forward activation propagation, and error minimization via gradient loss."}
            </p>
            <p className={`pt-1 ${isDark ? "text-white/90" : "text-slate-800"}`}>
              <span className="font-bold text-orange-500 font-mono">
                {language === "ar" ? "القاعدة الجوهرية: " : "Key Axiom: "}
              </span>
              {language === "ar"
                ? "تتقارب أوزان الشبكة العصبية عبر التكرار وحساب المشتقات الجزئية بالانتشار العكسي."
                : "Neural weights converge through iterative partial derivative backpropagation across multi-layer topologies."}
            </p>
          </div>
        </motion.div>

        {/* Key Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-1.5 px-1">
            <LinkIcon className="w-3.5 h-3.5 text-orange-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "المفاهيم المحورية" : "Core Concepts"}
            </h3>
          </div>

          <div className="space-y-2">
            {[
              {
                name: language === "ar" ? "الانتشار الخلفي (Backpropagation)" : "Backpropagation",
                link: language === "ar" ? "المحاضرة ٣" : "Lecture 3",
                action: () => showToast("Concept Selected", language === "ar" ? "مرتبط بالتفاضل متعدد المتغيرات وقاعدة السلسلة." : "Backpropagation linked to Multivariable Calculus & Chain Rule.")
              },
              {
                name: language === "ar" ? "الانحدار التدريجي (Gradient Descent)" : "Gradient Descent",
                link: language === "ar" ? "المحاضرة ٢" : "Lecture 2",
                action: () => showToast("Concept Selected", language === "ar" ? "مرتبط بمبادئ التحسين المحدب." : "Gradient Descent linked to Convex Optimization fundamentals.")
              },
              {
                name: language === "ar" ? "دوال التفعيل (Activation Functions)" : "Activation Functions",
                link: language === "ar" ? "المحاضرة ٤" : "Lecture 4",
                action: () => showToast("Concept Selected", language === "ar" ? "مرتبط بالحدود غير الخطية لاتخاذ القرار." : "Activation Functions linked to Non-linear decision boundaries.")
              },
            ].map((concept, idx) => (
              <button
                key={idx}
                onClick={concept.action}
                className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all text-left group ${
                  isDark
                    ? "bg-[#0f0f0f] border-white/10 hover:border-orange-500/50"
                    : "bg-white border-slate-200 hover:border-orange-500 shadow-xs"
                }`}
              >
                <div className="flex items-center gap-2">
                  <ArrowUpRight className="w-3.5 h-3.5 text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <span className="text-xs font-semibold">
                    {concept.name}
                  </span>
                  <span
                    className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                      isDark ? "bg-white/[0.04] text-orange-400 border-white/10" : "bg-orange-50 text-orange-600 border-orange-200"
                    }`}
                  >
                    {concept.link}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 ${language === "ar" ? "rotate-180" : ""} text-slate-400 group-hover:text-orange-500`} />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Potential Exam Questions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-1.5 px-1">
            <HelpCircle className="w-3.5 h-3.5 text-orange-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider">
              {language === "ar" ? "أسئلة وتوقعات الاختبار" : "Exam Prep Questions"}
            </h3>
          </div>

          <div className="space-y-2">
            {questions.map((q, idx) => {
              const isExpanded = expandedQuestion === idx;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border overflow-hidden transition-all ${
                    isDark ? "bg-[#0f0f0f] border-white/10" : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <button
                    onClick={() => setExpandedQuestion(isExpanded ? null : idx)}
                    className={`w-full p-3.5 flex items-start justify-between text-left gap-2 transition-colors ${
                      isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-xs font-medium">
                      <span className="text-orange-500 font-mono font-bold">
                        {language === "ar" ? `س${q.id}: ` : `Q${q.id}: `}
                      </span>
                      {q.q}
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
                        isExpanded ? "rotate-180 text-orange-500" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div
                      className={`px-3.5 pb-3.5 pt-1 border-t text-xs leading-relaxed ${
                        isDark ? "border-white/5 bg-black/40 text-white/70" : "border-slate-100 bg-slate-50 text-slate-600"
                      }`}
                    >
                      <p className="font-bold uppercase tracking-wider text-orange-500 text-[9px] mb-1 font-mono">
                        {language === "ar" ? "الإجابة النموذجية:" : "Model Answer:"}
                      </p>
                      {q.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Floating Action Bar */}
      <div className="fixed bottom-14 left-0 right-0 max-w-md mx-auto px-4 z-30 pointer-events-auto">
        <div
          className={`backdrop-blur-md rounded-2xl p-2 shadow-2xl border grid grid-cols-3 gap-2 ${
            isDark ? "bg-[#0f0f0f]/95 border-white/10" : "bg-white/95 border-slate-200"
          }`}
        >
          <button
            onClick={handleSaveToDrive}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors gap-1 border ${
              isDark ? "bg-white/[0.04] text-white/80 hover:bg-white/[0.08] border-white/5" : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
            }`}
          >
            <Cloud className="w-3.5 h-3.5 text-orange-500" />
            <span>Google Drive</span>
          </button>

          <button
            onClick={handleGenerateFlashcards}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm hover:bg-orange-500 transition-all gap-1"
          >
            <Layers className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{language === "ar" ? "بطاقات ذكية" : "Flashcards"}</span>
          </button>

          <button
            onClick={handleNotebookLM}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors gap-1 border ${
              isDark ? "bg-white/[0.04] text-white/80 hover:bg-white/[0.08] border-white/5" : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>NotebookLM</span>
          </button>
        </div>
      </div>
    </div>
  );
};
