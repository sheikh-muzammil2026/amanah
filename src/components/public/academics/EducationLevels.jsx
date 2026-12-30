"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Building2, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MAKTAB_DEPARTMENTS,
  MAKTAB_BATCH_COLUMNS,
} from "@/components/dashboard/shared/admission/maktabAdmissionSchema";

export default function EducationLevels() {
  const { t, dir, formatNumber } = useLanguage();
  const coursesMap = t("pages.admissionForm.courses");
  const batchesMap = t("pages.admissionForm.batches");

  const trCourse = (label) =>
    coursesMap && typeof coursesMap === "object" && coursesMap[label]
      ? coursesMap[label]
      : label;
  const trBatch = (slot) =>
    batchesMap && typeof batchesMap === "object" && batchesMap[slot]
      ? batchesMap[slot]
      : slot;

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-8 sm:mb-10">
        <span className="badge-accent mb-3">
          <Building2 className="w-3.5 h-3.5" />
          <span>{t("pages.academicsPage.levelsBadge")}</span>
        </span>
        <h1 className="heading-primary dark:text-accent-soft">
          {t("pages.academicsPage.levelsTitle")}
        </h1>
        <p className="text-sm text-text-muted mt-2 max-w-2xl mx-auto">
          {t("pages.academicsPage.levelsSubtitle")}
        </p>
        <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {MAKTAB_DEPARTMENTS.map((dept, idx) => {
          const batchCol = MAKTAB_BATCH_COLUMNS.find(
            (c) => c.label === dept.label,
          );
          return (
            <article
              key={dept.id}
              className="group bg-surface-card border border-border-soft rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-accent transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-brand-gradient-accent opacity-80 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-surface-tint text-primary dark:text-accent-soft border border-border-soft">
                    {formatNumber(String(idx + 1).padStart(2, "0"))}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-extrabold text-primary dark:text-accent-soft leading-snug mb-3">
                  {trCourse(dept.label)}
                </h2>

                {batchCol && (
                  <div className="flex flex-wrap gap-1.5">
                    {batchCol.slots.map((slot) => (
                      <span
                        key={slot}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-surface-subtle text-primary dark:text-accent-soft border border-border-soft/80"
                      >
                        <Clock className="w-3 h-3 text-accent" />
                        <span>{trBatch(slot)}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3.5 border-t border-border-soft/50 flex justify-end">
                <Link
                  href="/admission/form"
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary dark:text-accent-soft hover:text-accent transition-colors"
                >
                  <span>{t("common.applyNow")}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
