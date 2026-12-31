"use client";

import { serverRequest } from "@/lib/serverActionClient";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { KeyRound, X, CheckCircle2, Loader2 } from "lucide-react";
import { YEAR_LEVELS } from "@/lib/studentUtils";
import siteConfig from "@/config/siteConfig";

function extractAdmissionList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return null;
}

function getBatchLabels(req = {}) {
  const slots = [];
  if (req.selectedBatches && typeof req.selectedBatches === "object") {
    Object.values(req.selectedBatches).forEach((val) => {
      if (Array.isArray(val)) {
        val.forEach((s) => {
          if (s && !slots.includes(s)) slots.push(s);
        });
      } else if (typeof val === "string" && val.trim() && !slots.includes(val.trim())) {
        slots.push(val.trim());
      }
    });
  }
  if (slots.length === 0 && req.batch) slots.push(req.batch);
  return slots;
}

function getDepartmentLabels(req = {}) {
  if (Array.isArray(req.interestedDepartments) && req.interestedDepartments.length > 0) {
    return req.interestedDepartments;
  }
  if (req.department) return [req.department];
  const legacy = [];
  if (req.divisionPreHifz?.active) legacy.push("প্রি-হিফজ");
  if (req.divisionHifz?.active) legacy.push("হিফজ");
  if (req.divisionAcademy?.active) legacy.push("একাডেমিক");
  if (req.divisionArabicCourse?.active) legacy.push("আরবি কোর্স");
  return legacy;
}

