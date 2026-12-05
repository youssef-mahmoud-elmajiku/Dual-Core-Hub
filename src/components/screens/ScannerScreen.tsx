import React, { useState, useRef } from "react";
import { useApp } from "../../context/AppContext";
import {
  X,
  Sparkles,
  ChevronRight,
  Upload,
  Brain,
  Loader2,
} from "lucide-react";
import confetti from "canvas-confetti";

export const ScannerScreen: React.FC = () => {
  const { goBack, navigateTo, showToast, theme, language, t } = useApp();
  const [selectedPage, setSelectedPage] = useState<number>(1);
  const [isAuto, setIsAuto] = useState<boolean>(true);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isDark = theme === "dark" || theme === "code";

  const detectedTags = language === "ar" ? [
    { id: 1, type: "رسم بياني", text: "شجرة ثنائية Binary Tree", top: "25%", left: "60%" },
    { id: 2, type: "خوارزمية", text: "خوارزمية ديكسترا Dijkstra", top: "45%", left: "35%" },
    { id: 3, type: "تاريخ", text: "٢٤ أكتوبر", top: "55%", left: "10%" },
    { id: 4, type: "المادة", text: "علوم الحاسوب", top: "68%", left: "48%" },
  ] : [
    { id: 1, type: "Diagram", text: "Binary Tree", top: "25%", left: "60%" },
    { id: 2, type: "Text", text: "Dijkstra's Algorithm", top: "45%", left: "35%" },
    { id: 3, type: "Date", text: "Oct 24", top: "55%", left: "10%" },
    { id: 4, type: "Subject", text: "Computer Science", top: "68%", left: "48%" },
  ];

  const handleAnalyzeWithGemini = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/gemini/analyze-scanner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseName: "Computer Science - Data Structures & Algorithms",
          contextNote: "Whiteboard snapshot from Lecture 8 covering Graph Traversals & Dijkstra",
        }),
      });

      await response.json();
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      showToast(
        language === "ar" ? "اكتمل تحليل الذكاء الاصطناعي" : "Gemini Analysis Complete",
        language === "ar" ? "تم استخراج التلخيص وتوليد البطاقات للمحاضرة!" : "Lecture synthesis & exam prep generated!",
        "success"
      );
      navigateTo("smart_summary");
    } catch (error) {
      console.error(error);
      navigateTo("smart_summary");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSnap = () => {
    showToast(
      language === "ar" ? "تم التقاط الصورة" : "Photo Captured",
      language === "ar" ? `تم حفظ لقطة السبورة/المحاضرة #${selectedPage + 1}` : `Lecture slide snapshot #${selectedPage + 1} added!`,
      "info"
    );
    setSelectedPage((prev) => (prev % 3) + 1);
  };

  return (
    <div
      className={`flex-1 flex flex-col min-h-full justify-between relative overflow-hidden select-none transition-colors ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-slate-900 text-white"
      }`}
    >
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={() => {
          showToast(
            language === "ar" ? "تم تحميل الصورة" : "Image Uploaded",
            language === "ar" ? "تم استيراد صورة المحاضرة بنجاح." : "Custom lecture notes imported successfully.",
            "success"
          );
        }}
      />

      {/* Top Controls Bar */}
      <div className="px-4 pt-3 pb-2.5 flex items-center justify-between z-20 bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={goBack}
          className="w-9 h-9 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="font-semibold text-sm text-white">
          {t.scannerTitle}
        </span>

        <button
          onClick={() => setIsAuto(!isAuto)}
          className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full backdrop-blur-md transition-all ${
            isAuto
              ? "bg-orange-600/30 text-orange-400 border border-orange-500/50"
              : "bg-white/10 text-white/60 border border-white/20"
          }`}
        >
          <Sparkles className="w-3 h-3" />
          <span>{language === "ar" ? "تلقائي" : "Auto"}</span>
        </button>
      </div>

      {/* Camera HUD Viewfinder Frame */}
      <div className="relative flex-1 flex items-center justify-center p-4">
        {/* Background Simulated Whiteboard Camera Stream */}
        <div className="absolute inset-4 rounded-3xl overflow-hidden bg-[#0f0f0f] border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80"
            alt="Whiteboard lecture"
            className="w-full h-full object-cover opacity-35 filter contrast-125 grayscale"
          />

          {/* Animated Scanning Grid Laser */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/15 to-transparent animate-pulse" />
        </div>

        {/* Futuristic Scanner HUD Bounding Box */}
        <div className="relative w-full max-w-xs h-72 rounded-3xl border border-orange-500/60 shadow-[0_0_30px_rgba(242,125,38,0.25)] p-4 flex flex-col justify-between backdrop-blur-xs">
          {/* Top Label */}
          <div className="text-center">
            <span className="text-[10px] font-bold text-orange-400 tracking-widest uppercase font-mono">
              AI_OCR_SCANNER_V2
            </span>
          </div>

          {/* Corner Tech Brackets */}
          <div className="absolute -top-1.5 -left-1.5 w-6 h-6 border-t-2 border-l-2 border-orange-400 rounded-tl-lg" />
          <div className="absolute -top-1.5 -right-1.5 w-6 h-6 border-t-2 border-r-2 border-orange-400 rounded-tr-lg" />
          <div className="absolute -bottom-1.5 -left-1.5 w-6 h-6 border-b-2 border-l-2 border-orange-400 rounded-bl-lg" />
          <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 border-b-2 border-r-2 border-orange-400 rounded-br-lg" />

          {/* Floating AI HUD Tags */}
          {detectedTags.map((tag) => (
            <div
              key={tag.id}
              style={{ top: tag.top, left: tag.left }}
              className="absolute z-10 bg-black/90 border border-orange-500/50 text-orange-400 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-lg flex items-center gap-1 animate-bounce"
            >
              <span className="text-white/60 font-medium">{tag.type}:</span>
              <span>{tag.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Control Sheet */}
      <div
        className={`border-t rounded-t-3xl p-4 space-y-4 backdrop-blur-xl z-20 ${
          isDark ? "bg-[#0f0f0f] border-white/10 text-white" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Page Thumbnails */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setSelectedPage(page)}
                className={`flex flex-col items-center gap-1 p-1 rounded-xl transition-all ${
                  selectedPage === page
                    ? "ring-2 ring-orange-500 bg-orange-500/10"
                    : "opacity-40 hover:opacity-100"
                }`}
              >
                <div className={`w-12 h-14 rounded-lg border overflow-hidden flex items-center justify-center ${isDark ? "bg-black/60 border-white/10" : "bg-slate-100 border-slate-200"}`}>
                  <div className={`w-8 h-10 border rounded-xs flex flex-col p-1 gap-1 ${isDark ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"}`}>
                    <div className="w-full h-1 bg-orange-400 rounded-full" />
                    <div className={`w-3/4 h-1 rounded-full ${isDark ? "bg-white/20" : "bg-slate-300"}`} />
                    <div className={`w-1/2 h-1 rounded-full ${isDark ? "bg-white/20" : "bg-slate-300"}`} />
                  </div>
                </div>
                <span className={`text-[10px] font-mono ${isDark ? "text-white/60" : "text-slate-500"}`}>
                  {language === "ar" ? `ص ${page}` : `P.${page}`}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity"
          >
            <div className={`w-12 h-14 rounded-lg border border-dashed flex items-center justify-center ${isDark ? "bg-white/[0.02] border-white/20 text-white/50" : "bg-slate-50 border-slate-300 text-slate-500"}`}>
              <Upload className="w-4 h-4" />
            </div>
            <span className={`text-[10px] font-mono ${isDark ? "text-white/50" : "text-slate-500"}`}>
              {language === "ar" ? "رفع" : "Upload"}
            </span>
          </button>
        </div>

        {/* Main Action Bar: Gemini Analyze + Snap Button */}
        <div className="flex items-center gap-3 pt-1">
          {/* Analyze with Gemini Button */}
          <button
            onClick={handleAnalyzeWithGemini}
            disabled={isAnalyzing}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-orange-600/30 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{language === "ar" ? "جارٍ التحليل والتلخيص..." : "Synthesizing..."}</span>
              </>
            ) : (
              <>
                <Brain className="w-4 h-4" />
                <span>{language === "ar" ? "تحليل وتلخيص بـ Gemini" : "Analyze with Gemini"}</span>
              </>
            )}
          </button>

          {/* Snap Button */}
          <button
            onClick={handleSnap}
            className="flex flex-col items-center justify-center group"
          >
            <div className="w-12 h-12 rounded-full bg-white border-4 border-orange-500/30 shadow-md group-hover:scale-105 active:scale-95 transition-all flex items-center justify-center" />
            <span className={`text-[9px] font-mono mt-1 ${isDark ? "text-white/40" : "text-slate-400"}`}>
              {language === "ar" ? "التقاط" : "SNAP"}
            </span>
          </button>
        </div>

        {/* Contextual Link Drawer */}
        <div
          onClick={() => navigateTo("academic_hub")}
          className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
            isDark ? "bg-white/[0.02] hover:bg-white/[0.04] border-white/5" : "bg-slate-50 hover:bg-slate-100 border-slate-200"
          }`}
        >
          <div>
            <p className="text-[9px] font-bold tracking-wider text-orange-500 uppercase font-mono">
              {language === "ar" ? "الربط التلقائي بالمادة" : "Contextual Association"}
            </p>
            <p className={`text-xs mt-0.5 ${isDark ? "text-white/80" : "text-slate-700"}`}>
              {language === "ar" ? "CS301: نظرية الخوارزميات المتقدمة" : "CS301: Advanced Graph Theory"}
            </p>
          </div>
          <ChevronRight className={`w-4 h-4 ${language === "ar" ? "rotate-180 text-slate-400" : "text-slate-400"}`} />
        </div>
      </div>
    </div>
  );
};
