"use client";

import { CheckCircle2, FileCheck2, Shirt } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AdmissionRequirements() {
  const { t, dir } = useLanguage();
  const rawTerms = t("pages.admissionForm.p2.terms");
  const terms = Array.isArray(rawTerms) ? rawTerms : [];

  const checklist = terms.slice(0, 6);
  const dressAndAttendance = terms.slice(6, 10);

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 sm:mb-12">
        <span className="badge-accent mb-3">
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>{t("pages.admissionOverview.docsBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.admissionOverview.docsTitle")}
        </h2>
        <p className="text-sm text-text-muted mt-2 max-w-2xl mx-auto">
          {t("pages.admissionOverview.docsSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-6 bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
              {t("pages.admissionOverview.navFees")}
            </h3>
          </div>
          <ul className="space-y-3">
            {checklist.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70 text-sm text-text-body font-medium leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-accent text-white flex items-center justify-center shrink-0">
              <Shirt className="w-5 h-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
              {t("pages.admissionOverview.navProcess")}
            </h3>
          </div>
          <ul className="space-y-3">
            {dressAndAttendance.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70 text-sm text-text-body font-medium leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
