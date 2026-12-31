"use client";

import { serverRequest } from "@/lib/serverActionClient";
import { useState, useEffect, useCallback, useMemo, useRef, Suspense } from "react";
import Link from "next/link";
import {
  Printer,
  Loader2,
  KeyRound,
  Edit3,
  RotateCcw,
  Eye,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { useReactToPrint } from "react-to-print";
import Pagination from "@/components/common/Pagination";
import StudentFilterBar from "@/components/dashboard/admin/students/StudentFilterBar";
import StudentListPrintView from "@/components/dashboard/admin/students/print/StudentListPrintView";
import StudentPortalAccountModal from "@/components/dashboard/admin/students/StudentPortalAccountModal";
import useUrlPagination from "@/hooks/useUrlPagination";
import siteConfig from "@/config/siteConfig";
import {
  getMaktabStudentSummary,
  SESSION_YEARS,
  compareStudentsByClassAndRoll,
} from "@/lib/studentUtils";

const STUDENT_LIST_PAGE_STYLE = `
  @media print {
    @page {
      size: A4 portrait;
      margin: 8mm 6mm 10mm 6mm;
    }
    html, body {
      background: var(--color-surface-card) !important;
      margin: 0 !important;
      padding: 0 !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .student-list-print-root {
      position: static !important;
      width: 100% !important;
      max-width: 100% !important;
      padding: 0 !important;
      margin: 0 !important;
    }
  }
`;

function StudentsContent() {
  const { currentPage, currentLimit, updatePaginationParams, resetPageToFirst } =
    useUrlPagination();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [portalAccountStudent, setPortalAccountStudent] = useState(null);
  const [profileModalStudent, setProfileModalStudent] = useState(null);
  const [resettingStudentId, setResettingStudentId] = useState(null);

  const handleResetStudentPassword = async (student) => {
    const sid = String(student?.studentId || "").trim();
    if (!sid || resettingStudentId) return;

    const confirmed = window.confirm(
      `শিক্ষার্থী "${student.studentNameBangla || sid}" (ভর্তি নং/ID: ${sid}) এর পোর্টাল পাসওয়ার্ড ডিফল্ট আইডি (${sid})-এ রিসেট করবেন?`,
    );
    if (!confirmed) return;

    try {
      setResettingStudentId(sid);
      const res = await serverRequest(
        `${process.env.NEXT_PUBLIC_SERVER_API}/api/admin/students/${encodeURIComponent(sid)}/reset-password`,
        { method: "POST" },
      );
      const json = await res.json();
      if (json?.success) {
        toast.success(
          json.message ||
            `পাসওয়ার্ড সফলভাবে ডিফল্ট শিক্ষার্থী আইডি (${sid})-এ রিসেট করা হয়েছে।`,
        );
      } else {
        toast.error(json?.message || "পাসওয়ার্ড রিসেট করা যায়নি।");
      }
    } catch (err) {
      console.error("Reset student password error:", err);
      toast.error("সার্ভারে সমস্যা হয়েছে।");
    } finally {
      setResettingStudentId(null);
    }
  };

  // After School Maktab ফিল্টারিং স্টেটসমূহ
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSession, setSelectedSession] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedYearLevel, setSelectedYearLevel] = useState("all");
  const [selectedBatch, setSelectedBatch] = useState("all");
  const [selectedStudentStatus, setSelectedStudentStatus] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");

  // পেজিনেশন ও স্ট্যাটস স্টেটসমূহ
  const [totalPages, setTotalPages] = useState(1);
  const [totalStudents, setTotalStudents] = useState(0);
  const [deptStats, setDeptStats] = useState({
    maktab: 0,
    hifz: 0,
    farzeAinMasturat: 0,
  });

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams({
        status: "Approved",
        activity: "active",
        page: String(currentPage),
        limit: String(currentLimit),
      });
      if (searchTerm) params.append("search", searchTerm);
      if (selectedSession !== "all") params.append("sessionYear", selectedSession);
      if (selectedDepartment !== "all") params.append("department", selectedDepartment);
      if (selectedYearLevel !== "all") params.append("yearLevel", selectedYearLevel);
      if (selectedBatch !== "all") params.append("batch", selectedBatch);
      if (selectedStudentStatus !== "all") params.append("studentStatus", selectedStudentStatus);
      if (selectedGender !== "all") params.append("gender", selectedGender);

      const response = await serverRequest(
        `${process.env.NEXT_PUBLIC_SERVER_API}/api/students?${params.toString()}`,
      );
      const result = await response.json();

      if (result.success || result.data) {
        setStudents(result.data || []);
        setTotalPages(result.totalPages || 1);
        setTotalStudents(
          result.total !== undefined ? result.total : result.totalCount || 0,
        );

        if (result.stats) {
          setDeptStats({
            maktab: result.stats.maktab ?? result.stats.academy ?? 0,
            hifz: result.stats.hifz ?? result.stats.preHifzHifz ?? 0,
            farzeAinMasturat: result.stats.farzeAinMasturat ?? 0,
          });
        }
      } else {
        setError(result.message || "শিক্ষার্থীদের তথ্য লোড করা যায়নি।");
      }
    } catch (err) {
      console.error("Error fetching students:", err);
      setError("সার্ভারের সাথে সংযোগ স্থাপন করা সম্ভব হয়নি।");
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    currentLimit,
    searchTerm,
    selectedSession,
    selectedDepartment,
    selectedYearLevel,
    selectedBatch,
    selectedStudentStatus,
    selectedGender,
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const filteredStudents = useMemo(() => {
    return [...students].sort(compareStudentsByClassAndRoll);
  }, [students]);

  const sessionYears = SESSION_YEARS;

  // প্রিন্ট হ্যান্ডলিং স্টেটসমূহ
  const printAreaRef = useRef(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [printStudents, setPrintStudents] = useState([]);
  const [isPreparingPrint, setIsPreparingPrint] = useState(false);

  const reactToPrintFn = useReactToPrint({
    contentRef: printAreaRef,
    documentTitle: `Maktab-Students-${selectedSession !== "all" ? selectedSession : "All"}-${selectedDepartment !== "all" ? selectedDepartment : "All"}`,
    pageStyle: STUDENT_LIST_PAGE_STYLE,
    onBeforePrint: () => {
      setIsPrinting(true);
      return Promise.resolve();
    },
    onAfterPrint: () => {
      setIsPrinting(false);
      setIsPreparingPrint(false);
    },
    onPrintError: () => {
      setIsPrinting(false);
      setIsPreparingPrint(false);
    },
  });

  const handlePrint = async () => {
    if (totalStudents === 0 || isPreparingPrint) return;

    try {
      setIsPreparingPrint(true);
      if (totalStudents <= students.length) {
        setPrintStudents(filteredStudents);
        setTimeout(() => {
          reactToPrintFn();
        }, 100);
        return;
      }

      const params = new URLSearchParams({
        status: "Approved",
        activity: "active",
        page: "1",
        limit: String(Math.max(totalStudents, 1000)),
      });
      if (searchTerm) params.append("search", searchTerm);
      if (selectedSession !== "all") params.append("sessionYear", selectedSession);
      if (selectedDepartment !== "all") params.append("department", selectedDepartment);
      if (selectedYearLevel !== "all") params.append("yearLevel", selectedYearLevel);
      if (selectedBatch !== "all") params.append("batch", selectedBatch);
      if (selectedStudentStatus !== "all") params.append("studentStatus", selectedStudentStatus);
      if (selectedGender !== "all") params.append("gender", selectedGender);

      const response = await serverRequest(
        `${process.env.NEXT_PUBLIC_SERVER_API}/api/students?${params.toString()}`,
      );
      const result = await response.json();
      const allFetched = Array.isArray(result.data)
        ? [...result.data].sort(compareStudentsByClassAndRoll)
        : filteredStudents;

      setPrintStudents(allFetched);
      setTimeout(() => {
        reactToPrintFn();
      }, 150);
    } catch (err) {
      console.error("Print preparation error:", err);
      setPrintStudents(filteredStudents);
      setTimeout(() => {
        reactToPrintFn();
      }, 100);
    }
  };

  return (
    <div className="p-3 sm:p-5 lg:p-8 bg-slate-50 min-h-screen space-y-5 font-bornomala">
      {/* ১. পেজ হেডার */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-emerald-900/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-emerald-950 tracking-tight">
            শিক্ষার্থী ব্যবস্থাপনা ও তালিকা
          </h1>
          <p className="text-xs sm:text-sm text-emerald-800/80 mt-0.5 font-medium">
            {siteConfig.name.bn} — অনুমোদিত সকল শিক্ষার্থীর বিভাগ, ব্যাচ ও অভিভাবকের তথ্য
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/admin/admission"
            className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-200 transition-colors"
          >
            + নতুন ভর্তি আবেদন
          </Link>
          <button
            type="button"
            onClick={handlePrint}
            disabled={totalStudents === 0 || isPreparingPrint || isPrinting}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-50"
          >
            {isPreparingPrint || isPrinting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Printer className="w-4 h-4" />
            )}
            <span>তালিকা প্রিন্ট (A4)</span>
          </button>
        </div>
      </div>

      {/* ২. বিভাগভিত্তিক সংক্ষিপ্ত পরিসংখ্যান */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-lg sm:text-xl shrink-0">
            👥
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500">
              মোট সক্রিয় শিক্ষার্থী
            </p>
            <p className="text-xl sm:text-2xl font-black text-emerald-900">
              {totalStudents} জন
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-teal-900/10 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center text-lg sm:text-xl shrink-0">
            📖
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500">
              আফটার স্কুল মাকতাব
            </p>
            <p className="text-xl sm:text-2xl font-black text-teal-900">
              {deptStats.maktab} জন
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-blue-900/10 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center text-lg sm:text-xl shrink-0">
            🕌
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500">
              আফটার স্কুল হিফজ
            </p>
            <p className="text-xl sm:text-2xl font-black text-blue-900">
              {deptStats.hifz} জন
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-amber-900/10 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center text-lg sm:text-xl shrink-0">
            🎓
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500">
              ফরজে আইন / মাস্তুরাত ও কোর্স
            </p>
            <p className="text-xl sm:text-2xl font-black text-amber-900">
              {deptStats.farzeAinMasturat} জন
            </p>
          </div>
        </div>
      </div>

      {/* ৩. এডভান্সড ফিল্টারিং সেকশন (Maktab Filters) */}
      <StudentFilterBar
        variant="card"
        theme="emerald"
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedSession={selectedSession}
        onSessionChange={setSelectedSession}
        sessionYears={sessionYears}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        selectedYearLevel={selectedYearLevel}
        onYearLevelChange={setSelectedYearLevel}
        selectedBatch={selectedBatch}
        onBatchChange={setSelectedBatch}
        selectedStudentStatus={selectedStudentStatus}
        onStudentStatusChange={setSelectedStudentStatus}
        selectedGender={selectedGender}
        onGenderChange={setSelectedGender}
        onResetPage={resetPageToFirst}
      />

      {/* ৪. মেইন ডাটা টেবিল */}
      <div className="bg-white rounded-2xl border border-emerald-900/10 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-10 text-center space-y-3">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              শিক্ষার্থীদের তথ্য লোড হচ্ছে...
            </p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-500 font-medium space-y-3">
            <p className="text-sm">⚠️ {error}</p>
            <button
              onClick={fetchStudents}
              className="px-4 py-1.5 bg-red-100 text-red-700 text-xs font-bold rounded-lg hover:bg-red-200 transition-all"
            >
              পুনরায় চেষ্টা করুন
            </button>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="p-10 text-center text-slate-500 space-y-2">
            <p className="text-3xl">📂</p>
            <p className="text-sm sm:text-base font-semibold">
              কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি!
            </p>
            <p className="text-xs text-slate-400">
              আপনার নির্বাচন করা ফিল্টার পরিবর্তন করে দেখতে পারেন।
            </p>
          </div>
        ) : (
          <div className="w-full">
            {/* ১. ডেস্কটপ ও ট্যাবলেট ভিউ */}
            <div className="hidden md:block overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary-dark text-emerald-100 text-xs tracking-wider font-bold">
                    <th className="py-3.5 px-3.5">ভর্তি নং</th>
                    <th className="py-3.5 px-3.5">নাম</th>
                    <th className="py-3.5 px-3.5">কোর্স ও বর্ষ</th>
                    <th className="py-3.5 px-3.5">ব্যাচ / শিফট</th>
                    <th className="py-3.5 px-3">নতুন / পুরাতন</th>
                    <th className="py-3.5 px-3">লিঙ্গ</th>
                    <th className="py-3.5 px-3.5">অভিভাবকের মোবাইল</th>
                    <th className="py-3.5 px-3.5 text-center">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                  {filteredStudents.map((student) => {
                    const summary = getMaktabStudentSummary(student);
                    const id = student._id?.$oid || student._id;

                    return (
                      <tr
                        key={id}
                        className="hover:bg-emerald-50/40 transition-colors duration-150"
                      >
                        <td className="py-3 px-3.5">
                          <span className="font-mono font-extrabold text-xs text-emerald-900 bg-amber-400/20 px-2 py-0.5 rounded-md inline-block">
                            {summary.admissionNo}
                          </span>
                          {summary.formNo && (
                            <div className="text-[10px] text-slate-400 mt-0.5">
                              ফরম: {summary.formNo}
                            </div>
                          )}
                        </td>

                        <td className="py-3 px-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center overflow-hidden shrink-0 border border-emerald-200 text-xs">
                              {student.studentImage ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={student.studentImage}
                                  alt={summary.fullName}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                summary.fullName.charAt(0) || "S"
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 leading-tight">
                                {summary.fullName}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                পিতা: {summary.guardianName}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3.5">
                          <div className="flex flex-wrap gap-1 max-w-[210px]">
                            {summary.departments.length > 0 ? (
                              summary.departments.map((d, i) => (
                                <span
                                  key={i}
                                  className="text-[11px] font-bold bg-emerald-50 text-emerald-900 border border-emerald-200/70 px-2 py-0.5 rounded-md"
                                >
                                  {d}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-500">
                                {summary.departmentLabel}
                              </span>
                            )}
                            <span className="text-[10.5px] font-black bg-sky-50 text-sky-800 border border-sky-200 px-1.5 py-0.5 rounded-md">
                              {summary.yearLevel}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-3.5">
                          <div className="flex flex-wrap gap-1 max-w-[160px]">
                            {summary.batches.length > 0 ? (
                              summary.batches.map((b, i) => (
                                <span
                                  key={i}
                                  className="text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/70 px-2 py-0.5 rounded-md"
                                >
                                  {b}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-400">—</span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                              summary.studentStatus === "পুরাতন"
                                ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                : "bg-teal-50 text-teal-700 border-teal-200"
                            }`}
                          >
                            {summary.studentStatus}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-xs font-semibold text-slate-700">
                          {summary.gender}
                        </td>

                        <td className="py-3 px-3.5">
                          <div className="font-mono font-semibold text-slate-800 text-xs">
                            📞 {summary.guardianMobile}
                          </div>
                          {student.guardianMobile &&
                            student.guardianMobile !== student.fatherMobile && (
                              <div className="text-[10px] text-slate-400 font-mono">
                                অভিভাবক: {student.guardianMobile}
                              </div>
                            )}
                        </td>

                        <td className="py-3 px-3.5 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => setProfileModalStudent(student)}
                              title="বিস্তারিত প্রোফাইল দেখুন"
                              className="p-1.5 text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg transition-all cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setPortalAccountStudent(student)}
                              title="পোর্টাল লগইন সেটআপ"
                              className="p-1.5 text-slate-600 hover:text-primary hover:bg-surface-tint rounded-lg transition-all cursor-pointer"
                            >
                              <KeyRound className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetStudentPassword(student)}
                              disabled={resettingStudentId === student.studentId}
                              title={`Reset Password to ID (${student.studentId || ""})`}
                              className="p-1.5 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                            >
                              {resettingStudentId === student.studentId ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <RotateCcw className="w-4 h-4" />
                              )}
                            </button>
                            <Link
                              href={`/dashboard/admin/students-management/edit/${id}`}
                              title="এডিট ও প্রিন্ট করুন"
                              className="p-1.5 text-slate-600 hover:text-amber-700 hover:bg-amber-100 rounded-lg transition-all"
                            >
                              <Edit3 className="w-4 h-4" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ২. মোবাইল ভিউ */}
            <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
              {filteredStudents.map((student) => {
                const summary = getMaktabStudentSummary(student);
                const id = student._id?.$oid || student._id;

                return (
                  <div
                    key={id}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center overflow-hidden shrink-0 border border-emerald-200 text-sm">
                          {student.studentImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={student.studentImage}
                              alt={summary.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            summary.fullName.charAt(0) || "S"
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">
                            {summary.fullName}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-[10px] text-emerald-800 font-extrabold bg-amber-400/20 px-1.5 py-0.5 rounded-md font-mono">
                              ভর্তি নং: {summary.admissionNo}
                            </span>
                            <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md font-semibold">
                              {summary.studentStatus} • {summary.gender}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setProfileModalStudent(student)}
                          className="p-1.5 text-slate-600 hover:text-emerald-800 rounded-md cursor-pointer"
                          title="বিস্তারিত"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPortalAccountStudent(student)}
                          className="p-1.5 text-slate-600 hover:text-primary rounded-md cursor-pointer"
                          title="পোর্টাল লগইন"
                        >
                          <KeyRound className="w-4 h-4" />
                        </button>
                        <Link
                          href={`/dashboard/admin/students-management/edit/${id}`}
                          className="p-1.5 text-slate-600 hover:bg-amber-100 rounded-md"
                          title="এডিট"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px]">
                          বিভাগ / কোর্স:
                        </span>
                        <span className="font-bold text-slate-800">
                          {summary.departmentLabel}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">
                          ব্যাচ / শিফট:
                        </span>
                        <span className="font-semibold text-amber-800">
                          {summary.batchLabel}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">
                          পিতা / অভিভাবক:
                        </span>
                        <span className="font-semibold text-slate-800">
                          {summary.guardianName}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">
                          অভিভাবকের মোবাইল:
                        </span>
                        <span className="font-mono font-semibold text-slate-800">
                          📞 {summary.guardianMobile}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ৫. পেজিনেশন কন্ট্রোলস */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalStudents}
              limit={currentLimit}
              limitOptions={[10, 20, 50, 100]}
              onPageChange={(newPage) => updatePaginationParams(newPage, currentLimit)}
              onLimitChange={(newLimit) => updatePaginationParams(1, newLimit)}
              itemName="students"
            />
          </div>
        )}
      </div>

      {/* বিস্তারিত শিক্ষার্থী প্রোফাইল মডাল */}
      {profileModalStudent && (() => {
        const s = profileModalStudent;
        const summary = getMaktabStudentSummary(s);
        const editId = s._id?.$oid || s._id;
        return (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-emerald-900/15 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-primary text-white px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center overflow-hidden font-bold border border-white/30">
                    {s.studentImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={s.studentImage}
                        alt={summary.fullName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      summary.fullName.charAt(0)
                    )}
                  </div>
                  <div>
                    <h2 className="text-base font-black">{summary.fullName}</h2>
                    <p className="text-[11px] text-emerald-100">
                      ভর্তি নং: <strong>{summary.admissionNo}</strong>
                      {summary.formNo ? ` • ফরম নং: ${summary.formNo}` : ""} •{" "}
                      {summary.studentStatus} ({summary.gender})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileModalStudent(null)}
                  className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-200/70">
                  <div>
                    <span className="text-slate-500 block">কোর্স ও বর্ষ</span>
                    <strong className="text-emerald-950">
                      {summary.departmentLabel} • {summary.yearLevel}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">ব্যাচ / শিফট</span>
                    <strong className="text-amber-900">{summary.batchLabel}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">শিক্ষাবর্ষ ও ভর্তির তারিখ</span>
                    <strong className="text-slate-800">
                      {summary.sessionYear || "—"} {s.admissionDate ? `(${s.admissionDate})` : ""}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">জন্ম তারিখ ও বয়স</span>
                    <strong className="text-slate-800">
                      {s.dateOfBirth || "—"} {s.age ? `(${s.age})` : ""}
                    </strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl border border-slate-200 space-y-1">
                    <p className="font-bold text-primary border-b border-slate-100 pb-1">
                      বর্তমান স্কুলের তথ্য
                    </p>
                    <p>প্রতিষ্ঠান: <strong>{s.currentSchool || s.currentSchoolName || "—"}</strong></p>
                    <p>অধ্যয়নরত ক্লাস: <strong>{s.currentClass || "—"}</strong></p>
                    <p>ক্লাসে অবস্থান: <strong>{s.classPosition || "—"}</strong></p>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 space-y-1">
                    <p className="font-bold text-primary border-b border-slate-100 pb-1">
                      অফিস কর্তৃক পূরণীয়
                    </p>
                    <p>ভর্তি ফি: <strong>{summary.admissionFee ? `৳${summary.admissionFee}` : "—"}</strong></p>
                    <p>মাসিক বেতন: <strong>{summary.monthlyFee ? `৳${summary.monthlyFee}` : "—"}</strong></p>
                    <p>তা&apos;লীমি অবস্থা: <strong>{summary.academicCondition || "—"}</strong></p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl border border-slate-200 space-y-1">
                    <p className="font-bold text-primary border-b border-slate-100 pb-1">
                      পিতা ও বর্তমান অভিভাবক
                    </p>
                    <p>পিতা: <strong>{s.fatherNameBangla || "—"}</strong> ({s.fatherProfession || "—"})</p>
                    <p>পিতার মোবাইল: <strong className="font-mono">{s.fatherMobile || "—"}</strong></p>
                    {s.guardianNameAbsentParents && (
                      <>
                        <p>বর্তমান অভিভাবক: <strong>{s.guardianNameAbsentParents}</strong> ({s.guardianRelation || "—"})</p>
                        <p>অভিভাবকের মোবাইল: <strong className="font-mono">{s.guardianMobile || "—"}</strong></p>
                      </>
                    )}
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 space-y-1">
                    <p className="font-bold text-primary border-b border-slate-100 pb-1">
                      ঠিকানা
                    </p>
                    <p>
                      বর্তমান:{" "}
                      <strong>
                        {[
                          s.currentAddress?.house,
                          s.currentAddress?.road,
                          s.currentAddress?.area || s.currentAddress?.village,
                        ]
                          .filter(Boolean)
                          .join(", ") || "—"}
                      </strong>
                    </p>
                    <p>
                      স্থায়ী:{" "}
                      <strong>
                        {[
                          s.permanentAddress?.village,
                          s.permanentAddress?.upazila || s.permanentAddress?.thana,
                          s.permanentAddress?.district,
                        ]
                          .filter(Boolean)
                          .join(", ") || "—"}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setProfileModalStudent(null)}
                    className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                  >
                    বন্ধ করুন
                  </button>
                  <Link
                    href={`/dashboard/admin/students-management/edit/${editId}`}
                    className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold"
                  >
                    ✏️ এডিট ও ফরম প্রিন্ট
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* পোর্টাল লগইন অ্যাকাউন্ট সেটআপ মডাল */}
      {portalAccountStudent && (
        <StudentPortalAccountModal
          student={portalAccountStudent}
          onClose={() => setPortalAccountStudent(null)}
        />
      )}

      {/* অফস্ক্রিন প্রিন্ট এলিমেন্ট */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "-9999px",
          width: "210mm",
          overflow: "hidden",
        }}
      >
        <StudentListPrintView
          ref={printAreaRef}
          students={printStudents.length > 0 ? printStudents : filteredStudents}
          activeFilters={{
            searchTerm,
            selectedSession,
            selectedDepartment,
            selectedYearLevel,
            selectedBatch,
            selectedStudentStatus,
            selectedGender,
          }}
          totalCount={totalStudents}
        />
      </div>
    </div>
  );
}

export default function AdminStudentsManagementClient() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center text-sm font-bold text-emerald-900">
          ⏳ শিক্ষার্থী তালিকা লোড হচ্ছে...
        </div>
      }
    >
      <StudentsContent />
    </Suspense>
  );
}
