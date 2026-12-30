"use client";

import { AlertCircle, Banknote, BookOpen, Clock, Table2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MAKTAB_DEPARTMENTS,
  MAKTAB_BATCH_COLUMNS,
  MAKTAB_YEAR_LEVELS,
} from "@/components/dashboard/shared/admission/maktabAdmissionSchema";

export default function FeeStructure() {
  const { t, dir } = useLanguage();
  const coursesMap = t("pages.admissionForm.courses");
  const batchesMap = t("pages.admissionForm.batches");
  const yearLevelsMap = t("pages.admissionForm.yearLevels");
  const rawTerms = t("pages.admissionForm.p2.terms");
  const terms = Array.isArray(rawTerms) ? rawTerms : [];

  const trCourse = (label) =>
    coursesMap && typeof coursesMap === "object" && coursesMap[label]
      ? coursesMap[label]
      : label;
  const trBatch = (slot) =>
    batchesMap && typeof batchesMap === "object" && batchesMap[slot]
      ? batchesMap[slot]
      : slot;
  const trYear = (yr) =>
    yearLevelsMap && typeof yearLevelsMap === "object" && yearLevelsMap[yr]
      ? yearLevelsMap[yr]
      : yr;

  return (
    <div dir={dir} className="site-container space-y-8">
      <div className="text-center mb-10 sm:mb-12">
        <span className="badge-accent mb-3">
          <Table2 className="w-3.5 h-3.5" />
          <span>{t("pages.admissionOverview.feesBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.admissionOverview.feesTitle")}
        </h2>
        <p className="text-sm text-text-muted mt-2 max-w-2xl mx-auto">
          {t("pages.admissionOverview.feesSubtitle")}
        </p>
      </div>

      {/* Courses & Year Levels Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {MAKTAB_DEPARTMENTS.map((dept) => {
          const batchCol = MAKTAB_BATCH_COLUMNS.find((c) => c.label === dept.label);
          return (
            <div
              key={dept.id}
              className="bg-surface-card border border-border-soft rounded-2xl p-5 shadow-2xs space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary shrink-0">
                  <BookOpen className="w-4 h-4" />
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-primary dark:text-accent-soft leading-snug">
                  {trCourse(dept.label)}
                </h3>
              </div>

              {batchCol && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {batchCol.slots.map((slot) => (
                    <span
                      key={slot}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border-soft text-[11px] font-semibold text-text-body"
                    >
                      <Clock className="w-3 h-3 text-accent" />
                      <span>{trBatch(slot)}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 5-Year Progression Pills */}
      <div className="bg-surface-card border border-border-soft rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-extrabold text-primary dark:text-accent-soft">
          {t("pages.admissionForm.p1.yearLevel")}
        </span>
        <div className="flex flex-wrap gap-2">
          {MAKTAB_YEAR_LEVELS.map((yr) => (
            <span
              key={yr}
              className="px-3.5 py-1 rounded-full bg-surface-tint border border-border-soft text-xs font-bold text-primary dark:text-accent-soft"
            >
              {trYear(yr)}
            </span>
          ))}
        </div>
      </div>

      {/* Fee Payment Policy Highlight (from Pledge terms 2-4) */}
      {terms.length >= 4 && (
        <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-700/70 p-5 flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </span>
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <Banknote className="w-3.5 h-3.5" />
              <span>{t("pages.admissionOverview.additionalTitle")}</span>
            </p>
            <ul className="space-y-1 text-xs sm:text-sm font-semibold text-amber-950 dark:text-amber-100 list-disc ps-5">
              <li>{terms[1]}</li>
              <li>{terms[2]}</li>
              <li>{terms[3]}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
