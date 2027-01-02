"use client";

import React from "react";
import {
  Search,
  Users,
  CheckCircle2,
  AlertCircle,
  Clock,
  Loader2,
  ChevronRight,
  X,
} from "lucide-react";
import {
  formatBanglaNumber,
  formatBanglaCurrency,
} from "@/lib/financeLateFee";

const STATUS_BADGE_MAP = {
  paid: {
    label: "পরিশোধিত",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },
  partial: {
    label: "আংশিক পরিশোধ",
    className: "bg-amber-50 text-amber-800 border-amber-200",
    icon: Clock,
  },
  unpaid: {
    label: "বকেয়া",
    className: "bg-rose-50 text-rose-700 border-rose-200",
    icon: AlertCircle,
  },
};

export default function StudentSearchFilters({
  searchQuery,
  setSearchQuery,
  hasActiveSearch = false,
  studentsList,
  counts,
  listLoading,
  listError,
  selectedStudentId,
  onSelectStudent,
}) {
  return (
    <section className="bg-white rounded-[24px] border border-[var(--as-gold)]/30 shadow-[0_20px_46px_-30px_rgba(8,27,51,0.4)] p-4 sm:p-5 space-y-3.5 print:hidden">
      {/* Minimal Summary Count Strip */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--as-cream)] text-[var(--as-navy)] border border-[var(--as-gold)]/35">
          মোট: {formatBanglaNumber(counts?.all ?? studentsList.length)} জন
        </span>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          পরিশোধিত: {formatBanglaNumber(counts?.paid ?? 0)}
        </span>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
          বকেয়া আছে: {formatBanglaNumber(counts?.due ?? 0)}
        </span>
      </div>

      {/* Search Bar (Student ID / Roll / Name) */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--as-gold2)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="শিক্ষার্থীর আইডি, রোল অথবা নাম দিয়ে অনুসন্ধান করুন..."
          className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[var(--as-gold)]/35 bg-[var(--as-ivory)] text-xs sm:text-sm text-[var(--as-ink)] placeholder:text-[var(--as-ink2)]/80 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[var(--as-gold)]/25 focus:border-[var(--as-gold)] transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[var(--as-ink2)] hover:text-[var(--as-navy)] hover:bg-[var(--as-cream)] cursor-pointer transition-colors"
            aria-label="সার্চ মুছুন"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Interactive Student Selector Results — Only Shown After Active Search */}
      {hasActiveSearch && (
        <div className="border-t border-[var(--as-line)] pt-3">
          {listError ? (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
              {listError}
            </div>
          ) : listLoading ? (
            <div className="flex items-center justify-center gap-2 py-5 text-xs text-[var(--as-ink2)]">
              <Loader2 className="w-4 h-4 animate-spin text-[var(--as-navy)]" />
              <span>শিক্ষার্থীদের তালিকা লোড হচ্ছে...</span>
            </div>
          ) : studentsList.length === 0 ? (
            <div className="py-5 text-center space-y-1">
              <Users className="w-7 h-7 text-[var(--as-gold)]/60 mx-auto" />
              <p className="text-xs font-bold text-[var(--as-ink)]">
                কোনো শিক্ষার্থী পাওয়া যায়নি
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 max-h-60 overflow-y-auto pr-1">
              {studentsList.map((item) => {
                const s = item.student;
                const sum = item.summary;
                const isSelected = selectedStudentId === s.studentId;
                const badge =
                  STATUS_BADGE_MAP[sum.paymentStatus] || STATUS_BADGE_MAP.unpaid;
                const BadgeIcon = badge.icon;

                return (
                  <button
                    key={s.studentId || s._id}
                    type="button"
                    onClick={() => onSelectStudent(s.studentId)}
                    className={`text-left p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isSelected
                        ? "bg-[var(--as-navy)] text-white border-[var(--as-navy)] shadow-[0_18px_36px_-18px_rgba(8,27,51,0.55)] ring-2 ring-[var(--as-gold)]/55"
                        : "bg-[var(--as-ivory)] hover:bg-[var(--as-cream)] border-[var(--as-gold)]/25 hover:border-[var(--as-gold)]/65 text-[var(--as-ink)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p
                          className={`as-disp text-xs font-bold truncate ${
                            isSelected ? "text-white" : "text-[var(--as-ink)]"
                          }`}
                        >
                          {s.name}
                        </p>
                        <p
                          className={`text-[10px] font-semibold truncate mt-0.5 ${
                            isSelected
                              ? "text-[var(--as-goldl)]"
                              : "text-[var(--as-ink2)]"
                          }`}
                        >
                          আইডি: {formatBanglaNumber(s.studentId)}
                          {s.roll ? ` • রোল: ${formatBanglaNumber(s.roll)}` : ""}
                        </p>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isSelected
                            ? "text-[var(--as-goldl)]"
                            : "text-[var(--as-gold2)]"
                        }`}
                      />
                    </div>

                    <p
                      className={`text-[10px] truncate ${
                        isSelected ? "text-white/80" : "text-[var(--as-ink2)]"
                      }`}
                    >
                      {s.department || s.className}
                      {s.batch && s.batch !== "—" ? ` • ${s.batch}` : ""}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-current/10">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? "bg-white/15 text-white border-[var(--as-goldl)]/35"
                            : badge.className
                        }`}
                      >
                        <BadgeIcon className="w-3 h-3" />
                        {badge.label}
                      </span>
                      <span
                        className={`text-[11px] font-black whitespace-nowrap ${
                          isSelected
                            ? "text-[var(--as-goldl)]"
                            : sum.netPayable > 0
                              ? "text-rose-600"
                              : "text-emerald-700"
                        }`}
                      >
                        {sum.netPayable > 0
                          ? `বকেয়া ৳${formatBanglaCurrency(sum.netPayable)}`
                          : `জমা ৳${formatBanglaCurrency(sum.totalPaid)}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
