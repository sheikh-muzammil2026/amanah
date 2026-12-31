"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import {
  MAKTAB_PLEDGE_TERMS,
  MAKTAB_GUARDIAN_DECLARATION,
} from "@/components/dashboard/shared/admission/maktabAdmissionSchema";

export default function MaktabAdmissionPage2({
  formData,
  onFieldChange,
  onOfficeChange,
  officeEditable = false,
  readOnly = false,
}) {
  const { t, dir, formatNumber } = useLanguage();
  const officeUse = formData?.officeUse || {};
  const rawTerms = t("pages.admissionForm.p2.terms");
  const pledgeTerms =
    Array.isArray(rawTerms) && rawTerms.length > 0
      ? rawTerms
      : MAKTAB_PLEDGE_TERMS;
  const declarationText =
    t("pages.admissionForm.p2.declarationText") || MAKTAB_GUARDIAN_DECLARATION;

  const lineInputClass =
    "w-full border-b border-slate-500 bg-transparent px-1.5 py-0.5 text-[13px] font-semibold text-slate-900 focus:outline-none focus:border-[#0E2A4A] focus:bg-[#FBF7EE]/60 print:border-slate-800 print:bg-transparent disabled:text-slate-700 disabled:cursor-default";

  return (
    <section
      dir={dir}
      className="maktab-a4-page bg-white text-slate-900 p-4 sm:p-7 print:p-[8mm]"
    >
      <div className="border-2 border-[#0E2A4A] rounded-lg p-3.5 sm:p-5 print:p-4 flex flex-col justify-between space-y-5">
        {/* HEADER */}
        <div className="text-center border-b-2 border-[#0E2A4A] pb-3 space-y-1">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
            <span
              dir="rtl"
              lang="ar"
              className="as-arabic text-lg sm:text-xl font-bold !text-[#0E2A4A] leading-tight"
            >
              {siteConfig.name.ar}
            </span>
            <span className="hidden sm:inline text-[#9C7426] font-bold">|</span>
            <span className="font-ubuntu text-xs sm:text-sm font-extrabold tracking-wide text-[#0E2A4A] uppercase">
              {siteConfig.name.en}
            </span>
          </div>
          <p className="text-xs font-bold text-[#9C7426]">
            {t("pages.admissionForm.p2.subtitle")}
          </p>
          <div className="pt-1">
            <span className="inline-block px-6 py-1 rounded-full bg-[#0E2A4A] text-white text-sm sm:text-base font-black tracking-wide print:bg-[#0E2A4A] print:text-white">
              {t("pages.admissionForm.p2.title")}
            </span>
          </div>
        </div>

        {/* 13 BULLETED TERMS */}
        <div className="space-y-2">
          <ol className="space-y-1.5 text-[12.5px] sm:text-[13px] leading-[1.65] text-slate-800">
            {pledgeTerms.map((term, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FBF7EE] border border-[#C79A3E]/60 text-[#0E2A4A] font-black text-[11px] shrink-0 mt-0.5">
                  {formatNumber(idx + 1)}
                </span>
                <span className="font-medium text-justify">{term}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* GUARDIAN DECLARATION */}
        <div className="rounded-md bg-[#FBF7EE] border border-[#C79A3E]/50 p-3.5 sm:p-4 space-y-4 print:bg-slate-50 print:border-slate-400">
          <p className="text-[13px] font-bold text-slate-900 leading-[1.8] text-justify">
            {declarationText}
          </p>

          {!readOnly && (
            <label className="print:hidden flex items-start gap-2.5 text-xs sm:text-[13px] font-extrabold text-[#0E2A4A] cursor-pointer select-none bg-white border border-[#C79A3E]/50 rounded-md px-3 py-2">
              <input
                type="checkbox"
                checked={Boolean(formData.pledgeAccepted)}
                onChange={(e) =>
                  onFieldChange("pledgeAccepted", e.target.checked)
                }
                className="w-4 h-4 mt-0.5 accent-[#0E2A4A] rounded shrink-0 cursor-pointer"
              />
              <span>
                {t("pages.admissionForm.p2.agreeCheckbox")}{" "}
                <span className="text-rose-600">*</span>
              </span>
            </label>
          )}

          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 w-full sm:w-56">
              <span className="shrink-0">{t("examResults.common.date")}:</span>
              <input
                type="date"
                value={formData.guardianSignatureDate || ""}
                onChange={(e) =>
                  onFieldChange("guardianSignatureDate", e.target.value)
                }
                readOnly={readOnly}
                className={lineInputClass}
              />
            </label>

            <div className="w-full sm:w-60 text-center pt-5 sm:pt-0">
              <div className="w-full border-b border-dashed border-slate-700 mb-1" />
              <span className="text-xs font-extrabold text-slate-900">
                {t("pages.admissionForm.p2.guardianSig")}
              </span>
            </div>
          </div>
        </div>

        {/* OFFICE USE */}
        <div className="border-2 border-[#0E2A4A] rounded-md overflow-hidden">
          <div className="bg-[#0E2A4A] text-white px-3 py-1.5 text-center text-xs sm:text-sm font-black tracking-wide">
            {t("pages.admissionForm.p2.officeTitle")}
          </div>

          <div className="p-3.5 sm:p-4 space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-2 font-bold text-slate-800">
                <span className="shrink-0">
                  {t("pages.admissionForm.p2.admissionFee")}
                </span>
                <input
                  type="text"
                  value={officeUse.admissionFee || ""}
                  disabled={!officeEditable || readOnly}
                  onChange={(e) =>
                    onOfficeChange?.("admissionFee", e.target.value)
                  }
                  className={lineInputClass}
                />
              </label>

              <label className="flex items-center gap-2 font-bold text-slate-800">
                <span className="shrink-0">
                  {t("pages.admissionForm.p2.monthlyFee")}
                </span>
                <input
                  type="text"
                  value={officeUse.monthlyFee || ""}
                  disabled={!officeEditable || readOnly}
                  onChange={(e) =>
                    onOfficeChange?.("monthlyFee", e.target.value)
                  }
                  className={lineInputClass}
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 font-bold text-slate-800">
              <span>{t("pages.admissionForm.p2.academicCondition")}</span>
              <textarea
                rows={2}
                value={officeUse.initialArabicStatus || ""}
                disabled={!officeEditable || readOnly}
                onChange={(e) =>
                  onOfficeChange?.("initialArabicStatus", e.target.value)
                }
                className="w-full border border-slate-400 rounded px-2.5 py-1.5 text-[12.5px] font-semibold text-slate-900 bg-transparent focus:outline-none focus:border-[#0E2A4A] resize-none print:border-slate-700 disabled:bg-slate-50/40"
              />
            </label>

            <div className="grid grid-cols-2 gap-8 pt-10">
              <div className="text-center">
                <div className="w-full border-b border-dashed border-slate-700 mb-1" />
                <span className="text-[11.5px] font-extrabold text-slate-900">
                  {t("pages.admissionForm.p2.branchInChargeSig")}
                </span>
              </div>
              <div className="text-center">
                <div className="w-full border-b border-dashed border-slate-700 mb-1" />
                <span className="text-[11.5px] font-extrabold text-slate-900">
                  {t("pages.admissionForm.p2.directorSig")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
