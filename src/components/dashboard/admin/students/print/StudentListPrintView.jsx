"use client";

import React, { forwardRef, useMemo } from "react";
import PrintInstitutionalHeader from "@/components/print/PrintInstitutionalHeader";
import PrintSignatures from "@/components/print/PrintSignatures";
import siteConfig from "@/config/siteConfig";
import {
  compareStudentsByClassAndRoll,
  getMaktabStudentSummary,
  toBengaliDigits,
} from "@/lib/studentUtils";

const StudentListPrintView = forwardRef(function StudentListPrintView(
  { students = [], activeFilters = {}, totalCount = 0, printDate },
  ref,
) {
  const formattedDate = useMemo(() => {
    if (printDate) return printDate;
    try {
      return new Intl.DateTimeFormat("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date());
    } catch {
      return new Date().toLocaleDateString();
    }
  }, [printDate]);

  const filterSummary = useMemo(() => {
    const parts = [];
    parts.push({
      label: "শিক্ষাবর্ষ",
      value:
        activeFilters.selectedSession && activeFilters.selectedSession !== "all"
          ? activeFilters.selectedSession
          : "সকল শিক্ষাবর্ষ",
    });
    if (
      activeFilters.selectedDepartment &&
      activeFilters.selectedDepartment !== "all"
    ) {
      parts.push({
        label: "বিভাগ / কোর্স",
        value: activeFilters.selectedDepartment,
      });
    }
    if (
      activeFilters.selectedYearLevel &&
      activeFilters.selectedYearLevel !== "all"
    ) {
      parts.push({ label: "বর্ষ", value: activeFilters.selectedYearLevel });
    }
    if (activeFilters.selectedBatch && activeFilters.selectedBatch !== "all") {
      parts.push({ label: "ব্যাচ / শিফট", value: activeFilters.selectedBatch });
    }
    if (
      activeFilters.selectedStudentStatus &&
      activeFilters.selectedStudentStatus !== "all"
    ) {
      parts.push({
        label: "ধরন",
        value: activeFilters.selectedStudentStatus,
      });
    }
    if (activeFilters.selectedGender && activeFilters.selectedGender !== "all") {
      parts.push({ label: "লিঙ্গ", value: activeFilters.selectedGender });
    }
    if (activeFilters.searchTerm) {
      parts.push({ label: "অনুসন্ধান", value: `"${activeFilters.searchTerm}"` });
    }
    return parts;
  }, [activeFilters]);

  const sortedStudents = useMemo(() => {
    return [...students].sort(compareStudentsByClassAndRoll);
  }, [students]);

  const summaryStats = useMemo(() => {
    let newCount = 0;
    let oldCount = 0;
    let boyCount = 0;
    let girlCount = 0;
    const deptCounts = {};

    sortedStudents.forEach((student) => {
      const s = getMaktabStudentSummary(student);
      if (s.studentStatus === "পুরাতন") oldCount += 1;
      else newCount += 1;

      if (s.gender === "ছেলে") boyCount += 1;
      else if (s.gender === "মেয়ে" || s.gender === "মেয়ে") girlCount += 1;

      const depts =
        s.departments.length > 0 ? s.departments : [s.departmentLabel];
      depts.forEach((d) => {
        deptCounts[d] = (deptCounts[d] || 0) + 1;
      });
    });

    return {
      total: sortedStudents.length,
      newCount,
      oldCount,
      boyCount,
      girlCount,
      deptCounts,
    };
  }, [sortedStudents]);

  return (
    <div
      ref={ref}
      className="student-list-print-root font-bornomala bg-white text-slate-900 p-4 text-xs"
      style={{ width: "210mm", boxSizing: "border-box" }}
    >
      <PrintInstitutionalHeader
        title={`${siteConfig.name.bn} — অনুমোদিত শিক্ষার্থী তালিকা`}
        subtitle={`প্রিন্টের তারিখ: ${formattedDate}`}
      />

      {/* Filter Summary Strip */}
      <div className="mt-2 mb-3 p-2.5 rounded-lg border border-slate-300 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {filterSummary.map((item, i) => (
            <span key={i}>
              <strong className="text-slate-600">{item.label}:</strong>{" "}
              <span className="font-bold text-slate-900">{item.value}</span>
            </span>
          ))}
        </div>
        <span className="font-black text-emerald-900">
          মোট শিক্ষার্থী: {toBengaliDigits(totalCount || summaryStats.total)} জন
        </span>
      </div>

      {/* Maktab Breakdown Badges */}
      <div className="mb-3 grid grid-cols-4 gap-2 text-[10.5px]">
        <div className="border border-slate-300 rounded-md p-2 text-center">
          <div className="text-slate-500">নতুন শিক্ষার্থী</div>
          <div className="font-black text-sm text-emerald-900">
            {toBengaliDigits(summaryStats.newCount)} জন
          </div>
        </div>
        <div className="border border-slate-300 rounded-md p-2 text-center">
          <div className="text-slate-500">পুরাতন শিক্ষার্থী</div>
          <div className="font-black text-sm text-indigo-900">
            {toBengaliDigits(summaryStats.oldCount)} জন
          </div>
        </div>
        <div className="border border-slate-300 rounded-md p-2 text-center">
          <div className="text-slate-500">ছেলে</div>
          <div className="font-black text-sm text-slate-900">
            {toBengaliDigits(summaryStats.boyCount)} জন
          </div>
        </div>
        <div className="border border-slate-300 rounded-md p-2 text-center">
          <div className="text-slate-500">মেয়ে</div>
          <div className="font-black text-sm text-slate-900">
            {toBengaliDigits(summaryStats.girlCount)} জন
          </div>
        </div>
      </div>

      {/* Department Counts Line */}
      {Object.keys(summaryStats.deptCounts).length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1.5 text-[10px]">
          {Object.entries(summaryStats.deptCounts).map(([dept, count]) => (
            <span
              key={dept}
              className="px-2 py-0.5 rounded border border-slate-300 bg-white font-semibold"
            >
              {dept}: <strong>{toBengaliDigits(count)} জন</strong>
            </span>
          ))}
        </div>
      )}

      {/* Main A4 Table */}
      <table className="w-full border-collapse border border-slate-400 text-[10.5px]">
        <thead>
          <tr className="bg-slate-200 text-slate-900 font-bold">
            <th className="border border-slate-400 px-1.5 py-1.5 text-center w-8">
              ক্রম
            </th>
            <th className="border border-slate-400 px-2 py-1.5 text-left">
              ভর্তি নং
            </th>
            <th className="border border-slate-400 px-2 py-1.5 text-left">
              শিক্ষার্থীর নাম ও পিতা
            </th>
            <th className="border border-slate-400 px-2 py-1.5 text-left">
              বিভাগ / কোর্স
            </th>
            <th className="border border-slate-400 px-2 py-1.5 text-left">
              ব্যাচ / শিফট
            </th>
            <th className="border border-slate-400 px-1.5 py-1.5 text-center">
              নতুন/পুরাতন
            </th>
            <th className="border border-slate-400 px-1.5 py-1.5 text-center">
              লিঙ্গ
            </th>
            <th className="border border-slate-400 px-2 py-1.5 text-left">
              অভিভাবকের মোবাইল
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedStudents.map((student, idx) => {
            const s = getMaktabStudentSummary(student);
            return (
              <tr
                key={student._id || idx}
                className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
              >
                <td className="border border-slate-300 px-1.5 py-1 text-center">
                  {toBengaliDigits(idx + 1)}
                </td>
                <td className="border border-slate-300 px-2 py-1 font-mono font-bold">
                  {s.admissionNo}
                </td>
                <td className="border border-slate-300 px-2 py-1">
                  <div className="font-bold text-slate-900">{s.fullName}</div>
                  <div className="text-[9.5px] text-slate-600">
                    পিতা: {s.guardianName}
                  </div>
                </td>
                <td className="border border-slate-300 px-2 py-1 font-semibold">
                  <div>{s.departmentLabel}</div>
                  <div className="text-[9.5px] text-slate-600">{s.yearLevel}</div>
                </td>
                <td className="border border-slate-300 px-2 py-1">
                  {s.batchLabel}
                </td>
                <td className="border border-slate-300 px-1.5 py-1 text-center">
                  {s.studentStatus}
                </td>
                <td className="border border-slate-300 px-1.5 py-1 text-center">
                  {s.gender}
                </td>
                <td className="border border-slate-300 px-2 py-1 font-mono">
                  {s.guardianMobile}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="mt-8">
        <PrintSignatures />
      </div>
    </div>
  );
});

export default StudentListPrintView;
