"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { useReactToPrint } from "react-to-print";
import { Printer, Save } from "lucide-react";
import { serverRequest } from "@/lib/serverActionClient";
import MaktabAdmissionPage1 from "@/components/dashboard/shared/admission/MaktabAdmissionPage1";
import MaktabAdmissionPage2 from "@/components/dashboard/shared/admission/MaktabAdmissionPage2";
import {
  createInitialMaktabAdmissionData,
  hydrateMaktabAdmissionData,
} from "@/components/dashboard/shared/admission/maktabAdmissionSchema";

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

export default function StudentAdmissionEditor({
  id,
  apiEndpoint,
  backHref,
  backLabel,
  redirectHref,
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(() =>
    createInitialMaktabAdmissionData(),
  );
  const formPrintRef = useRef(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    const fetchStudentData = async () => {
      try {
        setIsLoading(true);
        const res = await serverRequest(
          `${process.env.NEXT_PUBLIC_SERVER_API}${apiEndpoint}/${id}`,
        );
        const result = await res.json();

        if (active && result?.success && result.data) {
          setFormData(hydrateMaktabAdmissionData(result.data));
        } else if (active) {
          toast.error("শিক্ষার্থীর তথ্য খুঁজে পাওয়া যায়নি।");
        }
      } catch (error) {
        console.error("তথ্য লোড করতে সমস্যা:", error);
        if (active) toast.error("ডাটাবেজ থেকে তথ্য লোড করা যায়নি।");
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchStudentData();
    return () => {
      active = false;
    };
  }, [id, apiEndpoint]);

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

  const handleOfficeChange = (field, value) => {
    handleNestedChange("officeUse", field, value);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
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

      const res = await serverRequest(
        `${process.env.NEXT_PUBLIC_SERVER_API}${apiEndpoint}/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      if (data?.success) {
        toast.success(
          data.message || "শিক্ষার্থীর তথ্য সফলভাবে আপডেট করা হয়েছে!",
        );
        router.push(redirectHref || backHref);
      } else {
        toast.error(data?.message || "আপডেট করা সম্ভব হয়নি।");
      }
    } catch (error) {
      console.error("আপডেট করতে সমস্যা:", error);
      toast.error("সার্ভারে সমস্যা হওয়ার কারণে তথ্য আপডেট করা যায়নি।");
    } finally {
      setIsSaving(false);
    }
  };

  const reactToPrintFn = useReactToPrint({
    contentRef: formPrintRef,
    documentTitle: `Admission-Form-${formData?.studentNameBangla || formData?.studentId || "Student"}`,
    pageStyle: ADMISSION_PRINT_PAGE_STYLE,
  });

  if (isLoading) {
    return (
      <div className="text-center p-12 text-sm font-bold text-[#0E2A4A]">
        ⏳ শিক্ষার্থীর তথ্য লোড হচ্ছে...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-4 sm:py-10 px-2 sm:px-4 flex flex-col items-center font-bornomala antialiased print:bg-white print:py-0 print:px-0">
      <div className="w-full max-w-[210mm] flex justify-between items-center gap-3 mb-4 print:hidden px-1">
        <Link
          href={backHref}
          className="text-xs sm:text-sm font-bold text-[#0E2A4A] hover:underline flex items-center gap-1"
        >
          {backLabel}
        </Link>
        <button
          type="button"
          onClick={() => reactToPrintFn()}
          className="inline-flex items-center gap-1.5 bg-[#0E2A4A] hover:bg-[#1E5A8C] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-sm transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4 text-[#E6C97F]" />
          <span>প্রিন্ট / PDF সেভ করুন (২ পৃষ্ঠা A4)</span>
        </button>
      </div>

      <form
        onSubmit={handleFormSubmit}
        className="w-full max-w-[210mm] bg-white shadow-2xl rounded-xl overflow-hidden border border-slate-200 print:shadow-none print:rounded-none print:border-0"
      >
        <div ref={formPrintRef} className="bg-white">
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
            onOfficeChange={handleOfficeChange}
            officeEditable={true}
          />
        </div>

        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 text-right print:hidden">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm sm:text-base px-8 py-3 rounded-xl shadow-md transition-colors cursor-pointer w-full sm:w-auto disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? "সংরক্ষণ হচ্ছে..." : "আপডেট সেভ করুন"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
