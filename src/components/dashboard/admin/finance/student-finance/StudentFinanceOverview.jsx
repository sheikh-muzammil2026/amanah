"use client";

import React from "react";
import {
  User,
  Phone,
  GraduationCap,
  Calendar,
  Wallet,
  CheckCircle2,
  AlertCircle,
  Percent,
  Clock,
  ArrowUpRight,
  Printer,
  BadgeCheck,
} from "lucide-react";
import {
  formatBanglaNumber,
  formatBanglaCurrency,
} from "@/lib/financeLateFee";

const YEARLY_STATUS_BADGE = {
  paid: { label: "পরিশোধিত", cls: "bg-emerald-50 text-emerald-700" },
  partial: { label: "আংশিক", cls: "bg-amber-50 text-amber-800" },
  due: { label: "বকেয়া", cls: "bg-rose-50 text-rose-700" },
  advance: { label: "অগ্রিম", cls: "bg-sky-50 text-sky-700" },
  not_billed: { label: "বিল হয়নি", cls: "bg-slate-100 text-slate-600" },
  upcoming: { label: "আসন্ন", cls: "bg-slate-50 text-slate-400" },
};

export default function StudentFinanceOverview({
  profile,
  onOpenDueVoucherModal,
}) {
  if (!profile || !profile.student) return null;

  const {
    student,
    rates = {},
    summary = {},
    activeSessionYear = "",
    printableDueVoucher = null,
    reports = {},
  } = profile;

  const yearly = reports.yearly || {};
  const monthlyBreakdown = Array.isArray(yearly.monthlyBreakdown)
    ? yearly.monthlyBreakdown
    : [];
  const statementYear = yearly.year || activeSessionYear;

  const hasDue = Number(summary.netPayable || 0) > 0;
  const totalPayable = Number(summary.totalExpected || 0);
  const totalPaid = Number(summary.totalPaid || 0);
  const totalDue = Number(summary.netPayable || 0);
  const totalDiscount = Number(summary.totalDiscountGiven || 0);
  const feeWaiver = Number(summary.feeOverrideWaiver || 0);
  const currentLateFee = Number(summary.currentLateFee ?? summary.lateFee ?? 0);
  const totalLateFeePaid = Number(summary.totalLateFeePaid || 0);
  const advanceAmount = Number(summary.advanceAmount || 0);

  const contactNumber =
    student.fatherMobile || student.guardianMobile || student.motherMobile || "";

  return (
    <div className="space-y-5">
      {/* Student Basic Info Card */}
      <section className="bg-surface-card rounded-3xl border border-border-soft/50 shadow-xs p-5 sm:p-6 print:rounded-xl print:p-3.5 print:border-slate-300 print:shadow-none print-section-avoid">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            {student.photo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={student.photo}
                alt={student.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-border-soft shadow-xs shrink-0 print:w-12 print:h-12"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-surface-tint border-2 border-border-soft flex items-center justify-center text-primary shrink-0 print:w-12 print:h-12">
                <User className="w-8 h-8 print:w-6 print:h-6" />
              </div>
            )}

            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-primary print:text-base">
                  {student.name}
                </h2>
                {student.nameEn && (
                  <span className="text-xs font-semibold text-text-muted">
                    ({student.nameEn})
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    hasDue
                      ? "bg-rose-50 text-rose-700 border-rose-200"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}
                >
                  {hasDue ? (
                    <>
                      <AlertCircle className="w-3 h-3" />
                      বকেয়া আছে
                    </>
                  ) : (
                    <>
                      <BadgeCheck className="w-3 h-3" />
                      সম্পূর্ণ পরিশোধিত
                    </>
                  )}
                </span>
                {student.feeCategory && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-surface-tint text-primary border border-border-soft/50">
                    {student.feeCategory}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted print:text-[11px]">
                <span className="font-bold text-text-body">
                  আইডি:{" "}
                  <span className="font-mono text-primary">
                    {formatBanglaNumber(student.studentId)}
                  </span>
                </span>
                {student.roll && (
                  <span>
                    রোল:{" "}
                    <strong className="text-text-body">
                      {formatBanglaNumber(student.roll)}
                    </strong>
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-accent" />
                  {student.department || student.className}
                  {student.batch && student.batch !== "—"
                    ? ` (${student.batch})`
                    : ""}
                </span>
                {student.yearLevel && <span>বর্ষ: {student.yearLevel}</span>}
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  সেশন: {formatBanglaNumber(student.sessionYear || activeSessionYear)}
                </span>
                <span>ধরন: {student.residentialType || "অনাবাসিক"}</span>
              </div>

              {(student.fatherName || contactNumber) && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted pt-0.5 print:text-[11px]">
                  {student.fatherName && (
                    <span>পিতা/অভিভাবক: {student.fatherName}</span>
                  )}
                  {contactNumber && (
                    <span className="inline-flex items-center gap-1 font-semibold text-text-body">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      {formatBanglaNumber(contactNumber)}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="px-3.5 py-2 rounded-2xl bg-surface-subtle border border-border-soft/50 text-right print:rounded-lg print:border-slate-300">
              <p className="text-[10px] font-bold text-text-muted">
                মাসিক নির্ধারিত ফি
              </p>
              <p className="text-sm font-black text-primary">
                ৳ {formatBanglaCurrency(rates.expectedMonthlyTotal || 0)}
              </p>
              <p className="text-[10px] text-text-muted">
                টিউশন ৳{formatBanglaCurrency(rates.monthlyTuition || 0)}
                {rates.monthlyBoarding > 0
                  ? ` + বোর্ডিং ৳${formatBanglaCurrency(rates.monthlyBoarding)}`
                  : ""}
              </p>
            </div>

            {hasDue && printableDueVoucher && (
              <button
                type="button"
                onClick={() => onOpenDueVoucherModal(printableDueVoucher)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer print:hidden"
              >
                <Printer className="w-4 h-4" />
                <span>বকেয়া ভাউচার দেখুন/প্রিন্ট</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Overall Financial Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 print:grid-cols-6 print:gap-2 print-section-avoid">
        {/* Total Payable */}
        <div className="bg-surface-card p-3.5 rounded-2xl border border-border-soft/50 shadow-xs print:rounded-lg print:p-2 print:border-slate-300 print:shadow-none">
          <div className="flex items-center justify-between text-[11px] font-bold text-text-muted print:text-[9.5px]">
            <span>মোট প্রদেয়</span>
            <Wallet className="w-3.5 h-3.5 text-primary print:hidden" />
          </div>
          <p className="text-lg sm:text-xl font-black text-primary mt-1 print:text-sm">
            ৳ {formatBanglaCurrency(totalPayable)}
          </p>
          <p className="text-[10px] text-text-muted mt-0.5 print:text-[8.5px]">
            সেশন {formatBanglaNumber(activeSessionYear)}
          </p>
        </div>

        {/* Total Paid */}
        <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200 shadow-xs print:rounded-lg print:p-2 print:shadow-none">
          <div className="flex items-center justify-between text-[11px] font-bold text-emerald-800 print:text-[9.5px]">
            <span>মোট পরিশোধ</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 print:hidden" />
          </div>
          <p className="text-lg sm:text-xl font-black text-emerald-700 mt-1 print:text-sm">
            ৳ {formatBanglaCurrency(totalPaid)}
          </p>
          <p className="text-[10px] text-emerald-800/80 mt-0.5 print:text-[8.5px]">
            রসিদ: {formatBanglaNumber(summary.totalPaidVouchers || 0)} টি
          </p>
        </div>

        {/* Total Due */}
        <div
          className={`p-3.5 rounded-2xl border shadow-xs print:rounded-lg print:p-2 print:shadow-none ${
            hasDue
              ? "bg-rose-50/80 border-rose-200"
              : "bg-surface-card border-border-soft/50 print:border-slate-300"
          }`}
        >
          <div
            className={`flex items-center justify-between text-[11px] font-bold print:text-[9.5px] ${
              hasDue ? "text-rose-800" : "text-text-muted"
            }`}
          >
            <span>মোট বকেয়া</span>
            <AlertCircle
              className={`w-3.5 h-3.5 print:hidden ${hasDue ? "text-rose-600" : "text-emerald-600"}`}
            />
          </div>
          <p
            className={`text-lg sm:text-xl font-black mt-1 print:text-sm ${
              hasDue ? "text-rose-600" : "text-emerald-700"
            }`}
          >
            ৳ {formatBanglaCurrency(totalDue)}
          </p>
          <p className="text-[10px] text-text-muted mt-0.5 print:text-[8.5px]">
            {hasDue
              ? `বকেয়া মাস: ${formatBanglaNumber(summary.dueMonthsCount || 0)} টি`
              : "কোনো বকেয়া নেই"}
          </p>
        </div>

        {/* Discounts & Waivers */}
        <div className="bg-surface-card p-3.5 rounded-2xl border border-border-soft/50 shadow-xs print:rounded-lg print:p-2 print:border-slate-300 print:shadow-none">
          <div className="flex items-center justify-between text-[11px] font-bold text-text-muted print:text-[9.5px]">
            <span>ছাড় / ডিসকাউন্ট</span>
            <Percent className="w-3.5 h-3.5 text-accent print:hidden" />
          </div>
          <p className="text-lg sm:text-xl font-black text-text-body mt-1 print:text-sm">
            ৳ {formatBanglaCurrency(totalDiscount + feeWaiver)}
          </p>
          <p className="text-[10px] text-text-muted mt-0.5 print:text-[8.5px]">
            রসিদ ৳{formatBanglaCurrency(summary.paidReceiptDiscounts || 0)}
            {feeWaiver > 0 ? ` • মওকুফ ৳${formatBanglaCurrency(feeWaiver)}` : ""}
          </p>
        </div>

        {/* Late Fee */}
        <div className="bg-surface-card p-3.5 rounded-2xl border border-border-soft/50 shadow-xs print:rounded-lg print:p-2 print:border-slate-300 print:shadow-none">
          <div className="flex items-center justify-between text-[11px] font-bold text-text-muted print:text-[9.5px]">
            <span>বিলম্ব ফি</span>
            <Clock className="w-3.5 h-3.5 text-amber-600 print:hidden" />
          </div>
          <p className="text-lg sm:text-xl font-black text-amber-700 mt-1 print:text-sm">
            ৳ {formatBanglaCurrency(currentLateFee)}
          </p>
          <p className="text-[10px] text-text-muted mt-0.5 print:text-[8.5px]">
            আদায়: ৳{formatBanglaCurrency(totalLateFeePaid)}
          </p>
        </div>

        {/* Advance */}
        <div className="bg-surface-card p-3.5 rounded-2xl border border-border-soft/50 shadow-xs print:rounded-lg print:p-2 print:border-slate-300 print:shadow-none">
          <div className="flex items-center justify-between text-[11px] font-bold text-text-muted print:text-[9.5px]">
            <span>অগ্রিম জমা</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-sky-600 print:hidden" />
          </div>
          <p className="text-lg sm:text-xl font-black text-sky-700 mt-1 print:text-sm">
            ৳ {formatBanglaCurrency(advanceAmount)}
          </p>
          <p className="text-[10px] text-text-muted mt-0.5 print:text-[8.5px]">
            অগ্রিম বা অতিরিক্ত
          </p>
        </div>
      </div>

      {/* Section 1: Yearly Month-by-Month Financial Statement */}
      {monthlyBreakdown.length > 0 && (
        <section className="bg-surface-card rounded-3xl border border-border-soft/50 shadow-xs p-5 sm:p-6 space-y-3 print:rounded-xl print:p-3.5 print:border-slate-300 print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm sm:text-base font-black text-primary">
              {formatBanglaNumber(statementYear)} সালের মাসভিত্তিক আর্থিক বিবরণী
            </h3>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-surface-subtle border border-border-soft/40 text-text-body print:border-slate-300">
              সেশন ফি: নির্ধারিত ৳
              {formatBanglaCurrency(summary.sessionFeeExpected || 0)} • জমা ৳
              {formatBanglaCurrency(summary.sessionFeePaid || 0)} • বকেয়া{" "}
              <span
                className={
                  summary.sessionFeeDue > 0
                    ? "text-rose-600"
                    : "text-emerald-700"
                }
              >
                ৳{formatBanglaCurrency(summary.sessionFeeDue || 0)}
              </span>
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border-soft/50 print:rounded-lg print:border-slate-300 print:overflow-visible">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-surface-tint/60 text-primary font-bold border-b border-border-soft/40 print:bg-slate-100 print:border-slate-300">
                  <th className="py-2.5 px-3">মাস</th>
                  <th className="py-2.5 px-3 text-right">নির্ধারিত (৳)</th>
                  <th className="py-2.5 px-3 text-right">পরিশোধ (৳)</th>
                  <th className="py-2.5 px-3 text-right">বকেয়া (৳)</th>
                  <th className="py-2.5 px-3 text-right">ছাড় (৳)</th>
                  <th className="py-2.5 px-3 text-center">রসিদ</th>
                  <th className="py-2.5 px-3 text-center">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 print:divide-slate-200">
                {monthlyBreakdown.map((row) => {
                  const st =
                    YEARLY_STATUS_BADGE[row.status] ||
                    YEARLY_STATUS_BADGE.not_billed;
                  return (
                    <tr
                      key={row.month}
                      className="hover:bg-surface-subtle transition-colors break-inside-avoid"
                    >
                      <td className="py-2.5 px-3 font-bold text-text-body whitespace-nowrap">
                        {row.labelBn}
                      </td>
                      <td className="py-2.5 px-3 text-right text-text-muted">
                        ৳ {formatBanglaCurrency(row.expected)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-black text-emerald-700">
                        ৳ {formatBanglaCurrency(row.paid)}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-bold ${
                          row.due > 0 ? "text-rose-600" : "text-text-muted"
                        }`}
                      >
                        ৳ {formatBanglaCurrency(row.due)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-text-muted">
                        ৳ {formatBanglaCurrency(row.discount)}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        {formatBanglaNumber(row.voucherCount)}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.cls}`}
                        >
                          {st.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
