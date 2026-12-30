"use client";

import { serverRequest } from "@/lib/serverActionClient";
import siteConfig from "@/config/siteConfig";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function ClassWiseRoutinePage({
  initialData = {},
  initialSearchParams = {},
}) {
  const { t, dir } = useLanguage();
  const initialExamsList = Array.isArray(initialData?.exams?.data)
    ? initialData.exams.data
    : [];
  const defaultSelectedExam =
    initialSearchParams?.examTitle || initialExamsList[0] || "";
  const initialRoutineData = initialData?.routine?.success
    ? initialData.routine.data
    : null;

  const [exams, setExams] = useState(initialExamsList);
  const [selectedExam, setSelectedExam] = useState(defaultSelectedExam);
  const [routine, setRoutine] = useState(initialRoutineData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(
    initialExamsList.length === 0 && initialData?.exams
      ? "NO_DATA"
      : null,
  );
  const [selectedClass, setSelectedClass] = useState("all");

  // Track which exam was already hydrated from SSR to skip redundant mount fetch
  const hydratedExamRef = useRef(
    initialRoutineData && defaultSelectedExam ? defaultSelectedExam : "",
  );

  // ১. সকল পরীক্ষার তালিকা লোড করা (শুধুমাত্র SSR থেকে না এলে)
  useEffect(() => {
    if (initialExamsList.length > 0) return;
    let active = true;
    async function fetchExams() {
      try {
        const res = await serverRequest(
          `${process.env.NEXT_PUBLIC_SERVER_API}/api/admit-cards/exams`,
        );
        const result = await res.json();
        if (!active) return;
        if (result.success && result.data?.length > 0) {
          setExams(result.data);
          setSelectedExam(result.data[0]);
        } else {
          setError("কোনো পরীক্ষার তথ্য পাওয়া যায়নি।");
        }
      } catch (err) {
        if (!active) return;
        console.error("Error fetching exams:", err);
        setError("পরীক্ষার তালিকা লোড করতে সমস্যা হয়েছে।");
      }
    }
    fetchExams();
    return () => {
      active = false;
    };
  }, [initialExamsList.length]);

  // ২. নির্বাচিত পরীক্ষার রুটিন ডেটা লোড করা (ড্রপডাউন পরিবর্তন করলে বা SSR মিস হলে)
  useEffect(() => {
    if (!selectedExam) return;
    if (hydratedExamRef.current === selectedExam) {
      hydratedExamRef.current = "";
      return;
    }

    let active = true;
    async function fetchRoutine() {
      try {
        setLoading(true);
        setError(null);
        const res = await serverRequest(
          `${process.env.NEXT_PUBLIC_SERVER_API}/api/admin/routine?examTitle=${encodeURIComponent(
            selectedExam,
          )}&division=all`,
        );
        const result = await res.json();
        if (!active) return;
        if (result.success) {
          setRoutine(result.data);
        } else {
          setRoutine(null);
          setError(result.message || "এই পরীক্ষার কোনো রুটিন পাওয়া যায়নি।");
        }
      } catch (err) {
        if (!active) return;
        console.error("Error fetching routine:", err);
        setError("রুটিন লোড করতে সমস্যা হয়েছে।");
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchRoutine();
    return () => {
      active = false;
    };
  }, [selectedExam]);

  // প্রিন্ট হ্যান্ডলার
  const handlePrint = () => {
    window.print();
  };

  // ইউনিক ক্লাসের তালিকা পাওয়া
  const availableClasses = routine?.routineData?.map((r) => r.class) || [];

  // ক্লাস অনুযায়ী ফিল্টার করা রুটিন ডেটা
  const filteredRoutineData =
    routine?.routineData?.filter((r) => {
      // শুধুমাত্র সেই ক্লাসগুলোই দেখাবো যেগুলোর অন্তত একটি বিষয়ও রুটিনে আছে
      const hasSubjects = Object.values(r.subjects || {}).some(Boolean);
      if (!hasSubjects) return false;

      if (selectedClass === "all") return true;
      return r.class === selectedClass;
    }) || [];

  return (
    <div dir={dir} className="page-wrapper py-8 px-4 sm:px-6 lg:px-8 text-text-body">
      <div className="no-print site-container mb-8 bg-white p-6 rounded-2xl border border-border-soft shadow-md">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="heading-primary">
              {t("pages.academicsPage.examRoutinePageTitle")} 🖨️
            </h1>
            <p className="text-xs sm:text-sm text-text-body mt-1">
              {t("pages.academicsPage.examRoutinePageSubtitle")}
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/academics"
              className="px-4 py-2 border border-border-soft text-primary rounded-xl text-xs font-bold hover:bg-surface-tint transition-all"
            >
              ← {t("common.back")}
            </Link>
            <button
              type="button"
              onClick={handlePrint}
              disabled={!routine || filteredRoutineData.length === 0}
              className="btn-primary px-5 py-2 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🖨️ {t("pages.academicsPage.printRoutine")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-primary">
              {t("pages.academicsPage.selectExam")}:
            </label>
            <select
              value={selectedExam}
              onChange={(e) => {
                setSelectedExam(e.target.value);
                setSelectedClass("all");
              }}
              className="p-2.5 border border-border-soft rounded-xl text-sm bg-white focus:outline-hidden focus:ring-2 focus:ring-accent font-bold text-text-body"
            >
              {exams.map((title, idx) => (
                <option key={idx} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-primary">
              {t("pages.academicsPage.selectDivision")}:
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              disabled={!routine}
              className="p-2.5 border border-border-soft rounded-xl text-sm bg-white focus:outline-hidden focus:ring-2 focus:ring-accent font-bold text-text-body disabled:opacity-50"
            >
              <option value="all">{t("pages.academicsPage.allDivisions")}</option>
              {availableClasses.map((cls, idx) => (
                <option key={idx} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading && (
        <div className="no-print text-center py-12">
          <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm font-semibold text-slate-500">
            {t("common.loading")}
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="no-print site-container bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm font-bold text-center">
          ⚠️ {error === "NO_DATA" ? t("pages.academicsPage.noRoutine") : error}
        </div>
      )}

      {!loading && routine && filteredRoutineData.length > 0 && (
        <div className="max-w-3xl mx-auto space-y-8">
          {filteredRoutineData.map((clsData) => (
            <div
              key={clsData.class}
              className="print-card bg-white p-6 sm:p-8 rounded-2xl border border-border-soft shadow-sm relative overflow-hidden"
            >
              <div className="text-center pb-4 mb-6 border-b-2 border-primary space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-primary">
                  {t("common.brandName")} 🕌
                </h2>
                <p className="text-xs text-slate-500">
                  {t("common.slogan")}
                </p>
                <h3 className="text-md sm:text-lg font-bold bg-surface-tint text-primary border border-border-soft py-1.5 px-3 rounded-lg inline-block mt-2">
                  {t("pages.academicsPage.examRoutinePageTitle")}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs sm:text-sm font-bold text-text-body">
                <div className="space-y-1.5">
                  <p>
                    📂{" "}
                    <span className="font-semibold text-slate-500">
                      {t("examResults.common.examName")}:
                    </span>{" "}
                    {routine.examTitle}
                  </p>
                  <p>
                    🏫{" "}
                    <span className="font-semibold text-slate-500">
                      {t("examResults.common.class")}:
                    </span>{" "}
                    {clsData.class}
                  </p>
                </div>
                <div className="space-y-1.5 sm:text-end">
                  <p>
                    📅{" "}
                    <span className="font-semibold text-slate-500">
                      {t("examResults.common.sessionYear")}:
                    </span>{" "}
                    {routine.gregorianYear
                      ? String(routine.gregorianYear).split(/[-–/]/)[0].trim()
                      : t("examResults.common.na")}
                  </p>
                </div>
                {routine.note && (
                  <div className="col-span-1 sm:col-span-2 bg-surface-tint/60 p-2.5 rounded-lg border border-border-soft text-[11px] sm:text-xs text-primary mt-2 font-medium">
                    📝 {routine.note}
                  </div>
                )}
              </div>

              <div className="overflow-x-auto rounded-xl border border-border-soft">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="bg-primary text-white text-xs sm:text-sm uppercase tracking-wider font-bold">
                      <th className="py-3 px-4 border-e border-border-soft/40">
                        {t("examResults.common.date")}
                      </th>
                      <th className="py-3 px-4 border-e border-border-soft/40">
                        {t("examResults.common.day")}
                      </th>
                      <th className="py-3 px-4">
                        {t("examResults.common.subject")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft/30 text-xs sm:text-sm text-text-body">
                    {routine.dates.map((d) => {
                      const subjectName = clsData.subjects?.[d.id];
                      if (!subjectName) return null;

                      return (
                        <tr
                          key={d.id}
                          className="hover:bg-surface-tint/50 transition-colors"
                        >
                          <td className="py-2.5 px-4 font-bold border-e border-border-soft/30">
                            {d.gregorian}
                          </td>
                          <td className="py-2.5 px-4 border-e border-border-soft/30 font-semibold">
                            {d.day}
                          </td>
                          <td className="py-2.5 px-4 font-extrabold text-primary">
                            {subjectName}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-12 flex justify-between text-[11px] sm:text-xs text-text-body pt-8 border-t border-dashed border-border-soft">
                <div className="text-center w-28 sm:w-36 space-y-1">
                  <div className="h-6"></div>
                  <p className="border-t border-slate-400 pt-1 font-bold">
                    {t("pages.admissionForm.p2.directorSig")}
                  </p>
                  <p className="text-[9px] text-slate-400">
                    {t("common.brandName")}
                  </p>
                </div>
                <div className="text-center w-28 sm:w-36 space-y-1">
                  <div className="h-6"></div>
                  <p className="border-t border-slate-400 pt-1 font-bold">
                    {t("pages.admissionForm.p2.branchInChargeSig")}
                  </p>
                  <p className="text-[9px] text-slate-400">
                    {siteConfig.name.initials}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* প্রিন্ট সিএসএস স্টাইল */}
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background-color: white !important;
            color: black !important;
          }
          /* প্রতিটি ক্লাসের রুটিন প্রিন্ট করার সময় আলাদা আলাদা পেইজে যাবে */
          .print-card {
            page-break-after: always;
            break-after: page;
            border: 1px solid var(--color-text-body) !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
            margin-bottom: 0 !important;
            padding: 20px !important;
          }
          /* ডার্ক মোডের সব কালার প্রিন্ট করার সময় লাইট করে ফেলা */
          .print-card * {
            color: black !important;
            border-color: var(--color-text-body) !important;
          }
          table {
            border: 1px solid var(--color-text-body) !important;
          }
          th {
            background-color: var(--color-surface-subtle) !important;
            color: black !important;
            border-bottom: 2px solid var(--color-text-body) !important;
          }
          tr {
            border-bottom: 1px solid var(--color-text-body) !important;
          }
          td {
            border-right: 1px solid var(--color-text-body) !important;
          }
        }
      `}</style>
    </div>
  );
}
