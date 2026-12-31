"use client";

import React, { useState } from "react";
import { Calendar, Printer, BarChart3, Loader2 } from "lucide-react";
import {
  formatBanglaNumber,
  formatBanglaCurrency,
  formatMonthBn,
} from "@/lib/financeLateFee";

const REPORT_TABS = [
  { id: "monthly", label: "মাসিক (Monthly)" },
  { id: "yearly", label: "বাৎসরিক (Yearly)" },
];

const PAYMENT_METHOD_BN = {
  Cash: "নগদ",
  Bank: "ব্যাংক",
  Cheque: "চেক",
  Bkash: "বিকাশ",
  bKash: "বিকাশ",
  Nagad: "নগদ (মোবাইল)",
  "Mobile Banking": "মোবাইল ব্যাংকিং",
};

export default function StudentFinanceReports({
  profile,
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  reportLoading,
  onSelectPaidVoucher,
}) {
  const [activeTab, setActiveTab] = useState("monthly");

  const student = profile?.student;
  const reports = profile?.reports || {};
  const monthly = reports.monthly || {};
  const yearly = reports.yearly || {};

  if (!profile || !student) return null;

  const activeReport = activeTab === "yearly" ? yearly : monthly;
  const transactions = Array.isArray(activeReport.transactions)
    ? activeReport.transactions
    : [];
  const availableYears =
    Array.isArray(yearly.availableYears) && yearly.availableYears.length > 0
      ? yearly.availableYears
      : [reportYear];

  const activePeriodBadge =
    activeTab === "yearly"
      ? `বাৎসরিক রিপোর্ট — ${formatBanglaNumber(yearly.year || reportYear)}`
      : `মাসিক রিপোর্ট — ${monthly.monthLabelBn || formatMonthBn(reportMonth)}`;

  return (
    <section className="bg-surface-card rounded-3xl border border-border-soft/50 shadow-xs p-5 sm:p-6 space-y-4 print:rounded-xl print:p-3.5 print:border-slate-300 print:shadow-none">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-soft/40 pb-3.5 print:border-slate-300 print:pb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-surface-tint text-primary flex items-center justify-center border border-border-soft/50 print:hidden">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-primary">
              সময়ভিত্তিক আর্থিক রিপোর্ট
            </h2>
            <p className="text-[11px] text-text-muted print:hidden">
              মাসিক অথবা বাৎসরিক সময়সীমা অনুযায়ী শিক্ষার্থীর লেনদেন বিবরণী
            </p>
          </div>
        </div>

        {/* Print-Only Active Period Label */}
        <span className="hidden print:inline-block text-xs font-bold text-slate-700">
          {activePeriodBadge}
        </span>

        {/* Interactive Tabs (Hidden in Print) */}
        <div className="flex bg-surface-subtle p-1 rounded-xl border border-border-soft/40 print:hidden self-start sm:self-auto">
          {REPORT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-primary text-white shadow-xs"
                  : "text-text-muted hover:text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Period Filter Picker (Hidden in Print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-subtle p-3 rounded-2xl border border-border-soft/40 print:hidden">
        {activeTab === "monthly" ? (
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-bold text-primary inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-accent" />
              মাস নির্বাচন করুন:
            </span>
            <input
              type="month"
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-border-soft bg-white text-text-body font-bold text-xs"
            />
            <span className="text-text-muted font-semibold">
              ({monthly.monthLabelBn || formatMonthBn(reportMonth)})
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-bold text-primary inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-accent" />
              বছর নির্বাচন করুন:
            </span>
            <select
              value={reportYear}
              onChange={(e) => setReportYear(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-border-soft bg-white text-text-body font-bold text-xs cursor-pointer"
            >
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {formatBanglaNumber(yr)}
                </option>
              ))}
            </select>
          </div>
        )}

        {reportLoading && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            রিপোর্ট হালনাগাদ হচ্ছে...
          </span>
        )}
      </div>

      {/* Period Transactions Table */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <h3 className="font-black text-primary">
            {activePeriodBadge} — লেনদেন তালিকা ({formatBanglaNumber(transactions.length)} টি)
          </h3>
          <span className="text-[11px] font-bold text-text-muted">
            মোট পরিশোধ:{" "}
            <strong className="text-emerald-700">
              ৳ {formatBanglaCurrency(activeReport.totalPaid || 0)}
            </strong>
            {activeReport.totalDiscount > 0
              ? ` • ছাড়: ৳ ${formatBanglaCurrency(activeReport.totalDiscount)}`
              : ""}
            {activeReport.totalDue > 0
              ? ` • বকেয়া: ৳ ${formatBanglaCurrency(activeReport.totalDue)}`
              : ""}
          </span>
        </div>

        {transactions.length === 0 ? (
          <div className="p-5 text-center rounded-2xl border border-dashed border-border-soft text-xs text-text-muted print:border-slate-300">
            এই সময়সীমায় শিক্ষার্থীর কোনো পরিশোধিত লেনদেন পাওয়া যায়নি।
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-border-soft/50 print:rounded-lg print:border-slate-300 print:overflow-visible">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-surface-tint/60 text-primary font-bold border-b border-border-soft/40 print:bg-slate-100 print:border-slate-300">
                  <th className="py-2.5 px-3">রসিদ নং</th>
                  <th className="py-2.5 px-3">তারিখ</th>
                  <th className="py-2.5 px-3">খাত / বিবরণ</th>
                  <th className="py-2.5 px-3">মাধ্যম</th>
                  <th className="py-2.5 px-3 text-right">ছাড় (৳)</th>
                  <th className="py-2.5 px-3 text-right">পরিমাণ (৳)</th>
                  <th className="py-2.5 px-3 text-center print:hidden">রসিদ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 print:divide-slate-200">
                {transactions.map((tx) => (
                  <tr
                    key={String(tx._id || tx.receiptNo)}
                    className="hover:bg-surface-subtle transition-colors break-inside-avoid"
                  >
                    <td className="py-2.5 px-3 font-mono font-bold text-primary whitespace-nowrap">
                      {tx.receiptNo}
                    </td>
                    <td className="py-2.5 px-3 text-text-muted whitespace-nowrap">
                      {formatBanglaNumber(tx.date || "—")}
                    </td>
                    <td className="py-2.5 px-3 text-text-body max-w-xs truncate print:whitespace-normal">
                      {tx.purpose || "ফি জমা"}
                    </td>
                    <td className="py-2.5 px-3 text-text-muted whitespace-nowrap">
                      {PAYMENT_METHOD_BN[tx.paymentMethod] ||
                        tx.paymentMethod ||
                        "নগদ"}
                    </td>
                    <td className="py-2.5 px-3 text-right text-text-muted whitespace-nowrap">
                      ৳ {formatBanglaCurrency(tx.discount || 0)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-black text-emerald-700 whitespace-nowrap">
                      ৳ {formatBanglaCurrency(tx.totalIncome || 0)}
                    </td>
                    <td className="py-2.5 px-3 text-center print:hidden">
                      <button
                        type="button"
                        onClick={() => onSelectPaidVoucher(tx)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-tint hover:bg-primary hover:text-white text-primary text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        <Printer className="w-3 h-3" />
                        <span>দেখুন</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-surface-subtle font-black text-primary border-t border-border-soft/60 print:bg-slate-50 print:border-slate-300">
                  <td colSpan={4} className="py-2.5 px-3 text-right">
                    মোট ({formatBanglaNumber(transactions.length)} টি রসিদ):
                  </td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    ৳ {formatBanglaCurrency(activeReport.totalDiscount || 0)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-emerald-700 whitespace-nowrap">
                    ৳ {formatBanglaCurrency(activeReport.totalPaid || 0)}
                  </td>
                  <td className="print:hidden" />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
