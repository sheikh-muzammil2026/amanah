"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, FileCheck2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function RoutineSection() {
  const { t, dir } = useLanguage();

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-8 sm:mb-10 space-y-3">
        <span className="badge-accent">
          <CalendarDays className="w-3.5 h-3.5" />
          <span>{t("pages.academicsPage.routineBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.academicsPage.routineTitle")}
        </h2>
        <p className="text-sm text-text-muted max-w-2xl mx-auto">
          {t("pages.academicsPage.routineSubtitle")}
        </p>
        <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div>
            <span className="w-12 h-12 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft mb-4">
              <CalendarDays className="w-6 h-6" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft mb-2">
              {t("pages.academicsPage.examRoutinePageTitle")}
            </h3>
            <p className="text-sm text-text-body leading-relaxed">
              {t("pages.academicsPage.examRoutinePageSubtitle")}
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/academics/routine/class-wise"
              className="btn-primary text-xs sm:text-sm py-2.5 px-5"
            >
              <span>{t("pages.academicsPage.examRoutineBtn")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>

        <div className="bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div>
            <span className="w-12 h-12 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-accent mb-4">
              <FileCheck2 className="w-6 h-6" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft mb-2">
              {t("menu.results")}
            </h3>
            <p className="text-sm text-text-body leading-relaxed">
              {t("pages.academicsPage.routineSubtitle")}
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/results"
              className="btn-secondary text-xs sm:text-sm py-2.5 px-5"
            >
              <span>{t("pages.academicsPage.resultsPortalBtn")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
