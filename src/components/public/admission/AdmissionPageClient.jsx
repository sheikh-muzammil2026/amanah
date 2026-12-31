"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import {
  PenTool,
  Download,
  FileText,
  FileCheck2,
  UserCheck,
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ArrowDownToLine,
  ArrowRight,
  Loader2,
  FolderCheck,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { submitAdmissionAction } from "@/actions/admissionActions";
import {
  EightPointStarSvg,
  OrnamentalDivider,
} from "@/components/home/OrnamentalDivider";

const STEP_ICONS = [FileText, FileCheck2, UserCheck, GraduationCap];

const INITIAL_FORM = {
  studentName: "",
  fatherName: "",
  studentAge: "",
  mobile: "",
  address: "",
};

export default function AdmissionPageClient() {
  const { t, dir } = useLanguage();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const downloadHref =
    siteConfig.assets?.admissionFormPdfUrl || "/admission/form";
  const isPdfExternal =
    /\.pdf$/i.test(downloadHref) || /^https?:\/\//i.test(downloadHref);

  const rawPillars = t("home.syllabus.pillars");
  const pillars = Array.isArray(rawPillars) ? rawPillars : [];

  const rawOutcomes = t("pages.admissionPage.outcomesList");
  const outcomes = Array.isArray(rawOutcomes) ? rawOutcomes : [];

  const rawSteps = t("pages.admissionPage.steps");
  const steps = Array.isArray(rawSteps) ? rawSteps : [];

  const rawDocs = t("pages.admissionPage.docsItems");
  const docsItems = Array.isArray(rawDocs) ? rawDocs : [];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleScrollToEnroll = (e) => {
    e.preventDefault();
    const el = document.getElementById("enroll");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const studentName = formData.studentName.trim();
    const fatherName = formData.fatherName.trim();
    const studentAge = formData.studentAge.trim();
    const mobile = formData.mobile.trim();
    const address = formData.address.trim();

    if (!studentName) {
      toast.error(t("pages.admissionPage.validation.studentName"));
      return;
    }
    if (!fatherName) {
      toast.error(t("pages.admissionPage.validation.fatherName"));
      return;
    }
    if (!mobile || mobile.length < 6) {
      toast.error(t("pages.admissionPage.validation.mobile"));
      return;
    }
    if (!address) {
      toast.error(t("pages.admissionPage.validation.address"));
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        studentNameBangla: studentName,
        fullName: studentName,
        fatherNameBangla: fatherName,
        studentAge,
        age: studentAge,
        fatherMobile: mobile,
        guardianMobile: mobile,
        currentAddress: {
          area: address,
          village: address,
        },
        presentAddress: address,
        interestedDepartments: ["আফটার স্কুল মাকতাব"],
        sessionYear: siteConfig.academicSession?.currentBn || "২০২৬",
        source: "admission-quick-form",
      };

      const res = await submitAdmissionAction(payload);
      if (res?.ok && res?.payload?.success !== false) {
        setSubmitted(true);
        setFormData(INITIAL_FORM);
        toast.success(t("pages.admissionPage.successTitle"));
      } else {
        toast.error(
          res?.payload?.message ||
            res?.message ||
            t("pages.admissionPage.errorFallback"),
        );
      }
    } catch (err) {
      console.error("Admission quick form error:", err);
      toast.error(t("pages.admissionPage.errorFallback"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      {/* =====================================================================
          SECTION 1: PAGE HERO (as-pagehero style)
         ===================================================================== */}
      <section className="as-pagehero as-light text-white py-14 sm:py-20 lg:py-24">
        <div className="as-container relative z-10 flex flex-col items-center text-center">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs sm:text-sm text-white/75"
          >
            <Link href="/" className="hover:text-[#E6C97F] transition-colors">
              {t("menu.home")}
            </Link>
            <span className="text-[#E6C97F]/60">/</span>
            <span className="font-semibold text-white">
              {t("pages.admissionPage.title")}
            </span>
          </nav>

          {/* Eyebrow */}
          <p className="as-eyebrow as-eyebrow-center text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C97F] mb-2.5">
            {t("pages.admissionPage.eyebrow")}
          </p>

          {/* Main Heading */}
          <h1 className="as-disp as-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            {t("pages.admissionPage.title")}
          </h1>

          {/* Islamic 8-Point Star Ornament Divider (exact as-orn SVG) */}
          <div
            className="as-orn as-orn-light my-5 text-[#E6C97F]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 220 24"
              className="w-48 sm:w-56 h-6 mx-auto"
              fill="none"
            >
              <path
                d="M0 12h82M138 12h82"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M90 12l5-5 5 5-5 5z M120 12l5-5 5 5-5 5z"
                fill="currentColor"
              />
              <polygon
                points="110.00,2.00 112.93,4.93 117.07,4.93 117.07,9.07 120.00,12.00 117.07,14.93 117.07,19.07 112.93,19.07 110.00,22.00 107.07,19.07 102.93,19.07 102.93,14.93 100.00,12.00 102.93,9.07 102.93,4.93 107.07,4.93"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx="110" cy="12" r="2.4" fill="currentColor" />
            </svg>
          </div>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            {t("pages.admissionPage.subtitle")}
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: SYLLABUS — FIVE CORE SUBJECTS (as-pillars style)
         ===================================================================== */}
      <section
        id="syllabus"
        className="relative py-16 sm:py-20 lg:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24 overflow-hidden"
      >
        <div className="as-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Arched Image + Decorative Gold Star */}
            <div className="lg:col-span-5 relative as-picwrap-pat px-3 pt-3 pb-6">
              <figure className="as-arch relative z-10 w-full h-[360px] sm:h-[460px] m-0">
                <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
                  <Image
                    src="/teachers_training.jpg"
                    alt={t("home.syllabus.imageAlt")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              </figure>

              <div
                aria-hidden="true"
                className="absolute -start-2 bottom-0 z-20 w-20 h-20 sm:w-24 sm:h-24 text-[#C79A3E] opacity-90"
              >
                <EightPointStarSvg className="as-picstar w-full h-full" />
              </div>
            </div>

            {/* Right Column: Eyebrow, Heading, Intro & 5 Core Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3.5">
                <span className="as-eyebrow">{t("home.syllabus.eyebrow")}</span>
                <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#13233B] leading-[1.26]">
                  {t("home.syllabus.headingPrefix")}{" "}
                  <em>{t("home.syllabus.headingAccent")}</em>
                </h2>
                <OrnamentalDivider />
                <p className="text-[15.5px] sm:text-[16.5px] text-[#52607A] leading-[1.85]">
                  {t("home.syllabus.intro")}
                </p>
              </div>

              {/* 5 Core Pillar Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 pt-2">
                {pillars.map((pillar, idx) => (
                  <div key={pillar.number || idx} className="as-pillar group">
                    <i className="as-pillar-num not-italic">{pillar.number}</i>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="as-arabic text-[26px] font-bold text-[#9C7426] group-hover:text-[#E6C97F] transition-colors"
                    >
                      {pillar.arabic}
                    </span>
                    <b className="text-[14px] font-semibold text-[#13233B] group-hover:text-white transition-colors leading-snug">
                      {pillar.title}
                    </b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: LEARNING OUTCOMES (কাঙ্ক্ষিত যোগ্যতা — Reversed 2-Column)
         ===================================================================== */}
      <section
        id="outcomes"
        className="relative py-16 sm:py-20 lg:py-24 bg-white border-b border-[#13233B]/10 scroll-mt-24 overflow-hidden"
      >
        <div className="as-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Outcomes Checklist + CTA Buttons */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="space-y-3.5">
                <span className="as-eyebrow">
                  {t("pages.admissionPage.outcomesEyebrow")}
                </span>
                <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#13233B] leading-[1.26]">
                  {t("pages.admissionPage.outcomesPrefix")}{" "}
                  <em>{t("pages.admissionPage.outcomesAccent")}</em>
                </h2>
                <OrnamentalDivider />
              </div>

              {/* 2-Column 13-Item Checklist */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
                {outcomes.map((item, idx) => (
                  <li
                    key={idx}
                    className="as-check-item text-[15px] sm:text-[15.5px] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA Buttons Row */}
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <a
                  href="#enroll"
                  onClick={handleScrollToEnroll}
                  className="as-btn-navy"
                >
                  <PenTool className="w-4 h-4 text-[#E6C97F]" />
                  <span>{t("pages.admissionPage.enrollCta")}</span>
                </a>

                {isPdfExternal ? (
                  <a
                    href={downloadHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="as-btn-ghost-light"
                  >
                    <Download className="w-4 h-4 text-[#9C7426]" />
                    <span>{t("pages.admissionPage.downloadFormCta")}</span>
                  </a>
                ) : (
                  <Link href={downloadHref} className="as-btn-ghost-light">
                    <Download className="w-4 h-4 text-[#9C7426]" />
                    <span>{t("pages.admissionPage.downloadFormCta")}</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Column: Arched Image + Gold Star */}
            <div className="lg:col-span-5 relative as-picwrap-pat px-3 pt-3 pb-6 order-1 lg:order-2">
              <figure className="as-arch relative z-10 w-full h-[360px] sm:h-[480px] m-0">
                <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
                  <Image
                    src="/assembly1.jpg"
                    alt={t("pages.admissionPage.outcomesEyebrow")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              </figure>

              <div
                aria-hidden="true"
                className="absolute -end-2 bottom-0 z-20 w-20 h-20 sm:w-24 sm:h-24 text-[#C79A3E] opacity-90"
              >
                <EightPointStarSvg className="as-picstar w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ADMISSION PROCESS — 4 STEPS & REQUIRED DOCS (as-patterned)
         ===================================================================== */}
      <section
        id="process"
        className="as-patterned py-16 sm:py-20 lg:py-24 border-b border-[#13233B]/10 scroll-mt-24"
      >
        <div className="as-container space-y-12">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <div className="flex justify-center">
              <span className="as-eyebrow as-eyebrow-center">
                {t("pages.admissionPage.processEyebrow")}
              </span>
            </div>
            <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#13233B] leading-[1.26]">
              {t("pages.admissionPage.processPrefix")}{" "}
              <em>{t("pages.admissionPage.processAccent")}</em>
            </h2>
            <OrnamentalDivider center />
            <p className="text-[15.5px] sm:text-[16.5px] text-[#52607A] leading-relaxed">
              {t("pages.admissionPage.processSubtitle")}
            </p>
          </div>

          {/* 4-Column Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {steps.map((step, idx) => {
              const IconComp = STEP_ICONS[idx] || FileText;
              return (
                <div key={step.number || idx} className="as-step space-y-3.5">
                  <span className="as-step-num">{step.number}</span>
                  <div className="as-step-ic">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="as-disp text-lg font-bold text-[#13233B]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#52607A] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Required Documents Box (as-docs) */}
          <div id="requirements" className="as-docs scroll-mt-24">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-3 shrink-0">
                <span className="w-11 h-11 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <FolderCheck className="w-5 h-5" />
                </span>
                <h3 className="as-disp text-base sm:text-lg font-bold text-[#13233B]">
                  {t("pages.admissionPage.docsTitle")}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                {docsItems.map((doc, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FBF7EE] border border-[#C79A3E]/35 text-xs sm:text-sm font-semibold text-[#13233B]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9C7426] shrink-0" />
                    <span>{doc}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: ONLINE APPLICATION FORM & CONTACT (#enroll)
         ===================================================================== */}
      <section
        id="enroll"
        className="relative py-16 sm:py-20 lg:py-24 bg-[#FBF7EE] scroll-mt-24"
      >
        <div className="as-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Heading, PDF Download Card & Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="as-eyebrow">
                  {t("pages.admissionPage.enrollEyebrow")}
                </span>
                <h2 className="as-heading as-disp text-3xl sm:text-4xl font-bold text-[#13233B] leading-[1.26]">
                  {t("pages.admissionPage.enrollPrefix")}{" "}
                  <em>{t("pages.admissionPage.enrollAccent")}</em>
                </h2>
                <OrnamentalDivider />
                <p className="text-[15px] sm:text-[16px] text-[#52607A] leading-relaxed">
                  {t("pages.admissionPage.enrollIntro")}
                </p>
              </div>

              {/* PDF Download Card (as-dl) */}
              {isPdfExternal ? (
                <a
                  href={downloadHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="as-dl group"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#E6C97F] text-[#081B33] grid place-items-center shrink-0">
                    <FileText className="w-6 h-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="as-disp block text-base font-bold text-white leading-snug">
                      {t("pages.admissionPage.pdfCardTitle")}
                    </b>
                    <span className="block text-xs text-white/75 mt-0.5">
                      {t("pages.admissionPage.pdfCardSubtitle")}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#E6C97F] group-hover:text-[#081B33] text-[#E6C97F] grid place-items-center transition-colors shrink-0">
                    <ArrowDownToLine className="w-4 h-4" />
                  </span>
                </a>
              ) : (
                <Link href={downloadHref} className="as-dl group">
                  <span className="w-12 h-12 rounded-2xl bg-[#E6C97F] text-[#081B33] grid place-items-center shrink-0">
                    <FileText className="w-6 h-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <b className="as-disp block text-base font-bold text-white leading-snug">
                      {t("pages.admissionPage.pdfCardTitle")}
                    </b>
                    <span className="block text-xs text-white/75 mt-0.5">
                      {t("pages.admissionPage.pdfCardSubtitle")}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#E6C97F] group-hover:text-[#081B33] text-[#E6C97F] grid place-items-center transition-colors shrink-0">
                    <ArrowDownToLine className="w-4 h-4" />
                  </span>
                </Link>
              )}

              {/* Contact Info List (as-cinfo) */}
              <div className="space-y-2.5">
                <div className="as-cinfo-item">
                  <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-[11px] font-bold uppercase tracking-wide text-[#9C7426]">
                      {t("pages.admissionPage.contactPhoneLabel")}
                    </small>
                    <a
                      href={`tel:${siteConfig.contacts.phone?.[0] || ""}`}
                      dir="ltr"
                      className="text-sm font-bold text-[#13233B] hover:text-[#1E5A8C] transition-colors"
                    >
                      {t("common.phoneDisplay")}
                    </a>
                  </div>
                </div>

                <div className="as-cinfo-item">
                  <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-[11px] font-bold uppercase tracking-wide text-[#9C7426]">
                      {t("pages.admissionPage.contactEmailLabel")}
                    </small>
                    <a
                      href={
                        siteConfig.contacts.emailHref ||
                        `mailto:${siteConfig.contacts.email}`
                      }
                      className="text-sm font-bold text-[#13233B] hover:text-[#1E5A8C] transition-colors break-all"
                    >
                      {siteConfig.contacts.email}
                    </a>
                  </div>
                </div>

                <div className="as-cinfo-item">
                  <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-[11px] font-bold uppercase tracking-wide text-[#9C7426]">
                      {t("pages.admissionPage.contactAddressLabel")}
                    </small>
                    <p className="text-sm font-semibold text-[#13233B] leading-snug">
                      {t("common.address")}
                    </p>
                  </div>
                </div>

                <div className="as-cinfo-item">
                  <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-[11px] font-bold uppercase tracking-wide text-[#9C7426]">
                      {t("pages.admissionPage.contactHoursLabel")}
                    </small>
                    <p className="text-sm font-semibold text-[#13233B]">
                      {t("common.officeHours")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated Application Form Card (as-formcard) */}
            <div className="lg:col-span-7">
              <div className="as-formcard p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#13233B]/10">
                  <div>
                    <h3 className="as-disp text-2xl sm:text-[26px] font-bold text-[#13233B]">
                      {t("pages.admissionPage.formTitle")}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52607A] mt-0.5">
                      {t("pages.admissionPage.formSubtitle")}
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-2xl bg-[#FBF7EE] border border-[#C79A3E]/35 text-[#9C7426] grid place-items-center shrink-0">
                    <PenTool className="w-5 h-5" />
                  </span>
                </div>

                {submitted ? (
                  <div className="py-10 px-4 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto grid place-items-center">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h4 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                      {t("pages.admissionPage.successTitle")}
                    </h4>
                    <p className="text-sm text-[#52607A] max-w-md mx-auto leading-relaxed">
                      {t("pages.admissionPage.successMessage")}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="as-btn-navy cursor-pointer"
                      >
                        {t("pages.admissionPage.submitAnother")}
                      </button>
                      <Link href="/admission/form" className="as-btn-ghost-light">
                        <span>{t("pages.admissionPage.pdfCardTitle")}</span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {/* Student Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="adm-student-name"
                          className="block text-xs sm:text-sm font-bold text-[#13233B]"
                        >
                          {t("pages.admissionPage.fields.studentName")}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="adm-student-name"
                          type="text"
                          required
                          value={formData.studentName}
                          onChange={(e) =>
                            handleChange("studentName", e.target.value)
                          }
                          placeholder={t(
                            "pages.admissionPage.fields.studentNamePlaceholder",
                          )}
                          className="w-full px-4 py-3 rounded-xl border border-[#13233B]/15 bg-[#FBF7EE]/60 text-sm text-[#13233B] placeholder:text-[#52607A]/65 focus:outline-none focus:bg-white focus:border-[#C79A3E] focus:ring-2 focus:ring-[#C79A3E]/25 transition-all"
                        />
                      </div>

                      {/* Father Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="adm-father-name"
                          className="block text-xs sm:text-sm font-bold text-[#13233B]"
                        >
                          {t("pages.admissionPage.fields.fatherName")}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="adm-father-name"
                          type="text"
                          required
                          value={formData.fatherName}
                          onChange={(e) =>
                            handleChange("fatherName", e.target.value)
                          }
                          placeholder={t(
                            "pages.admissionPage.fields.fatherNamePlaceholder",
                          )}
                          className="w-full px-4 py-3 rounded-xl border border-[#13233B]/15 bg-[#FBF7EE]/60 text-sm text-[#13233B] placeholder:text-[#52607A]/65 focus:outline-none focus:bg-white focus:border-[#C79A3E] focus:ring-2 focus:ring-[#C79A3E]/25 transition-all"
                        />
                      </div>

                      {/* Student Age */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="adm-student-age"
                          className="block text-xs sm:text-sm font-bold text-[#13233B]"
                        >
                          {t("pages.admissionPage.fields.studentAge")}
                        </label>
                        <input
                          id="adm-student-age"
                          type="text"
                          value={formData.studentAge}
                          onChange={(e) =>
                            handleChange("studentAge", e.target.value)
                          }
                          placeholder={t(
                            "pages.admissionPage.fields.studentAgePlaceholder",
                          )}
                          className="w-full px-4 py-3 rounded-xl border border-[#13233B]/15 bg-[#FBF7EE]/60 text-sm text-[#13233B] placeholder:text-[#52607A]/65 focus:outline-none focus:bg-white focus:border-[#C79A3E] focus:ring-2 focus:ring-[#C79A3E]/25 transition-all"
                        />
                      </div>

                      {/* Mobile Number */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="adm-mobile"
                          className="block text-xs sm:text-sm font-bold text-[#13233B]"
                        >
                          {t("pages.admissionPage.fields.mobile")}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="adm-mobile"
                          type="tel"
                          required
                          value={formData.mobile}
                          onChange={(e) =>
                            handleChange("mobile", e.target.value)
                          }
                          placeholder={t(
                            "pages.admissionPage.fields.mobilePlaceholder",
                          )}
                          className="w-full px-4 py-3 rounded-xl border border-[#13233B]/15 bg-[#FBF7EE]/60 text-sm text-[#13233B] placeholder:text-[#52607A]/65 focus:outline-none focus:bg-white focus:border-[#C79A3E] focus:ring-2 focus:ring-[#C79A3E]/25 transition-all"
                        />
                      </div>

                      {/* Address (Full Width) */}
                      <div className="sm:col-span-2 space-y-1.5">
                        <label
                          htmlFor="adm-address"
                          className="block text-xs sm:text-sm font-bold text-[#13233B]"
                        >
                          {t("pages.admissionPage.fields.address")}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <textarea
                          id="adm-address"
                          rows={3}
                          required
                          value={formData.address}
                          onChange={(e) =>
                            handleChange("address", e.target.value)
                          }
                          placeholder={t(
                            "pages.admissionPage.fields.addressPlaceholder",
                          )}
                          className="w-full px-4 py-3 rounded-xl border border-[#13233B]/15 bg-[#FBF7EE]/60 text-sm text-[#13233B] placeholder:text-[#52607A]/65 focus:outline-none focus:bg-white focus:border-[#C79A3E] focus:ring-2 focus:ring-[#C79A3E]/25 transition-all resize-none"
                        />
                      </div>
                    </div>

                    {/* Full-Width Primary Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="as-btn-navy w-full py-3.5 text-sm sm:text-base cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{t("pages.admissionPage.submittingBtn")}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#E6C97F]" />
                          <span>{t("pages.admissionPage.submitBtn")}</span>
                        </>
                      )}
                    </button>

                    {/* Link to Full Printable Form */}
                    <div className="pt-1 text-center">
                      <Link
                        href="/admission/form"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E5A8C] hover:text-[#9C7426] transition-colors"
                      >
                        <span>{t("pages.admissionPage.fullFormLink")}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </Link>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
