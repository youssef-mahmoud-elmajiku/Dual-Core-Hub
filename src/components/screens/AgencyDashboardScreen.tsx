import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  DollarSign,
  Clock,
  AlertCircle,
  Plus,
  TrendingUp,
  FileText,
  Video,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

export const AgencyDashboardScreen: React.FC = () => {
  const { invoices, addInvoice, navigateTo, theme, language, t } = useApp();
  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  const [newClient, setNewClient] = useState<string>("");
  const [newService, setNewService] = useState<string>("");
  const [newAmount, setNewAmount] = useState<string>("");

  const isDark = theme === "dark" || theme === "code";

  const totalEarnings = invoices
    .filter((i) => i.status === "PAID")
    .reduce((sum, i) => sum + i.amount, 120000);

  const pendingAmount = invoices
    .filter((i) => i.status === "PENDING" || i.status === "SENT")
    .reduce((sum, i) => sum + i.amount, 0);

  const overdueAmount = invoices
    .filter((i) => i.status === "OVERDUE")
    .reduce((sum, i) => sum + i.amount, 0);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient || !newAmount) return;

    addInvoice({
      clientName: newClient,
      serviceDescription: newService || (language === "ar" ? "تطوير برمجيات وتطبيق سحابي" : "Software Development Sprint"),
      amount: parseFloat(newAmount) || 2500,
      status: "SENT",
      date: new Date().toLocaleDateString(language === "ar" ? "ar-EG" : "en-US", { month: "short", day: "numeric", year: "numeric" }),
      dueDate: language === "ar" ? "خلال ١٤ يوماً" : "In 14 Days",
    });

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    setShowInvoiceModal(false);
    setNewClient("");
    setNewService("");
    setNewAmount("");
  };

  return (
    <div
      className={`flex-1 flex flex-col min-h-full overflow-y-auto select-none transition-colors ${
        isDark ? "bg-[#050505] text-[#f5f2ed]" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {/* Top Agency Header */}
      <div
        className={`p-4 pt-3 pb-2.5 flex items-center justify-between sticky top-0 backdrop-blur-md z-10 border-b ${
          isDark ? "bg-[#050505]/95 border-white/10" : "bg-white/95 border-slate-200"
        }`}
      >
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-orange-500 tracking-wider uppercase font-mono">
              {language === "ar" ? "استوديو الماجيكو" : "Elmajiku Code"}
            </span>
          </div>
          <h1 className="text-base font-semibold serif italic mt-0.5">
            {t.agency}
          </h1>
        </div>

        <button
          onClick={() => navigateTo("client_meetings")}
          className={`py-1.5 px-3 rounded-xl border text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
            isDark
              ? "bg-white/[0.05] border-white/10 text-white/80 hover:border-orange-500/40 hover:text-orange-400"
              : "bg-slate-50 border-slate-200 text-slate-700 hover:border-orange-500/40 hover:text-orange-600 shadow-xs"
          }`}
        >
          <Video className="w-3.5 h-3.5 text-orange-500" />
          <span>{t.clientCalls}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-20">
        {/* Metric 1: Total Earnings Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-5 border relative overflow-hidden ${
            isDark
              ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-orange-500 uppercase font-mono">
              {t.agencyRevenue}
            </span>
            <div className="w-8 h-8 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>

          <div className="mt-2">
            <span className="text-3xl font-light font-mono tracking-tight">
              ${totalEarnings.toLocaleString()}
            </span>
            <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-mono mt-1 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{language === "ar" ? "+١٨.٤٪ نمو عن الربع السابق" : "+18.4% from last quarter"}</span>
            </div>
          </div>
        </motion.div>

        {/* Metric 2 & 3: Pending & Overdue */}
        <div className="grid grid-cols-2 gap-3">
          {/* Pending Payments */}
          <div
            className={`rounded-3xl p-4 border flex flex-col justify-between ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
            }`}
          >
            <div className={`flex items-center justify-between mb-2 ${isDark ? "text-white/50" : "text-slate-400"}`}>
              <span className="text-[10px] uppercase font-semibold font-mono">
                {language === "ar" ? "قيد التحصيل" : "Pending"}
              </span>
              <Clock className="w-3.5 h-3.5 text-orange-500" />
            </div>
            <div>
              <span className="text-xl font-mono">
                ${pendingAmount.toLocaleString()}
              </span>
              <p className={`text-[10px] mt-0.5 font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                {language === "ar" ? "٢ فواتير نشطة" : "2 invoices active"}
              </p>
            </div>
          </div>

          {/* Overdue Invoices */}
          <div
            className={`rounded-3xl p-4 border flex flex-col justify-between ${
              isDark
                ? "bg-[#0f0f0f] border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                : "bg-white border-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
            }`}
          >
            <div className={`flex items-center justify-between mb-2 ${isDark ? "text-white/50" : "text-slate-400"}`}>
              <span className="text-[10px] uppercase font-semibold font-mono">
                {language === "ar" ? "متأخرة" : "Overdue"}
              </span>
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <div>
              <span className="text-xl font-mono text-rose-500 font-semibold">
                ${overdueAmount.toLocaleString()}
              </span>
              <p className={`text-[10px] mt-0.5 font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>
                {language === "ar" ? "تم إرسال تذكير" : "1 reminder sent"}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Tools Row: Discovery Lab & Deep Work */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigateTo("client_meetings")}
            className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between text-left group ${
              isDark
                ? "bg-white/[0.02] border-white/10 hover:border-orange-500/40 hover:bg-white/[0.05]"
                : "bg-white border-slate-200 hover:border-orange-500/40 hover:bg-orange-50/30 shadow-xs"
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-orange-500">
                {language === "ar" ? "مركز العملاء" : "Client Hub"}
              </p>
              <p className={`text-[10px] ${isDark ? "text-white/50" : "text-slate-500"}`}>
                {language === "ar" ? "استخراج المهام بالذكاء الاصطناعي" : "Task Extraction AI"}
              </p>
            </div>
            <Sparkles className="w-4 h-4 text-orange-500 group-hover:rotate-12 transition-transform shrink-0" />
          </button>

          <button
            onClick={() => navigateTo("deep_work_timer")}
            className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between text-left group ${
              isDark
                ? "bg-white/[0.02] border-white/10 hover:border-orange-500/40 hover:bg-white/[0.05]"
                : "bg-white border-slate-200 hover:border-orange-500/40 hover:bg-orange-50/30 shadow-xs"
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-orange-500">
                {t.deepWorkHub}
              </p>
              <p className={`text-[10px] ${isDark ? "text-white/50" : "text-slate-500"}`}>
                {language === "ar" ? "أصوات تركيز وعزل مشتتات" : "Focus Soundscapes"}
              </p>
            </div>
            <Clock className="w-4 h-4 text-orange-500 group-hover:scale-110 transition-transform shrink-0" />
          </button>
        </div>

        {/* Recent Transactions List */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-white/70" : "text-slate-700"}`}>
              {language === "ar" ? "الفواتير الأخيرة" : "Recent Invoices"}
            </h2>
            <button
              onClick={() => setShowInvoiceModal(true)}
              className="text-[10px] font-bold uppercase tracking-wider text-orange-500 hover:text-orange-600 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.createInvoice}</span>
            </button>
          </div>

          <div className="space-y-2">
            {invoices.map((inv) => (
              <div
                key={inv.id}
                className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                  isDark
                    ? "bg-[#0f0f0f] border-white/10 hover:border-orange-500/30 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                    : "bg-white border-slate-200 hover:border-orange-500/40 shadow-xs"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center text-orange-500 ${
                      isDark ? "bg-white/[0.04] border-white/10" : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold">{inv.clientName}</h3>
                    <p className={`text-[10px] ${isDark ? "text-white/50" : "text-slate-500"}`}>{inv.serviceDescription}</p>
                    <span className={`text-[9px] font-mono ${isDark ? "text-white/40" : "text-slate-400"}`}>{inv.date}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-bold">
                    ${inv.amount.toLocaleString()}
                  </span>
                  <div className="mt-1">
                    <span
                      className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono ${
                        inv.status === "PAID"
                          ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                          : inv.status === "PENDING"
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                          : inv.status === "OVERDUE"
                          ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Invoice Modal */}
      {showInvoiceModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`rounded-3xl p-5 border w-full max-w-sm space-y-4 shadow-2xl ${
              isDark ? "bg-[#0f0f0f] border-white/10 text-[#f5f2ed]" : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div>
              <span className="text-[10px] uppercase font-bold text-orange-500 font-mono">
                {language === "ar" ? "الفوترة المالية" : "Billing"}
              </span>
              <h2 className="text-sm font-semibold mt-0.5">
                {language === "ar" ? "إصدار فاتورة جديدة للعميل" : "New Client Invoice"}
              </h2>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3">
              <div>
                <label className={`text-[10px] uppercase font-medium ${isDark ? "text-white/60" : "text-slate-600"}`}>
                  {language === "ar" ? "اسم العميل / الشركة" : "Client Name"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={language === "ar" ? "مثال: ستوديو أكمي للتصميم" : "e.g. Acme Studio"}
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  className={`w-full mt-1 p-2.5 border rounded-xl text-xs focus:outline-none focus:border-orange-500 ${
                    isDark
                      ? "bg-white/[0.03] border-white/10 text-white placeholder-white/20"
                      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>

              <div>
                <label className={`text-[10px] uppercase font-medium ${isDark ? "text-white/60" : "text-slate-600"}`}>
                  {language === "ar" ? "وصف الخدمة أو العقد" : "Service Description"}
                </label>
                <input
                  type="text"
                  placeholder={language === "ar" ? "مثال: تطوير تطبيق سحابي متكامل" : "e.g. Full-Stack Web Development"}
                  value={newService}
                  onChange={(e) => setNewService(e.target.value)}
                  className={`w-full mt-1 p-2.5 border rounded-xl text-xs focus:outline-none focus:border-orange-500 ${
                    isDark
                      ? "bg-white/[0.03] border-white/10 text-white placeholder-white/20"
                      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>

              <div>
                <label className={`text-[10px] uppercase font-medium ${isDark ? "text-white/60" : "text-slate-600"}`}>
                  {language === "ar" ? "المبلغ بالدولار ($ USD)" : "Amount ($ USD)"}
                </label>
                <input
                  type="number"
                  required
                  placeholder="3500"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  className={`w-full mt-1 p-2.5 border rounded-xl text-xs focus:outline-none focus:border-orange-500 font-mono ${
                    isDark
                      ? "bg-white/[0.03] border-white/10 text-white placeholder-white/20"
                      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className={`flex-1 py-2.5 text-xs font-bold uppercase rounded-xl transition-colors ${
                    isDark ? "bg-white/5 hover:bg-white/10 text-white/70" : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-orange-600 hover:bg-orange-500 text-xs font-bold uppercase text-white rounded-xl transition-all shadow-md shadow-orange-600/30"
                >
                  {t.createInvoice}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
