"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, usePathname } from "next/navigation";
import {
  RefreshCw,
  Printer,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { serverRequest } from "@/lib/serverActionClient";
import StudentSearchFilters from "@/components/dashboard/admin/finance/student-finance/StudentSearchFilters";
import StudentFinanceOverview from "@/components/dashboard/admin/finance/student-finance/StudentFinanceOverview";
import StudentFinanceReports from "@/components/dashboard/admin/finance/student-finance/StudentFinanceReports";
import StudentVouchersList from "@/components/dashboard/admin/finance/student-finance/StudentVouchersList";
import IncomeVoucherHtmlLayout from "@/components/print/IncomeVoucherHtmlLayout";
import DueVoucherHtmlLayout from "@/components/print/DueVoucherHtmlLayout";
import PrintSocialFooter from "@/components/print/PrintSocialFooter";
import {
  VoucherHeader,
  useReliablePrint,
} from "@/components/print/VoucherSharedParts";
import {
  formatBanglaNumber,
  getTodayIsoDate,
} from "@/lib/financeLateFee";

const IncomeVoucherPdfActions = dynamic(
  () => import("@/components/print/IncomeVoucherPdfActions"),
  {
    ssr: false,
    loading: () => (
      <button
        type="button"
        disabled
        className="px-4 py-2 bg-[var(--as-gold)] text-[var(--as-night)] rounded-full text-xs font-bold flex items-center gap-1.5 opacity-60 cursor-not-allowed"
      >
        <Printer className="w-4 h-4 animate-spin" /> ভাউচার লোড হচ্ছে...
      </button>
    ),
  },
);

const API_BASE_URL =
  process.env.NEXT_PUBLIC_SERVER_API || "http://localhost:8000";

const EMPTY_COUNTS = {
  all: 0,
  paid: 0,
  due: 0,
  partial: 0,
  unpaid: 0,
};

const parsePayerName = (payerName = "") => ({
  name: String(payerName || "").trim(),
});

const FULL_STATEMENT_PRINT_CSS = `
  html, body {
    background: #ffffff !important;
    color: #0f172a !important;
    font-family: var(--font-family-bn) !important;
  }
  .student-finance-print-root {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    background: #ffffff !important;
    font-family: var(--font-family-bn) !important;
  }
  .student-finance-print-root table {
    width: 100% !important;
    border-collapse: collapse !important;
  }
  .student-finance-print-root thead {
    display: table-header-group !important;
  }
  .student-finance-print-root tfoot {
    display: table-footer-group !important;
  }
  .student-finance-print-root tr {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .student-finance-print-root .print-section-avoid {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .student-finance-print-root th,
  .student-finance-print-root td {
    border-color: #cbd5e1 !important;
  }
`;

export default function StudentFinanceClient({
  initialData = {},
  initialSearchParams = {},
}) {
  const router = useRouter();
  const pathname = usePathname();

  const todayIso = getTodayIsoDate();
  const defaultMonth = todayIso.slice(0, 7);
  const defaultYear = todayIso.slice(0, 4);

  const initialSearch = String(initialSearchParams?.search || "").trim();
  const initialListPayload =
    initialSearch && initialData?.profiles?.success
      ? initialData.profiles
      : null;
  const initialSelectedProfile =
    initialSearch && initialData?.selectedProfile?.success
      ? initialData.selectedProfile.data
      : null;

  // Minimal search state
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const trimmedSearchQuery = searchQuery.trim();
  const hasActiveSearch = trimmedSearchQuery.length > 0;

  // Student list state
  const [studentsList, setStudentsList] = useState(
    Array.isArray(initialListPayload?.data) ? initialListPayload.data : [],
  );
  const [counts, setCounts] = useState(
    initialListPayload?.counts || EMPTY_COUNTS,
  );
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");

  // Selected student unified profile state
  const [selectedStudentId, setSelectedStudentId] = useState(
    initialSearch
      ? initialSearchParams?.studentId ||
          initialSelectedProfile?.student?.studentId ||
          ""
      : "",
  );
  const [profile, setProfile] = useState(initialSelectedProfile);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");

  // Monthly / Yearly report period states
  const [reportMonth, setReportMonth] = useState(defaultMonth);
  const [reportYear, setReportYear] = useState(defaultYear);

  // Single-voucher preview modals (reusing existing print components)
  const [activePaidVoucher, setActivePaidVoucher] = useState(null);
  const [activeDueVoucher, setActiveDueVoucher] = useState(null);

  const fullStatementPrintRef = useRef(null);
  const paidVoucherPrintRef = useRef(null);
  const dueVoucherPrintRef = useRef(null);
  const skipInitialListRef = useRef(Boolean(initialListPayload));
  const skipInitialProfileRef = useRef(Boolean(initialSelectedProfile));
  const listRequestIdRef = useRef(0);
  const hasClearedQueryRef = useRef(Boolean(initialSearch));

  const handlePrintFullStatement = useReliablePrint({
    contentRef: fullStatementPrintRef,
    documentTitle: profile?.student?.studentId
      ? `Student-Finance-Statement-${profile.student.studentId}-${todayIso}`
      : `Student-Finance-Statement-${todayIso}`,
    size: "A4 portrait",
    margin: "10mm",
    extraCss: FULL_STATEMENT_PRINT_CSS,
  });

  const handlePrintDueVoucher = useReliablePrint({
    contentRef: dueVoucherPrintRef,
    documentTitle: activeDueVoucher?.voucherNo || "Due-Voucher",
    size: "A5 portrait",
    margin: "0mm",
    extraCss: `
      html, body {
        width: 100% !important;
        height: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        background: var(--color-surface-card) !important;
      }
      .due-voucher-a5-sheet {
        width: 148mm !important;
        max-width: 148mm !important;
        height: 209mm !important;
        min-height: 209mm !important;
        margin: 0 auto !important;
        padding: 6mm !important;
        box-sizing: border-box !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
        overflow: hidden !important;
      }
    `,
  });

  // Fetch students directory by active search query
  const fetchStudentsList = useCallback(async (query) => {
    const cleanQuery = String(query || "").trim();
    if (!cleanQuery) return;
    const reqId = ++listRequestIdRef.current;

    try {
      setListLoading(true);
      setListError("");
      const params = new URLSearchParams();
      params.set("search", cleanQuery);

      const res = await serverRequest(
        `${API_BASE_URL}/api/finance/student-profiles?${params.toString()}`,
        { cache: "no-store" },
      );
      const json = await res.json();
      if (reqId !== listRequestIdRef.current) return;

      if (json?.success && Array.isArray(json.data)) {
        setStudentsList(json.data);
        if (json.counts) setCounts(json.counts);
      } else {
        setListError(
          json?.message || "শিক্ষার্থীদের অর্থনৈতিক তালিকা লোড করা যায়নি।",
        );
      }
    } catch (err) {
      if (reqId !== listRequestIdRef.current) return;
      console.error("Student finance list error:", err);
      setListError("সার্ভার থেকে শিক্ষার্থী তালিকা আনতে সমস্যা হয়েছে।");
    } finally {
      if (reqId === listRequestIdRef.current) {
        setListLoading(false);
      }
    }
  }, []);

  // Fetch unified financial profile + Monthly/Yearly reports + vouchers for selected student
  const fetchStudentProfile = useCallback(
    async (studentId) => {
      if (!studentId) {
        setProfile(null);
        setProfileError("");
        return;
      }
      try {
        setProfileLoading(true);
        setProfileError("");
        const params = new URLSearchParams({
          month: reportMonth,
          year: reportYear,
        });
        const res = await serverRequest(
          `${API_BASE_URL}/api/finance/student-profiles/${encodeURIComponent(studentId)}?${params.toString()}`,
          { cache: "no-store" },
        );
        const json = await res.json();
        if (json?.success && json.data) {
          setProfile(json.data);
        } else {
          setProfileError(
            json?.message || "শিক্ষার্থীর অর্থনৈতিক প্রোফাইল লোড করা যায়নি।",
          );
        }
      } catch (err) {
        console.error("Student profile fetch error:", err);
        setProfileError(
          "সার্ভার থেকে শিক্ষার্থীর অর্থনৈতিক তথ্য লোড করতে সমস্যা হয়েছে।",
        );
      } finally {
        setProfileLoading(false);
      }
    },
    [reportMonth, reportYear],
  );

  // Update search query and reset all results/reports immediately when cleared
  const handleSearchQueryChange = useCallback(
    (nextValue) => {
      setSearchQuery(nextValue);
      if (!String(nextValue || "").trim()) {
        listRequestIdRef.current += 1;
        setStudentsList([]);
        setCounts(EMPTY_COUNTS);
        setListError("");
        setListLoading(false);
        setSelectedStudentId("");
        setProfile(null);
        setProfileError("");
        setProfileLoading(false);

        if (hasClearedQueryRef.current) {
          hasClearedQueryRef.current = false;
          try {
            router.replace(pathname, { scroll: false });
          } catch (_) {}
        }
      } else {
        hasClearedQueryRef.current = true;
      }
    },
    [pathname, router],
  );

  // Debounced search fetch — skipped when search is empty
  useEffect(() => {
    if (!trimmedSearchQuery) return;

    if (skipInitialListRef.current) {
      skipInitialListRef.current = false;
      return;
    }
    const timer = setTimeout(() => {
      fetchStudentsList(trimmedSearchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [trimmedSearchQuery, fetchStudentsList]);

  // Load profile when selectedStudentId or monthly/yearly period changes
  useEffect(() => {
    if (!hasActiveSearch || !selectedStudentId) return;
    if (skipInitialProfileRef.current) {
      skipInitialProfileRef.current = false;
      return;
    }
    fetchStudentProfile(selectedStudentId);
  }, [hasActiveSearch, selectedStudentId, fetchStudentProfile]);

  const handleSelectStudent = useCallback(
    (studentId) => {
      setSelectedStudentId(studentId);
      try {
        const params = new URLSearchParams();
        if (trimmedSearchQuery) params.set("search", trimmedSearchQuery);
        if (studentId) params.set("studentId", studentId);
        const queryString = params.toString();
        const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;
        router.replace(nextUrl, { scroll: false });
      } catch (_) {}
    },
    [pathname, router, trimmedSearchQuery],
  );

  return (
    <div className="min-h-full rounded-[26px] border border-[var(--as-gold)]/25 bg-[var(--as-ivory)] p-4 sm:p-6 lg:p-8 font-bornomala space-y-5 text-[var(--as-ink2)] pb-10 print:rounded-none print:border-0 print:bg-white print:p-0">
      {/* Minimal Top Search & Summary Strip */}
      <StudentSearchFilters
        searchQuery={searchQuery}
        setSearchQuery={handleSearchQueryChange}
        hasActiveSearch={hasActiveSearch}
        studentsList={studentsList}
        counts={counts}
        listLoading={listLoading}
        listError={listError}
        selectedStudentId={selectedStudentId}
        onSelectStudent={handleSelectStudent}
      />

      {/* Selected Student Unified View — Shown Only After Active Search & Selection */}
      {hasActiveSearch && selectedStudentId ? (
        profileLoading && !profile ? (
          <section className="bg-white rounded-[24px] border border-[var(--as-gold)]/30 shadow-[0_20px_46px_-30px_rgba(8,27,51,0.4)] p-12 text-center space-y-3 print:hidden">
            <Loader2 className="w-8 h-8 animate-spin text-[var(--as-navy)] mx-auto" />
            <p className="text-sm font-bold text-[var(--as-ink)]">
              শিক্ষার্থীর সম্পূর্ণ আর্থিক বিবরণী লোড হচ্ছে...
            </p>
          </section>
        ) : profileError ? (
          <section className="bg-rose-50 rounded-[24px] border border-rose-200 p-8 text-center space-y-3 print:hidden">
            <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
            <p className="text-sm font-black text-rose-800">{profileError}</p>
            <button
              type="button"
              onClick={() => fetchStudentProfile(selectedStudentId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>আবার চেষ্টা করুন</span>
            </button>
          </section>
        ) : profile ? (
          <div className="space-y-4">
            {/* Top Full-Page Official Print Action Bar (Hidden in Print) */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 print:hidden">
              <button
                type="button"
                onClick={() => fetchStudentProfile(selectedStudentId)}
                disabled={profileLoading}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[var(--as-cream)] text-[var(--as-navy)] border border-[var(--as-gold)]/55 hover:border-[var(--as-gold)] text-xs font-bold transition-all cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[var(--as-gold2)] ${profileLoading ? "animate-spin" : ""}`}
                />
                <span>রিফ্রেশ</span>
              </button>

              <button
                type="button"
                onClick={handlePrintFullStatement}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--as-navy)] hover:bg-[var(--as-gold)] text-white hover:text-[var(--as-night)] text-xs sm:text-sm font-bold shadow-[0_14px_30px_-14px_rgba(14,42,74,0.55)] transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>সম্পূর্ণ বিবরণী প্রিন্ট করুন</span>
              </button>
            </div>

            {/* Unified Full-Page Printable Official Statement Wrapper */}
            <div
              ref={fullStatementPrintRef}
              className="student-finance-print-root space-y-5 print:space-y-4"
            >
              {/* Print-Only Institutional Official Header */}
              <div className="hidden print:block space-y-2 pb-2 border-b-2 border-gold-accent print-section-avoid">
                <VoucherHeader showRightLogo showContactRow />
                <div className="flex items-center justify-between pt-1.5">
                  <span className="inline-block bg-primary text-white px-4 py-1 rounded-full text-xs font-black tracking-wide">
                    শিক্ষার্থীর আর্থিক বিবরণী
                  </span>
                  <span className="text-[11px] font-bold text-slate-600">
                    প্রিন্টের তারিখ: {formatBanglaNumber(todayIso)}
                  </span>
                </div>
              </div>

              {/* 1. Student Identity, Summary KPIs & Yearly Month-by-Month Statement */}
              <StudentFinanceOverview
                profile={profile}
                onOpenDueVoucherModal={(dv) => setActiveDueVoucher(dv)}
              />

              {/* 2. Time-Based Financial Report (Monthly / Yearly Only) */}
              <StudentFinanceReports
                profile={profile}
                reportMonth={reportMonth}
                setReportMonth={setReportMonth}
                reportYear={reportYear}
                setReportYear={setReportYear}
                reportLoading={profileLoading}
                onSelectPaidVoucher={(tx) => setActivePaidVoucher(tx)}
              />

              {/* 3. All Student Vouchers & Receipts */}
              <StudentVouchersList
                profile={profile}
                onSelectPaidVoucher={(tx) => setActivePaidVoucher(tx)}
                onSelectDueVoucher={(dv) => setActiveDueVoucher(dv)}
              />

              {/* Print-Only Official Signature & Footer */}
              <div className="hidden print:block pt-8 space-y-5 print-section-avoid">
                <div className="grid grid-cols-2 gap-12 px-6 pt-6 text-xs font-bold text-slate-800">
                  <div className="text-center">
                    <div className="border-t border-slate-500 pt-1.5 w-44 mx-auto">
                      হিসাবরক্ষকের স্বাক্ষর
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="border-t border-slate-500 pt-1.5 w-48 mx-auto">
                      প্রধান শিক্ষক / মুহতামিম
                    </div>
                  </div>
                </div>
                <PrintSocialFooter />
              </div>
            </div>
          </div>
        ) : null
      ) : null}

      {/* Reused Single Paid Income Voucher Modal */}
      {activePaidVoucher && (
        <div className="fixed inset-0 z-50 bg-[var(--as-night)]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:hidden">
          <div className="bg-white rounded-[26px] max-w-6xl w-full shadow-[var(--as-shadow)] border border-[var(--as-gold)]/40 overflow-hidden my-auto">
            <div className="px-5 py-4 bg-[var(--as-navy)] text-white border-b border-[var(--as-gold)]/30 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="as-disp text-sm sm:text-base font-bold text-white">
                  পেইড রসিদ প্রিভিউ — {activePaidVoucher.receiptNo}
                </h3>
                <p className="text-[11px] text-[var(--as-goldl)]">
                  অফিশিয়াল A4 ল্যান্ডস্কেপ স্প্লিট রসিদ (অফিস কপি ও স্টুডেন্ট কপি)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <IncomeVoucherPdfActions
                  tx={activePaidVoucher}
                  contentRef={paidVoucherPrintRef}
                />
                <button
                  type="button"
                  onClick={() => setActivePaidVoucher(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-[var(--as-gold)] hover:text-[var(--as-night)] text-white transition-colors cursor-pointer"
                  title="বন্ধ করুন"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[var(--as-sand)] overflow-x-auto max-h-[78vh]">
              <div
                ref={paidVoucherPrintRef}
                className="mx-auto w-fit bg-white shadow-md"
              >
                <IncomeVoucherHtmlLayout
                  tx={activePaidVoucher}
                  formatBanglaNumber={formatBanglaNumber}
                  parsePayerName={parsePayerName}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reused Single Due Voucher Modal */}
      {activeDueVoucher && (
        <div className="fixed inset-0 z-50 bg-[var(--as-night)]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:hidden">
          <div className="bg-white rounded-[26px] max-w-3xl w-full shadow-[var(--as-shadow)] border border-[var(--as-gold)]/40 overflow-hidden my-auto">
            <div className="px-5 py-4 bg-[var(--as-navy)] text-white border-b border-[var(--as-gold)]/30 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="as-disp text-sm sm:text-base font-bold text-white">
                  বকেয়া ভাউচার প্রিভিউ — {activeDueVoucher.voucherNo || "DUE-SLIP"}
                </h3>
                <p className="text-[11px] text-[var(--as-goldl)]">
                  অফিশিয়াল A5 পোর্ট্রেট বকেয়া পরিশোধের নোটিশ
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintDueVoucher}
                  className="px-4 py-2 bg-[var(--as-gold)] hover:bg-[var(--as-goldl)] text-[var(--as-night)] rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>ভাউচার প্রিন্ট (A5)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDueVoucher(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-[var(--as-gold)] hover:text-[var(--as-night)] text-white transition-colors cursor-pointer"
                  title="বন্ধ করুন"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[var(--as-sand)] overflow-x-auto max-h-[78vh]">
              <div
                ref={dueVoucherPrintRef}
                className="mx-auto w-fit bg-white shadow-md"
              >
                <DueVoucherHtmlLayout voucher={activeDueVoucher} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
