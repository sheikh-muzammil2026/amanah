/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { serverRequest } from "@/lib/serverActionClient";
import {
  MAKTAB_DEPARTMENTS,
  MAKTAB_BATCH_COLUMNS,
  MAKTAB_YEAR_LEVELS,
} from "@/components/dashboard/shared/admission/maktabAdmissionSchema";

export default function MaktabAdmissionPage1({
  formData,
  onFieldChange,
  onNestedChange,
  onToggleDepartment,
  onToggleBatch,
  readOnly = false,
}) {
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("শুধুমাত্র ইমেজ ফাইল (JPG/PNG) আপলোড করা যাবে।");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      toast.error("ছবির সাইজ ৩ মেগাবাইটের কম হতে হবে।");
      return;
    }

    try {
      setUploadingPhoto(true);
      const fd = new FormData();
      fd.append("image", file);
      fd.append("folder", "admissions");

      const res = await serverRequest("/api/upload/admission", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      const url = json?.url || json?.data?.display_url || json?.data?.url;
      if (res.ok && json?.success !== false && url) {
        onFieldChange("studentImage", url);
        toast.success("শিক্ষার্থীর ছবি সফলভাবে যুক্ত হয়েছে।");
      } else {
        toast.error(json?.message || "ছবি আপলোড করতে সমস্যা হয়েছে।");
      }
    } catch (err) {
      console.error("Admission photo upload error:", err);
      toast.error("ছবি আপলোড সার্ভারে সংযোগ ব্যর্থ হয়েছে।");
    } finally {
      setUploadingPhoto(false);
    }
  };

  const selectedDepartments = Array.isArray(formData?.interestedDepartments)
    ? formData.interestedDepartments
    : [];
  const selectedBatches = formData?.selectedBatches || {};

  const lineInputClass =
    "w-full border-b border-slate-500 bg-transparent px-1.5 py-0.5 text-[13px] font-semibold text-slate-900 focus:outline-none focus:border-[#0E2A4A] focus:bg-[#FBF7EE]/60 print:border-slate-800 print:bg-transparent";

  return (
    <section className="maktab-a4-page bg-white text-slate-900 font-bornomala p-4 sm:p-7 print:p-[8mm] border-b-2 border-dashed border-slate-200 print:border-b-0">
      {/* Outer Formal Frame */}
      <div className="border-2 border-[#0E2A4A] rounded-lg p-3.5 sm:p-5 print:p-4 space-y-3.5">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 border-b-2 border-[#0E2A4A] pb-3.5">
          {/* Left/Center Institutional Masthead */}
          <div className="flex-1 text-center space-y-1">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
              <span
                dir="rtl"
                lang="ar"
                className="as-arabic text-xl sm:text-2xl font-bold !text-[#0E2A4A] leading-tight"
              >
                معهد دار الأرقم
              </span>
              <span className="hidden sm:inline text-[#9C7426] font-bold">|</span>
              <span className="font-ubuntu text-sm sm:text-base font-extrabold tracking-wide text-[#0E2A4A] uppercase">
                Darul Arqam Institute
              </span>
            </div>

            <p className="text-xs sm:text-[13px] font-bold text-[#9C7426]">
              দারুল আরকাম ইনস্টিটিউট এর তত্ত্বাবধানে পরিচালিত
            </p>

            <h1 className="text-2xl sm:text-3xl font-black text-[#0E2A4A] tracking-tight leading-tight">
              আফটার স্কুল মাকতাব
            </h1>

            {/* Badge + শিক্ষাবর্ষ + নতুন / পুরাতন */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 pt-1.5">
              <span className="inline-block px-4 py-0.5 rounded-full bg-[#0E2A4A] text-white text-xs sm:text-sm font-black tracking-wide print:bg-[#0E2A4A] print:text-white">
                ভর্তি ফরম
              </span>

              <label className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-800">
                <span>শিক্ষাবর্ষ:</span>
                <input
                  type="text"
                  name="sessionYear"
                  value={formData.sessionYear || ""}
                  onChange={(e) => onFieldChange("sessionYear", e.target.value)}
                  readOnly={readOnly}
                  placeholder="২০২৬"
                  className="w-20 text-center border-b border-slate-600 bg-transparent px-1 py-0.5 text-xs sm:text-[13px] font-bold text-slate-900 focus:outline-none focus:border-[#0E2A4A]"
                />
              </label>

              <div className="inline-flex items-center gap-3 text-xs sm:text-[13px] font-bold text-slate-800">
                {["নতুন", "পুরাতন"].map((opt) => (
                  <label
                    key={opt}
                    className="inline-flex items-center gap-1.5 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={formData.admissionType === opt}
                      disabled={readOnly}
                      onChange={() => onFieldChange("admissionType", opt)}
                      className="w-3.5 h-3.5 accent-[#0E2A4A] rounded cursor-pointer"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Top-Right Student Photo Box */}
          <div className="w-[104px] h-[126px] shrink-0 border-2 border-dashed border-[#0E2A4A]/60 rounded-md bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden text-center p-1 print:border-solid print:border-slate-700 print:bg-white">
            {formData.studentImage ? (
              <>
                <img
                  src={formData.studentImage}
                  alt="শিক্ষার্থীর ছবি"
                  className="w-full h-full object-cover rounded-xs"
                />
                {!readOnly && (
                  <button
                    type="button"
                    onClick={() => onFieldChange("studentImage", "")}
                    title="ছবি সরান"
                    className="print:hidden absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center gap-1 text-slate-500">
                {uploadingPhoto ? (
                  <Loader2 className="w-5 h-5 animate-spin text-[#0E2A4A]" />
                ) : (
                  <>
                    <Upload className="w-4 h-4 text-[#0E2A4A] print:hidden" />
                    <span className="text-[10px] leading-tight font-bold text-slate-600">
                      শিক্ষার্থীর ছবি
                      <br />
                      (পাসপোর্ট সাইজ)
                    </span>
                  </>
                )}
                {!readOnly && !uploadingPhoto && (
                  <label className="print:hidden mt-1 px-2 py-0.5 rounded bg-[#0E2A4A] text-white text-[10px] font-bold cursor-pointer hover:bg-[#1E5A8C] transition-colors">
                    আপলোড
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ================= META ROW ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FBF7EE] border border-[#C79A3E]/40 rounded-md px-3 py-2 print:bg-slate-50 print:border-slate-400">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <span className="shrink-0">ফরম নং:</span>
            <input
              type="text"
              value={formData.formNo || ""}
              onChange={(e) => onFieldChange("formNo", e.target.value)}
              readOnly={readOnly}
              placeholder="অফিস পূরণ করবে"
              className={lineInputClass}
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <span className="shrink-0">ভর্তি নং:</span>
            <input
              type="text"
              value={formData.admissionNo || formData.studentId || ""}
              onChange={(e) => onFieldChange("admissionNo", e.target.value)}
              readOnly={readOnly}
              placeholder="অফিস পূরণ করবে"
              className={lineInputClass}
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <span className="shrink-0">ভর্তির তারিখ:</span>
            <input
              type="date"
              value={formData.admissionDate || ""}
              onChange={(e) => onFieldChange("admissionDate", e.target.value)}
              readOnly={readOnly}
              className={lineInputClass}
            />
          </label>
        </div>

        {/* ================= SECTION 1: নাম ও ঠিকানা ================= */}
        <div className="border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0E2A4A] text-white px-3 py-1 text-xs sm:text-[13px] font-black tracking-wide">
            ১. নাম ও ঠিকানা
          </div>
          <div className="p-3 space-y-2.5 text-xs">
            {/* শিক্ষার্থীর পূর্ণ নাম */}
            <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 font-bold text-slate-800">
              <span className="shrink-0">
                শিক্ষার্থীর পূর্ণ নাম <span className="text-rose-600 print:hidden">*</span>:
              </span>
              <input
                type="text"
                required
                value={formData.studentNameBangla || ""}
                onChange={(e) =>
                  onFieldChange("studentNameBangla", e.target.value)
                }
                readOnly={readOnly}
                placeholder="বাংলায় শিক্ষার্থীর পূর্ণ নাম লিখুন"
                className={lineInputClass}
              />
            </label>

            {/* জন্ম তারিখ, বয়স, ছেলে / মেয়ে */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <label className="sm:col-span-5 flex items-center gap-2 font-bold text-slate-800">
                <span className="shrink-0">জন্ম তারিখ:</span>
                <input
                  type="date"
                  value={formData.dateOfBirth || ""}
                  onChange={(e) => onFieldChange("dateOfBirth", e.target.value)}
                  readOnly={readOnly}
                  className={lineInputClass}
                />
              </label>

              <label className="sm:col-span-3 flex items-center gap-2 font-bold text-slate-800">
                <span className="shrink-0">বয়স:</span>
                <input
                  type="text"
                  value={formData.age || ""}
                  onChange={(e) => onFieldChange("age", e.target.value)}
                  readOnly={readOnly}
                  placeholder="যেমন: ৮ বছর"
                  className={lineInputClass}
                />
              </label>

              <div className="sm:col-span-4 flex items-center gap-3 font-bold text-slate-800">
                <span className="shrink-0">লিঙ্গ:</span>
                {["ছেলে", "মেয়ে"].map((g) => (
                  <label
                    key={g}
                    className="inline-flex items-center gap-1.5 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={formData.gender === g}
                      disabled={readOnly}
                      onChange={() => onFieldChange("gender", g)}
                      className="w-3.5 h-3.5 accent-[#0E2A4A] rounded cursor-pointer"
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* বর্তমান ঠিকানা */}
            <div className="pt-1 border-t border-dashed border-slate-200">
              <div className="font-extrabold text-[#0E2A4A] mb-1.5">
                বর্তমান ঠিকানা:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <label className="flex items-center gap-1.5 font-bold text-slate-700">
                  <span className="shrink-0">বাড়ী নং/নাম:</span>
                  <input
                    type="text"
                    value={formData.currentAddress?.house || ""}
                    onChange={(e) =>
                      onNestedChange("currentAddress", "house", e.target.value)
                    }
                    readOnly={readOnly}
                    className={lineInputClass}
                  />
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700">
                  <span className="shrink-0">রোড নং/নাম:</span>
                  <input
                    type="text"
                    value={formData.currentAddress?.road || ""}
                    onChange={(e) =>
                      onNestedChange("currentAddress", "road", e.target.value)
                    }
                    readOnly={readOnly}
                    className={lineInputClass}
                  />
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700">
                  <span className="shrink-0">এলাকা:</span>
                  <input
                    type="text"
                    value={formData.currentAddress?.area || ""}
                    onChange={(e) =>
                      onNestedChange("currentAddress", "area", e.target.value)
                    }
                    readOnly={readOnly}
                    className={lineInputClass}
                  />
                </label>
              </div>
            </div>

            {/* স্থায়ী ঠিকানা */}
            <div className="pt-1 border-t border-dashed border-slate-200">
              <div className="font-extrabold text-[#0E2A4A] mb-1.5">
                স্থায়ী ঠিকানা:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <label className="flex items-center gap-1.5 font-bold text-slate-700">
                  <span className="shrink-0">গ্রাম/মহল্লা:</span>
                  <input
                    type="text"
                    value={formData.permanentAddress?.village || ""}
                    onChange={(e) =>
                      onNestedChange(
                        "permanentAddress",
                        "village",
                        e.target.value,
                      )
                    }
                    readOnly={readOnly}
                    className={lineInputClass}
                  />
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700">
                  <span className="shrink-0">উপজেলা:</span>
                  <input
                    type="text"
                    value={formData.permanentAddress?.thana || ""}
                    onChange={(e) =>
                      onNestedChange(
                        "permanentAddress",
                        "thana",
                        e.target.value,
                      )
                    }
                    readOnly={readOnly}
                    className={lineInputClass}
                  />
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700">
                  <span className="shrink-0">জেলা:</span>
                  <input
                    type="text"
                    value={formData.permanentAddress?.district || ""}
                    onChange={(e) =>
                      onNestedChange(
                        "permanentAddress",
                        "district",
                        e.target.value,
                      )
                    }
                    readOnly={readOnly}
                    className={lineInputClass}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2: কোথায় পড়ে ================= */}
        <div className="border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0E2A4A] text-white px-3 py-1 text-xs sm:text-[13px] font-black tracking-wide">
            ২. কোথায় পড়ে
          </div>
          <div className="p-3 space-y-2.5 text-xs">
            <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 font-bold text-slate-800">
              <span className="shrink-0">
                বর্তমান শিক্ষা প্রতিষ্ঠানের নাম (স্কুল/কিন্ডারগার্টেন):
              </span>
              <input
                type="text"
                value={formData.currentSchool || ""}
                onChange={(e) => onFieldChange("currentSchool", e.target.value)}
                readOnly={readOnly}
                placeholder="স্কুল বা কিন্ডারগার্টেনের নাম"
                className={lineInputClass}
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-2 font-bold text-slate-800">
                <span className="shrink-0">অধ্যয়নরত ক্লাস:</span>
                <input
                  type="text"
                  value={formData.currentClass || ""}
                  onChange={(e) => onFieldChange("currentClass", e.target.value)}
                  readOnly={readOnly}
                  placeholder="যেমন: ৩য় শ্রেণি"
                  className={lineInputClass}
                />
              </label>
              <label className="flex items-center gap-2 font-bold text-slate-800">
                <span className="shrink-0">ক্লাসে অবস্থান:</span>
                <input
                  type="text"
                  value={formData.classPosition || ""}
                  onChange={(e) =>
                    onFieldChange("classPosition", e.target.value)
                  }
                  readOnly={readOnly}
                  placeholder="যেমন: রোল ০৫ / ১ম স্থান"
                  className={lineInputClass}
                />
              </label>
            </div>
          </div>
        </div>

        {/* ================= SECTION 3: আমাদের যে বিভাগ ও কোর্সে পড়তে আগ্রহী ================= */}
        <div className="border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0E2A4A] text-white px-3 py-1 text-xs sm:text-[13px] font-black tracking-wide">
            ৩. আমাদের যে বিভাগ ও কোর্সে পড়তে আগ্রহী
          </div>
          <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
            {MAKTAB_DEPARTMENTS.map((dept) => {
              const checked = selectedDepartments.includes(dept.label);
              return (
                <label
                  key={dept.id}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded border transition-colors cursor-pointer select-none ${
                    checked
                      ? "bg-[#FBF7EE] border-[#C79A3E] text-[#0E2A4A] font-extrabold"
                      : "bg-white border-slate-200 text-slate-800 font-semibold hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={readOnly}
                    onChange={() => onToggleDepartment(dept.label)}
                    className="w-3.5 h-3.5 accent-[#0E2A4A] rounded shrink-0 cursor-pointer"
                  />
                  <span>{dept.label}</span>
                </label>
              );
            })}
          </div>
          {/* বর্ষ (Year Level: ১ম বর্ষ – ৫ম বর্ষ) */}
          <div className="px-3 pb-3 pt-2 border-t border-slate-200 bg-slate-50/70 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-black text-[#0E2A4A] shrink-0">
              ভর্তিচ্ছু বর্ষ (Year Level):
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {MAKTAB_YEAR_LEVELS.map((yr) => {
                const isSelected = (formData.yearLevel || "১ম বর্ষ") === yr;
                return (
                  <label
                    key={yr}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border transition-colors cursor-pointer select-none ${
                      isSelected
                        ? "bg-[#0E2A4A] text-white border-[#0E2A4A] font-bold"
                        : "bg-white text-slate-800 border-slate-300 font-semibold hover:bg-slate-100"
                    }`}
                  >
                    <input
                      type="radio"
                      name="yearLevel"
                      value={yr}
                      checked={isSelected}
                      disabled={readOnly}
                      onChange={() => onFieldChange("yearLevel", yr)}
                      className="w-3 h-3 accent-[#C79A3E] cursor-pointer"
                    />
                    <span>{yr}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= SECTION 4: যে ব্যাচে পড়তে আগ্রহী (4 Color-Coded Vertical Columns) ================= */}
        <div className="border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0E2A4A] text-white px-3 py-1 text-xs sm:text-[13px] font-black tracking-wide">
            ৪. যে ব্যাচে পড়তে আগ্রহী
          </div>
          <div className="p-2.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 print:grid-cols-4 gap-2 text-xs">
            {MAKTAB_BATCH_COLUMNS.map((col) => {
              const colSelected = Array.isArray(selectedBatches[col.key])
                ? selectedBatches[col.key]
                : [];
              return (
                <div
                  key={col.key}
                  className={`flex flex-col sm:flex-row print:flex-row rounded-md border overflow-hidden ${col.border} ${col.lightBg}`}
                >
                  {/* Color-Coded Vertical Label Bar (Horizontal on tiny mobile, Vertical on sm+ & print) */}
                  <div
                    className={`${col.accentBg} text-white font-black text-[11px] px-2 py-1.5 sm:py-2 sm:px-1.5 flex items-center justify-center text-center shrink-0 sm:w-8 print:w-7`}
                  >
                    <span className="sm:[writing-mode:vertical-rl] sm:rotate-180 print:[writing-mode:vertical-rl] print:rotate-180 tracking-wide leading-tight">
                      {col.label}
                    </span>
                  </div>

                  {/* Batch Slot Checkboxes */}
                  <div className="flex-1 p-2 flex flex-col justify-center gap-1.5 bg-white/85">
                    {col.slots.map((slot) => {
                      const isChecked = colSelected.includes(slot);
                      return (
                        <label
                          key={slot}
                          className="flex items-center gap-1.5 text-[11.5px] font-bold text-slate-800 cursor-pointer select-none leading-snug"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            disabled={readOnly}
                            onChange={() => onToggleBatch(col.key, slot)}
                            className="w-3.5 h-3.5 accent-[#0E2A4A] rounded shrink-0 cursor-pointer"
                          />
                          <span>{slot}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 5: অভিভাবক ================= */}
        <div className="border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0E2A4A] text-white px-3 py-1 text-xs sm:text-[13px] font-black tracking-wide">
            ৫. অভিভাবক
          </div>
          <div className="p-3 space-y-2.5 text-xs">
            {/* পিতার তথ্য */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <label className="sm:col-span-5 flex items-center gap-1.5 font-bold text-slate-800">
                <span className="shrink-0">
                  পিতার নাম <span className="text-rose-600 print:hidden">*</span>:
                </span>
                <input
                  type="text"
                  required
                  value={formData.fatherNameBangla || ""}
                  onChange={(e) =>
                    onFieldChange("fatherNameBangla", e.target.value)
                  }
                  readOnly={readOnly}
                  className={lineInputClass}
                />
              </label>
              <label className="sm:col-span-3 flex items-center gap-1.5 font-bold text-slate-800">
                <span className="shrink-0">পেশা:</span>
                <input
                  type="text"
                  value={formData.fatherProfession || ""}
                  onChange={(e) =>
                    onFieldChange("fatherProfession", e.target.value)
                  }
                  readOnly={readOnly}
                  className={lineInputClass}
                />
              </label>
              <label className="sm:col-span-4 flex items-center gap-1.5 font-bold text-slate-800">
                <span className="shrink-0">
                  মোবাইল <span className="text-rose-600 print:hidden">*</span>:
                </span>
                <input
                  type="tel"
                  required
                  value={formData.fatherMobile || ""}
                  onChange={(e) => onFieldChange("fatherMobile", e.target.value)}
                  readOnly={readOnly}
                  placeholder="01XXXXXXXXX"
                  className={`${lineInputClass} font-ubuntu`}
                />
              </label>
            </div>

            {/* বর্তমান অভিভাবকের তথ্য + শিক্ষার্থীর স্বাক্ষর */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-1.5 border-t border-dashed border-slate-200 items-end">
              <div className="sm:col-span-9 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex items-center gap-1.5 font-bold text-slate-800">
                    <span className="shrink-0">বর্তমান অভিভাবকের নাম:</span>
                    <input
                      type="text"
                      value={formData.guardianNameAbsentParents || ""}
                      onChange={(e) =>
                        onFieldChange(
                          "guardianNameAbsentParents",
                          e.target.value,
                        )
                      }
                      readOnly={readOnly}
                      className={lineInputClass}
                    />
                  </label>
                  <label className="flex items-center gap-1.5 font-bold text-slate-800">
                    <span className="shrink-0">সম্পর্ক:</span>
                    <input
                      type="text"
                      value={formData.guardianRelation || ""}
                      onChange={(e) =>
                        onFieldChange("guardianRelation", e.target.value)
                      }
                      readOnly={readOnly}
                      placeholder="যেমন: পিতা / মাতা / চাচা"
                      className={lineInputClass}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex items-center gap-1.5 font-bold text-slate-800">
                    <span className="shrink-0">পেশা:</span>
                    <input
                      type="text"
                      value={formData.guardianProfession || ""}
                      onChange={(e) =>
                        onFieldChange("guardianProfession", e.target.value)
                      }
                      readOnly={readOnly}
                      className={lineInputClass}
                    />
                  </label>
                  <label className="flex items-center gap-1.5 font-bold text-slate-800">
                    <span className="shrink-0">মোবাইল:</span>
                    <input
                      type="tel"
                      value={formData.guardianMobile || ""}
                      onChange={(e) =>
                        onFieldChange("guardianMobile", e.target.value)
                      }
                      readOnly={readOnly}
                      placeholder="01XXXXXXXXX"
                      className={`${lineInputClass} font-ubuntu`}
                    />
                  </label>
                </div>
              </div>

              {/* শিক্ষার্থীর স্বাক্ষর (Signature Line on Right) */}
              <div className="sm:col-span-3 flex flex-col items-center justify-end pt-6 sm:pt-0">
                <div className="w-full border-b border-dashed border-slate-700 mb-1" />
                <span className="text-[11px] font-extrabold text-slate-800">
                  শিক্ষার্থীর স্বাক্ষর
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