export default function AdminAdmissionDashboard({ initialData = {} }) {
  const initialList = extractAdmissionList(initialData?.admissions);
  const [admissionRequests, setAdmissionRequests] = useState(
    () => initialList || [],
  );
  const [isLoading, setIsLoading] = useState(() => initialList === null);
  const [actionMessage, setActionMessage] = useState("");

  // Approval + Office Use Modal state
  const [approvalTarget, setApprovalTarget] = useState(null);
  const [approvalForm, setApprovalForm] = useState({
    admissionNo: "",
    formNo: "",
    admissionDate: "",
    yearLevel: "১ম বর্ষ",
    admissionFee: "",
    monthlyFee: "",
    academicCondition: "",
  });
  const [isApproving, setIsApproving] = useState(false);

  useEffect(() => {
    if (initialList !== null) return;
    let active = true;
    serverRequest(`${process.env.NEXT_PUBLIC_SERVER_API}/api/admissions`)
      .then((res) => res.json())
      .then((dataApps) => {
        if (active && dataApps?.success && Array.isArray(dataApps.data)) {
          setAdmissionRequests(dataApps.data);
        }
      })
      .catch((error) => {
        console.error("ডাটা লোড করতে সমস্যা:", error);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialList]);

  const openApprovalModal = (req) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    setApprovalTarget(req);
    setApprovalForm({
      admissionNo:
        req.admissionNo ||
        (req.studentId && req.studentId !== "Pending" ? req.studentId : ""),
      formNo: req.formNo || "",
      admissionDate: req.admissionDate || todayStr,
      yearLevel: req.yearLevel || "১ম বর্ষ",
      admissionFee: req.officeUse?.admissionFee || "",
      monthlyFee: req.officeUse?.monthlyFee || "",
      academicCondition:
        req.officeUse?.academicCondition ||
        req.officeUse?.initialArabicStatus ||
        "",
    });
  };

  // স্ট্যাটাস পরিবর্তনের হ্যান্ডলার (PATCH) — Office Use ডাটা সহ
  const updateStatus = async (id, newStatus, extraPayload = {}) => {
    try {
      const response = await serverRequest(
        `${process.env.NEXT_PUBLIC_SERVER_API}/api/admissions/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus, ...extraPayload }),
        },
      );
      const data = await response.json();

      if (data.success) {
        toast.success(
          newStatus === "Approved" && data.studentId
            ? `আবেদন অনুমোদিত হয়েছে! ভর্তি নং / লগইন আইডি: ${data.studentId}`
            : data.message || `ফরমটি সফলভাবে ${newStatus} করা হয়েছে!`,
        );
        setAdmissionRequests((prev) =>
          prev.map((req) =>
            (req._id?.$oid || req._id) === id
              ? {
                  ...req,
                  status: newStatus,
                  studentId: data.studentId || req.studentId,
                  admissionNo:
                    extraPayload.admissionNo ||
                    data.studentId ||
                    req.admissionNo,
                  formNo: extraPayload.formNo || req.formNo,
                  admissionDate:
                    extraPayload.admissionDate || req.admissionDate,
                  yearLevel: extraPayload.yearLevel || req.yearLevel || "১ম বর্ষ",
                  officeUse: extraPayload.officeUse
                    ? { ...(req.officeUse || {}), ...extraPayload.officeUse }
                    : req.officeUse,
                }
              : req,
          ),
        );
        setActionMessage(data.message);
        setTimeout(() => setActionMessage(""), 6000);
        return true;
      } else {
        toast.error(data.message || "স্ট্যাটাস আপডেট করা যায়নি।");
        return false;
      }
    } catch (error) {
      toast.error("স্ট্যাটাস আপডেট করা যায়নি।");
      return false;
    }
  };

  const handleConfirmApproval = async (e) => {
    e.preventDefault();
    if (!approvalTarget) return;
    const mongoId = approvalTarget._id?.$oid || approvalTarget._id;
    setIsApproving(true);
    const ok = await updateStatus(mongoId, "Approved", {
      admissionNo: approvalForm.admissionNo.trim(),
      formNo: approvalForm.formNo.trim(),
      admissionDate: approvalForm.admissionDate.trim(),
      yearLevel: approvalForm.yearLevel || "১ম বর্ষ",
      officeUse: {
        admissionFee: approvalForm.admissionFee.trim(),
        monthlyFee: approvalForm.monthlyFee.trim(),
        academicCondition: approvalForm.academicCondition.trim(),
        initialArabicStatus: approvalForm.academicCondition.trim(),
      },
    });
    setIsApproving(false);
    if (ok) {
      setApprovalTarget(null);
    }
  };

  // আবেদনপত্র চিরতরে মুছে ফেলার হ্যান্ডলার (DELETE API)
  const deleteAdmissionRequest = async (id) => {
    if (
      confirm(
        "আপনি কি নিশ্চিত যে এই ভর্তি আবেদনপত্রটি চিরতরে মুছে ফেলতে চান?",
      )
    ) {
      try {
        const response = await serverRequest(
          `${process.env.NEXT_PUBLIC_SERVER_API}/api/admissions/${id}`,
          {
            method: "DELETE",
          },
        );
        const data = await response.json();

        if (data.success) {
          setAdmissionRequests((prev) =>
            prev.filter((req) => (req._id?.$oid || req._id) !== id),
          );
          setActionMessage(
            data.message || "আবেদনটি সফলভাবে মুছে ফেলা হয়েছে।",
          );
          setTimeout(() => setActionMessage(""), 4000);
        } else {
          toast.error(data.message || "মুছে ফেলা সম্ভব হয়নি।");
        }
      } catch (error) {
        console.error("ডিলিট করতে সমস্যা:", error);
        toast.error("সার্ভারে সমস্যা হওয়ার কারণে আবেদনটি মুছা যায়নি।");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="text-center p-12 text-sm font-bold text-emerald-900">
        ⏳ ডাটা লোড হচ্ছে...
      </div>
    );
  }

  return (
    <div className="space-y-6 font-bornomala">
      <div className="border-b border-gray-200 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-emerald-900">
            ভর্তি আবেদনপত্র ব্যবস্থাপনা ({siteConfig.name.bn})
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            জমা হওয়া অনলাইন ভর্তি আবেদনসমূহ যাচাই, অফিস কর্তৃক পূরণীয় তথ্য সংযোজন ও অনুমোদন করুন।
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-emerald-900/5 px-4 py-2 rounded-xl w-fit border border-emerald-900/10 text-xs sm:text-sm font-bold text-emerald-900">
          <span>মোট আবেদন রিকোয়েস্ট:</span>
          <span className="bg-emerald-800 text-white px-2.5 py-0.5 rounded-lg text-xs font-black">
            {admissionRequests.length}
          </span>
        </div>
      </div>

      {/* Default Student Portal Credential Policy Notice */}
      <div className="p-3.5 rounded-xl bg-surface-tint border border-border-soft/60 flex items-start gap-2.5 text-xs text-primary">
        <KeyRound className="w-4 h-4 text-accent shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="font-black">অনুমোদন ও ডিফল্ট পোর্টাল লগইন নীতি:</strong>{" "}
          আবেদন অনুমোদন (Approve) করার সময় <strong>অফিস কর্তৃক পূরণীয়</strong> (ভর্তি ফি, মাসিক বেতন ও তা&apos;লীমি অবস্থা) পূরণ করে সংরক্ষণ করুন। অনুমোদনের সাথে সাথে শিক্ষার্থীর সব তথ্য স্টুডেন্ট তালিকায় যুক্ত হবে এবং{" "}
          <strong>শিক্ষার্থী আইডি / ভর্তি নং</strong>-ই প্রাথমিক লগইন আইডি ও ডিফল্ট পাসওয়ার্ড হিসেবে নির্ধারিত হবে।
        </p>
      </div>

      {actionMessage && (
        <div className="p-4 rounded-xl text-xs sm:text-sm font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs transition-all">
          📢 {actionMessage}
        </div>
      )}

      <div className="bg-white border border-emerald-900/10 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-sm font-bold text-gray-700">
            জমা হওয়া অনলাইন ভর্তি ফরমের তালিকা
          </h3>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm text-gray-600 block md:table">
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-gray-200 bg-emerald-900/5 text-emerald-900 font-bold">
                <th className="p-3.5">ফরম / ভর্তি নং</th>
                <th className="p-3.5">শিক্ষার্থীর নাম ও ধরন</th>
                <th className="p-3.5">বিভাগ / কোর্স ও ব্যাচ</th>
                <th className="p-3.5">অভিভাবক ও মোবাইল</th>
                <th className="p-3.5">অফিস ফি (ভর্তি/মাসিক)</th>
                <th className="p-3.5 text-center">স্ট্যাটাস</th>
                <th className="p-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 font-medium block md:table-row-group">
              {admissionRequests.length === 0 ? (
                <tr className="block md:table-row">
                  <td
                    colSpan={7}
                    className="p-8 text-center text-gray-400 text-sm block md:table-cell"
                  >
                    কোনো ভর্তি আবেদনপত্র পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                admissionRequests.map((req) => {
                  const displayAdmissionNo =
                    req.admissionNo ||
                    (req.studentId && req.studentId !== "Pending"
                      ? req.studentId
                      : "অপেক্ষমাণ");
                  const mongoId = req._id?.$oid || req._id;
                  const activeDivisions = getDepartmentLabels(req);
                  const activeBatches = getBatchLabels(req);
                  const studentStatus =
                    req.studentStatus || req.admissionType || "নতুন";
                  const contactPhone =
                    req.fatherMobile || req.guardianMobile || "—";

                  return (
                    <tr
                      key={mongoId}
                      className="hover:bg-gray-50/70 transition-colors block md:table-row p-4 md:p-0 space-y-3 md:space-y-0 border-b border-gray-100 md:border-b-0"
                    >
                      <td className="p-0 md:p-3.5 font-mono font-bold text-gray-900 flex justify-between md:table-cell items-center before:content-['ভর্তি_নং:'] before:md:hidden before:font-sans before:text-gray-400 before:text-[11px]">
                        <div>
                          <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-sm text-xs">
                            {displayAdmissionNo}
                          </span>
                          {req.formNo && (
                            <div className="text-[10px] text-gray-400 font-normal mt-0.5">
                              ফরম: {req.formNo}
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="p-0 md:p-3.5 flex justify-between md:table-cell items-start before:content-['শিক্ষার্থী:'] before:md:hidden before:text-gray-400 before:text-[11px] before:pt-1">
                        <div className="text-right md:text-left">
                          <div className="font-bold text-gray-800">
                            {req.studentNameBangla || req.fullName || "নাম বিহীন"}
                          </div>
                          <div className="flex flex-wrap gap-1 justify-end md:justify-start mt-0.5">
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                              {studentStatus}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/70">
                              {req.yearLevel || "১ম বর্ষ"}
                            </span>
                            {req.gender && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold">
                                {req.gender}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="p-0 md:p-3.5 flex justify-between md:table-cell items-start before:content-['বিভাগ_ও_ব্যাচ:'] before:md:hidden before:text-gray-400 before:text-[11px]">
                        <div className="space-y-1 text-right md:text-left">
                          <div className="flex flex-wrap gap-1 justify-end md:justify-start">
                            {activeDivisions.length > 0 ? (
                              activeDivisions.map((div, index) => (
                                <span
                                  key={index}
                                  className="bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-200/60 whitespace-nowrap"
                                >
                                  {div}
                                </span>
                              ))
                            ) : (
                              <span className="text-gray-400 text-[11px] italic">
                                নির্ধারিত নয়
                              </span>
                            )}
                          </div>
                          {activeBatches.length > 0 && (
                            <div className="flex flex-wrap gap-1 justify-end md:justify-start">
                              {activeBatches.map((b, i) => (
                                <span
                                  key={i}
                                  className="bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded text-[10px] font-semibold border border-amber-200/60"
                                >
                                  🕒 {b}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="p-0 md:p-3.5 flex justify-between md:table-cell items-start before:content-['অভিভাবক:'] before:md:hidden before:text-gray-400 before:text-[11px]">
                        <div className="text-right md:text-left">
                          <div className="text-gray-800 font-semibold">
                            {req.fatherNameBangla ||
                              req.guardianNameAbsentParents ||
                              "—"}
                          </div>
                          <div className="text-gray-500 font-mono text-[11px]">
                            {contactPhone}
                          </div>
                        </div>
                      </td>

                      <td className="p-0 md:p-3.5 flex justify-between md:table-cell items-start before:content-['অফিস_ফি:'] before:md:hidden before:text-gray-400 before:text-[11px]">
                        <div className="text-right md:text-left text-[11px]">
                          <div>
                            ভর্তি:{" "}
                            <strong className="text-emerald-800">
                              {req.officeUse?.admissionFee
                                ? `৳${req.officeUse.admissionFee}`
                                : "—"}
                            </strong>
                          </div>
                          <div>
                            মাসিক:{" "}
                            <strong className="text-emerald-800">
                              {req.officeUse?.monthlyFee
                                ? `৳${req.officeUse.monthlyFee}`
                                : "—"}
                            </strong>
                          </div>
                        </div>
                      </td>

                      <td className="p-0 md:p-3.5 flex justify-between md:table-cell items-center md:text-center before:content-['স্ট্যাটাস:'] before:md:hidden before:text-gray-400 before:text-[11px]">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider
                                        ${
                                          req.status === "Approved"
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                            : req.status === "Rejected"
                                              ? "bg-rose-50 text-rose-700 border-rose-200"
                                              : "bg-amber-50 text-amber-700 border-amber-200"
                                        }`}
                        >
                          {req.status === "Approved"
                            ? "অনুমোদিত"
                            : req.status === "Rejected"
                              ? "বাতিল"
                              : "অপেক্ষমাণ"}
                        </span>
                      </td>

                      <td className="p-0 md:p-3.5 pt-2 md:pt-3.5 flex flex-wrap gap-1.5 md:table-cell md:text-right md:space-x-1 whitespace-nowrap justify-end border-t border-dashed border-gray-100 md:border-t-0">
                        <Link
                          href={`/dashboard/admin/admission/edit/${mongoId}`}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer inline-block text-center flex-1 md:flex-none"
                        >
                          👁️ ভিউ &amp; এডিট
                        </Link>
                        <button
                          disabled={req.status === "Approved"}
                          onClick={() => openApprovalModal(req)}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg disabled:opacity-30 cursor-pointer flex-1 md:flex-none text-center"
                        >
                          ✓ অ্যাপ্রুভ
                        </button>
                        <button
                          disabled={req.status === "Rejected"}
                          onClick={() => updateStatus(mongoId, "Rejected")}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg disabled:opacity-30 cursor-pointer flex-1 md:flex-none text-center"
                        >
                          ✕ রিজেক্ট
                        </button>
                        <button
                          onClick={() => deleteAdmissionRequest(mongoId)}
                          className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer flex-1 md:flex-none text-center"
                        >
                          🗑️ ডিলিট
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Office Use & Approval Modal */}
      {approvalTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-emerald-900/15 max-w-lg w-full overflow-hidden">
            <div className="bg-primary text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-black flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-amber-300" />
                  ভর্তি অনুমোদন — অফিস কর্তৃক পূরণীয়
                </h2>
                <p className="text-[11px] text-emerald-100 mt-0.5">
                  শিক্ষার্থী: <strong>{approvalTarget.studentNameBangla}</strong> (
                  {getDepartmentLabels(approvalTarget).join(", ") || "আফটার স্কুল মাকতাব"})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApprovalTarget(null)}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmApproval} className="p-5 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    ফরম নং
                  </label>
                  <input
                    type="text"
                    value={approvalForm.formNo}
                    onChange={(e) =>
                      setApprovalForm((p) => ({ ...p, formNo: e.target.value }))
                    }
                    placeholder="যেমন: ২০২৬-০১"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    ভর্তি নং (খালি রাখলে অটো)
                  </label>
                  <input
                    type="text"
                    value={approvalForm.admissionNo}
                    onChange={(e) =>
                      setApprovalForm((p) => ({
                        ...p,
                        admissionNo: e.target.value,
                      }))
                    }
                    placeholder="অটো জেনারেট হবে"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    ভর্তির তারিখ
                  </label>
                  <input
                    type="date"
                    value={approvalForm.admissionDate}
                    onChange={(e) =>
                      setApprovalForm((p) => ({
                        ...p,
                        admissionDate: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    বর্ষ (Year Level) *
                  </label>
                  <select
                    value={approvalForm.yearLevel}
                    onChange={(e) =>
                      setApprovalForm((p) => ({
                        ...p,
                        yearLevel: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-primary font-bold"
                  >
                    {YEAR_LEVELS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    ভর্তি ফি (টাকা) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={approvalForm.admissionFee}
                    onChange={(e) =>
                      setApprovalForm((p) => ({
                        ...p,
                        admissionFee: e.target.value,
                      }))
                    }
                    placeholder="যেমন: ২০০০"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    মাসিক বেতন (টাকা) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={approvalForm.monthlyFee}
                    onChange={(e) =>
                      setApprovalForm((p) => ({
                        ...p,
                        monthlyFee: e.target.value,
                      }))
                    }
                    placeholder="যেমন: ১০০০"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {Number(approvalForm.monthlyFee) > 0 && (
                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                  <strong>৩ মাসের অগ্রিম বেতন নীতিমালা:</strong> ভর্তি ফি (৳
                  {Number(approvalForm.admissionFee || 0).toLocaleString("bn-BD")}) + ৩ মাসের অগ্রিম (৳
                  {(Number(approvalForm.monthlyFee || 0) * 3).toLocaleString("bn-BD")}) ={" "}
                  <strong>
                    ৳
                    {(
                      Number(approvalForm.admissionFee || 0) +
                      Number(approvalForm.monthlyFee || 0) * 3
                    ).toLocaleString("bn-BD")}
                  </strong>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  ভর্তিকালীন সময় শিক্ষার্থীর তা&apos;লীমি (আরবী শিক্ষাগত) অবস্থা
                </label>
                <textarea
                  rows={2}
                  value={approvalForm.academicCondition}
                  onChange={(e) =>
                    setApprovalForm((p) => ({
                      ...p,
                      academicCondition: e.target.value,
                    }))
                  }
                  placeholder="যেমন: কায়দা প্রাথমিক / নাজেরা / আমপারা / সূরা মুখস্থ..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setApprovalTarget(null)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={isApproving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs cursor-pointer disabled:opacity-60"
                >
                  {isApproving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4" />
                  )}
                  <span>সংরক্ষণ ও অনুমোদন করুন</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
