"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { useReactToPrint } from "react-to-print";
import { ArrowLeft, Printer, CheckCircle2, RotateCcw } from "lucide-react";
import { serverRequest } from "@/lib/serverActionClient";
import MaktabAdmissionPage1 from "@/components/dashboard/shared/admission/MaktabAdmissionPage1";
import MaktabAdmissionPage2 from "@/components/dashboard/shared/admission/MaktabAdmissionPage2";
import { createInitialMaktabAdmissionData } from "@/components/dashboard/shared/admission/maktabAdmissionSchema";

const ADMISSION_PRINT_PAGE_STYLE = `
  @page {
    size: A4 portrait;
    margin: 0mm;
  }
  @media print {
    html, body {
      width: 210mm !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      color: #0f172a !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      font-family: var(--font-family-bn) !important;
    }
    .maktab-a4-page {
      width: 210mm !important;
      min-height: 296mm !important;
      box-sizing: border-box !important;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .maktab-page-break {
      page-break-after: always !important;
      break-after: page !important;
    }
  }
`;

export default function AdmissionFormPage() {
  const [formData, setFormData] = useState(() =>
    createInitialMaktabAdmissionData(),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const printAreaRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: printAreaRef,
    documentTitle: `After-School-Maktab-Admission-${formData.studentNameBangla || "Form"}`,
    pageStyle: ADMISSION_PRINT_PAGE_STYLE,
  });

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNestedChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  };

  const handleToggleDepartment = (deptLabel) => {
    setFormData((prev) => {
      const current = Array.isArray(prev.interestedDepartments)
        ? prev.interestedDepartments
        : [];
      const exists = current.includes(deptLabel);
      return {
        ...prev,
        interestedDepartments: exists
          ? current.filter((d) => d !== deptLabel)
          : [...current, deptLabel],
      };
    });
  };

  const handleToggleBatch = (batchKey, slot) => {
    setFormData((prev) => {
      const currentBatches = prev.selectedBatches || {};
      const currentSlots = Array.isArray(currentBatches[batchKey])
        ? currentBatches[batchKey]
        : [];
      const exists = currentSlots.includes(slot);
      return {
        ...prev,
        selectedBatches: {
          ...currentBatches,
          [batchKey]: exists
            ? currentSlots.filter((s) => s !== slot)
            : [...currentSlots, slot],
        },
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!String(formData.studentNameBangla || "").trim()) {
      toast.error("অনুগ্রহ করে শিক্ষার্থীর পূর্ণ নাম লিখুন।");
      return;
    }
    if (!String(formData.fatherNameBangla || "").trim()) {
      toast.error("অনুগ্রহ করে পিতার নাম লিখুন।");
      return;
    }
    if (
      !String(formData.fatherMobile || "").trim() &&
      !String(formData.guardianMobile || "").trim()
    ) {
      toast.error("অনুগ্রহ করে পিতা বা অভিভাবকের মোবাইল নম্বর প্রদান করুন।");
      return;
    }
    if (!formData.pledgeAccepted) {
      toast.error(
        "ফরম জমা দেওয়ার পূর্বে ২য় পৃষ্ঠার অঙ্গীকার পত্রে সম্মতি চিহ্ন (✓) দিন।",
      );
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        ...formData,
        currentAddress: {
          ...formData.currentAddress,
          village:
            formData.currentAddress?.area ||
            formData.currentAddress?.village ||
            "",
        },
        previousInstitutionName: formData.currentSchool || "",
        previousClass: formData.currentClass || "",
      };

      const response = await serverRequest(
        `${process.env.NEXT_PUBLIC_SERVER_API}/api/admissions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();

      if (data?.success) {
        setSubmittedSuccess(true);
        toast.success(
          (data.message || "ভর্তি ফরমটি সফলভাবে সংরক্ষিত হয়েছে!") +
            " আলহামদুলিল্লাহ!",
        );
      } else {
        toast.error(data?.message || "ভর্তি ফরম জমা দিতে সমস্যা হয়েছে।");
      }
    } catch (error) {
      console.error("Admission submit error:", error);
      toast.error(
        "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না। অনুগ্রহ করে আবার চেষ্টা করুন।",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(createInitialMaktabAdmissionData());
    setSubmittedSuccess(false);
  };

  return (
    <div className="min-h-screen bg-[#F4ECDB]/70 py-6 sm:py-10 px-2 sm:px-4 flex flex-col items-center font-bornomala antialiased print:bg-white print:py-0 print:px-0">
      {/* Top Action Bar */}
      <div className="w-full max-w-[210mm] flex flex-wrap justify-between items-center gap-3 mb-4 print:hidden px-1">
        <Link
          href="/admission"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0E2A4A] hover:text-[#9C7426] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ভর্তি নির্দেশিকাতে ফিরে যান</span>
        </Link>

        <div className="flex items-center gap-2">
          {submittedSuccess && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#C79A3E]/50 bg-white text-[#0E2A4A] hover:bg-[#FBF7EE] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>নতুন ফরম পূরণ</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handlePrint()}
            className="inline-flex items-center gap-1.5 bg-[#0E2A4A] hover:bg-[#1E5A8C] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#E6C97F]" />
            <span>প্রিন্ট / PDF সেভ করুন (২ পৃষ্ঠা A4)</span>
          </button>
        </div>
      </div>

      {/* Submission Success Banner */}
      {submittedSuccess && (
        <div className="w-full max-w-[210mm] mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <p className="font-black">
                আপনার অনলাইন ভর্তি আবেদন সফলভাবে জমা হয়েছে!
              </p>
              <p className="text-emerald-800 mt-0.5">
                আপনি চাইলে এখনই ফরমটি প্রিন্ট বা PDF হিসেবে সংরক্ষণ করে অফিসে জমা দিতে পারবেন।
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handlePrint()}
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            এখনই প্রিন্ট করুন
          </button>
        </div>
      )}

      {/* 2-Page A4 Admission Form + Print Area */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[210mm] bg-white shadow-2xl rounded-xl overflow-hidden border border-[#C79A3E]/35 print:shadow-none print:rounded-none print:border-0"
      >
        <div ref={printAreaRef} className="bg-white">
          <MaktabAdmissionPage1
            formData={formData}
            onFieldChange={handleFieldChange}
            onNestedChange={handleNestedChange}
            onToggleDepartment={handleToggleDepartment}
            onToggleBatch={handleToggleBatch}
          />

          <div className="maktab-page-break" />

          <MaktabAdmissionPage2
            formData={formData}
            onFieldChange={handleFieldChange}
            officeEditable={false}
          />
        </div>

        {/* Submit Footer */}
        <div className="p-5 sm:p-7 bg-[#FBF7EE] border-t border-[#C79A3E]/35 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <p className="text-xs text-[#52607A] text-center sm:text-left">
            সঠিক তথ্য যাচাই করে নিচের বাটনে ক্লিক করে ভর্তি আবেদন জমা দিন।
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#0E2A4A] hover:bg-[#C79A3E] text-white hover:text-[#081B33] font-black text-sm sm:text-base shadow-md transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSubmitting
              ? "সংরক্ষণ হচ্ছে, অপেক্ষা করুন..."
              : "ভর্তি আবেদন জমা দিন"}
          </button>
        </div>
      </form>
    </div>
  );
}
