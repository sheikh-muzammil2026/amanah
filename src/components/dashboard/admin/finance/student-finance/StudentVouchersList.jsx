"use client";

import React, { useMemo, useState } from "react";
import {
  Receipt,
  Printer,
  Eye,
  FileWarning,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import {
  formatBanglaNumber,
  formatBanglaCurrency,
} from "@/lib/financeLateFee";

const PAYMENT_METHOD_BN = {
  Cash: "নগদ",
  Bank: "ব্যাংক",
  Cheque: "চেক",
  Bkash: "বিকাশ",
  bKash: "বিকাশ",
  Nagad: "নগদ (মোবাইল)",
  "Mobile Banking": "মোবাইল ব্যাংকিং",
};

const VOUCHER_STATUS_BADGE = {
  approved: {
    label: "অনুমোদিত / পরিশোধিত",
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },
  pending: {
    label: "পেন্ডিং",
    cls: "bg-amber-50 text-amber-800 border-amber-200",
    icon: Clock,
  },
  rejected: {
    label: "বাতিল",
    cls: "bg-[var(--as-sand)] text-[var(--as-ink2)] border-[var(--as-line)]",
    icon: XCircle,
  },
  unpaid: {
    label: "বকেয়া (Unpaid)",
    cls: "bg-rose-50 text-rose-700 border-rose-200",
    icon: FileWarning,
  },
  collected: {
    label: "আদায়কৃত",
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },
  superseded: {
    label: "হালনাগাদকৃত",
    cls: "bg-[var(--as-sand)] text-[var(--as-ink2)] border-[var(--as-line)]",
    icon: Clock,
  },
};

export default function StudentVouchersList({
  profile,
  onSelectPaidVoucher,
  onSelectDueVoucher,
}) {
  const [filterType, setFilterType] = useState("all"); // all | paid | due

  const paidVouchers = useMemo(
    () =>
      Array.isArray(profile?.vouchers?.paidVouchers)
        ? profile.vouchers.paidVouchers
        : [],
    [profile],
  );
  const dueVouchers = useMemo(
    () =>
      Array.isArray(profile?.vouchers?.dueVouchers)
        ? profile.vouchers.dueVouchers
        : [],
    [profile],
  );
  const printableDueVoucher = profile?.printableDueVoucher || null;

  const unifiedRows = useMemo(() => {
    const rows = [];

    for (const tx of paidVouchers) {
      rows.push({
        key: `paid-${tx._id || tx.receiptNo}`,
        kind: "paid",
        voucherNo: tx.receiptNo || tx.voucherNo || "N/A",
        date: tx.date || "",
        category: tx.purpose || "ফি পরিশোধ",
        amount: Number(tx.totalIncome || 0),
        discount: Number(tx.discount || 0),
        lateFee: Number(tx.lateFee || 0),
        status: tx.status || "approved",
        paymentMethod:
          PAYMENT_METHOD_BN[tx.paymentMethod] || tx.paymentMethod || "নগদ",
        raw: tx,
      });
    }

    for (const dv of dueVouchers) {
      const catText = (Array.isArray(dv.items) ? dv.items : [])
        .map((it) => it.label || it.head)
        .filter(Boolean)
        .join(", ");
      rows.push({
        key: `due-${dv._id || dv.voucherNo}`,
        kind: "due",
        voucherNo: dv.voucherNo || "DUE-SLIP",
        date: dv.issueDate || "",
        category: catText || "বকেয়া ফি নোটিশ",
        amount: Number(dv.netAmount ?? dv.grandTotal ?? dv.subtotal ?? 0),
        discount: Number(dv.discountAmount || 0),
        lateFee: Number(dv.lateFee || 0),
        status: dv.status || "unpaid",
        paymentMethod: dv.linkedReceiptNo
          ? `রসিদ: ${dv.linkedReceiptNo}`
          : "বকেয়া ভাউচার",
        raw: dv,
      });
    }

    const hasSavedUnpaidDue = dueVouchers.some((d) => d.status === "unpaid");
    if (printableDueVoucher && !hasSavedUnpaidDue) {
      const catText = (Array.isArray(printableDueVoucher.items)
        ? printableDueVoucher.items
        : []
      )
        .map((it) => it.label)
        .filter(Boolean)
        .join(", ");
      rows.push({
        key: `live-due-${printableDueVoucher.voucherNo}`,
        kind: "due",
        voucherNo: printableDueVoucher.voucherNo,
        date: printableDueVoucher.issueDate || "",
        category: catText || "লাইভ বকেয়া ভাউচার",
        amount: Number(
          printableDueVoucher.netAmount ?? printableDueVoucher.grandTotal ?? 0,
        ),
        discount: Number(printableDueVoucher.discountAmount || 0),
        lateFee: Number(printableDueVoucher.lateFee || 0),
        status: "unpaid",
        paymentMethod: "লাইভ বকেয়া",
        raw: printableDueVoucher,
      });
    }

    return rows.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  }, [paidVouchers, dueVouchers, printableDueVoucher]);

  const filteredRows = useMemo(() => {
    if (filterType === "paid") return unifiedRows.filter((r) => r.kind === "paid");
    if (filterType === "due") return unifiedRows.filter((r) => r.kind === "due");
    return unifiedRows;
  }, [unifiedRows, filterType]);

  if (!profile?.student) return null;

  const dueCount = unifiedRows.filter((r) => r.kind === "due").length;

  return (
    <section className="bg-white rounded-[24px] border border-[var(--as-gold)]/30 shadow-[0_20px_46px_-30px_rgba(8,27,51,0.4)] overflow-hidden print:rounded-xl print:border-slate-300 print:shadow-none">
      <div className="px-5 sm:px-6 py-4 border-b border-[var(--as-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:px-3.5 print:py-2.5 print:border-slate-300">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[var(--as-cream)] text-[var(--as-gold2)] flex items-center justify-center border border-[var(--as-gold)]/35 print:hidden">
            <Receipt className="w-4 h-4" />
          </div>
          <div>
            <h2 className="as-disp text-sm sm:text-base font-bold text-[var(--as-ink)]">
              শিক্ষার্থীর সকল ভাউচার ও রসিদ
            </h2>
            <p className="text-[11px] text-[var(--as-ink2)] print:hidden">
              পরিশোধিত আয়ের রসিদ এবং বকেয়া ভাউচার দেখুন ও প্রিন্ট করুন
            </p>
          </div>
        </div>

        <span className="hidden print:inline-block text-xs font-bold text-slate-700">
          মোট ভাউচার: {formatBanglaNumber(filteredRows.length)} টি
        </span>

        <div className="flex flex-wrap items-center gap-1.5 bg-[var(--as-ivory)] p-1 rounded-full border border-[var(--as-gold)]/30 print:hidden">
          {[
            { id: "all", label: `সকল (${formatBanglaNumber(unifiedRows.length)})` },
            {
              id: "paid",
              label: `পেইড রসিদ (${formatBanglaNumber(paidVouchers.length)})`,
            },
            {
              id: "due",
              label: `বকেয়া ভাউচার (${formatBanglaNumber(dueCount)})`,
            },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setFilterType(pill.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                filterType === pill.id
                  ? "bg-[var(--as-navy)] text-[var(--as-goldl)] shadow-xs"
                  : "text-[var(--as-ink2)] hover:text-[var(--as-navy)]"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {filteredRows.length === 0 ? (
        <div className="p-8 text-center space-y-2">
          <Receipt className="w-9 h-9 text-[var(--as-gold)]/60 mx-auto print:hidden" />
          <p className="text-xs sm:text-sm font-bold text-[var(--as-ink)]">
            এই তালিকায় কোনো ভাউচার পাওয়া যায়নি
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto print:overflow-visible">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--as-cream)] text-[var(--as-navy)] font-bold border-b border-[var(--as-gold)]/30 print:bg-slate-100 print:border-slate-300">
                <th className="py-2.5 px-3.5">ভাউচার / রসিদ নং</th>
                <th className="py-2.5 px-3.5">তারিখ</th>
                <th className="py-2.5 px-3.5">খাত / ফি-র ধরন</th>
                <th className="py-2.5 px-3.5 text-right">পরিমাণ (৳)</th>
                <th className="py-2.5 px-3.5">মাধ্যম</th>
                <th className="py-2.5 px-3.5 text-center">স্ট্যাটাস</th>
                <th className="py-2.5 px-3.5 text-center print:hidden">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--as-line)] print:divide-slate-200">
              {filteredRows.map((row) => {
                const statusInfo =
                  VOUCHER_STATUS_BADGE[row.status] ||
                  VOUCHER_STATUS_BADGE.approved;
                const StatusIcon = statusInfo.icon;

                return (
                  <tr
                    key={row.key}
                    className="hover:bg-[var(--as-ivory)] transition-colors break-inside-avoid"
                  >
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-mono font-bold text-[var(--as-navy)]">
                          {row.voucherNo}
                        </span>
                        <span className="text-[10px] font-semibold text-[var(--as-ink2)]">
                          {row.kind === "paid" ? "পেইড রসিদ" : "বকেয়া ভাউচার"}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 text-[var(--as-ink2)] whitespace-nowrap">
                      {formatBanglaNumber(row.date || "—")}
                    </td>
                    <td className="py-2.5 px-3.5 text-[var(--as-ink)] max-w-xs print:max-w-none">
                      <p
                        className="truncate font-medium print:whitespace-normal"
                        title={row.category}
                      >
                        {row.category}
                      </p>
                      {(row.discount > 0 || row.lateFee > 0) && (
                        <p className="text-[10px] text-[var(--as-ink2)] mt-0.5">
                          {row.discount > 0
                            ? `ছাড়: ৳${formatBanglaCurrency(row.discount)}`
                            : ""}
                          {row.discount > 0 && row.lateFee > 0 ? " • " : ""}
                          {row.lateFee > 0
                            ? `বিলম্ব ফি: ৳${formatBanglaCurrency(row.lateFee)}`
                            : ""}
                        </p>
                      )}
                    </td>
                    <td
                      className={`py-2.5 px-3.5 text-right font-black whitespace-nowrap ${
                        row.kind === "due" && row.status === "unpaid"
                          ? "text-rose-600"
                          : "text-emerald-700"
                      }`}
                    >
                      ৳ {formatBanglaCurrency(row.amount)}
                    </td>
                    <td className="py-2.5 px-3.5 text-[var(--as-ink2)] whitespace-nowrap">
                      {row.paymentMethod}
                    </td>
                    <td className="py-2.5 px-3.5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.cls}`}
                      >
                        <StatusIcon className="w-3 h-3 print:hidden" />
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 text-center whitespace-nowrap print:hidden">
                      <button
                        type="button"
                        onClick={() =>
                          row.kind === "paid"
                            ? onSelectPaidVoucher(row.raw)
                            : onSelectDueVoucher(row.raw)
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          row.kind === "paid"
                            ? "bg-[var(--as-cream)] hover:bg-[var(--as-navy)] text-[var(--as-navy)] hover:text-[var(--as-goldl)] border border-[var(--as-gold)]/35"
                            : "bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 border border-rose-200"
                        }`}
                      >
                        {row.kind === "paid" ? (
                          <>
                            <Printer className="w-3.5 h-3.5" />
                            <span>দেখুন / প্রিন্ট</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>দেখুন / প্রিন্ট</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
