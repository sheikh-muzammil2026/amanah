"use client";

import { useMemo, useState } from "react";
import { BookOpen, BookOpenCheck, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function CoCurricular() {
  const { t, dir } = useLanguage();
  const rawCards = t("home.whyDifferent.cards");
  const cards = Array.isArray(rawCards) ? rawCards.slice(0, 9) : [];

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 space-y-3">
        <span className="badge-accent">
          <BookOpenCheck className="w-3.5 h-3.5" />
          <span>{t("pages.academicsPage.coCurricularBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.academicsPage.coCurricularTitle")}
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {cards.map((item, idx) => (
          <div
            key={item.number || idx}
            className="flex items-start gap-3.5 p-5 rounded-2xl bg-surface-card border border-border-soft hover:border-accent shadow-2xs hover:shadow-md transition-all"
          >
            <span className="w-10 h-10 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft shrink-0 mt-0.5 font-extrabold text-xs">
              {item.number}
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-primary dark:text-accent-soft">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-text-body font-medium mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Syllabus({ initialSyllabus = null }) {
  const { t, dir } = useLanguage();

  const syllabusList = useMemo(() => {
    if (Array.isArray(initialSyllabus?.data) && initialSyllabus.data.length > 0) {
      return initialSyllabus.data;
    }
    if (
      initialSyllabus?.classSubjects &&
      typeof initialSyllabus.classSubjects === "object"
    ) {
      return Object.entries(initialSyllabus.classSubjects).map(
        ([cls, subjects]) => ({
          class: cls,
          department: "",
          subjects: Array.isArray(subjects) ? subjects : [],
        }),
      );
    }
    return [];
  }, [initialSyllabus]);

  const departments = useMemo(
    () =>
      Array.from(
        new Set(syllabusList.map((item) => item.department).filter(Boolean)),
      ),
    [syllabusList],
  );

  const [selectedDept, setSelectedDept] = useState("all");

  const visibleItems = useMemo(() => {
    if (selectedDept === "all") return syllabusList;
    return syllabusList.filter((item) => item.department === selectedDept);
  }, [syllabusList, selectedDept]);

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-8 sm:mb-10 space-y-3">
        <span className="badge-accent">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t("pages.academicsPage.syllabusBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.academicsPage.syllabusTitle")}
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      {departments.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
          <button
            type="button"
            onClick={() => setSelectedDept("all")}
            className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
              selectedDept === "all"
                ? "bg-primary text-white border-primary"
                : "bg-surface-card text-text-body border-border-soft hover:bg-surface-tint"
            }`}
          >
            {t("pages.academicsPage.allDivisions")}
          </button>
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                selectedDept === dept
                  ? "bg-primary text-white border-primary"
                  : "bg-surface-card text-text-body border-border-soft hover:bg-surface-tint"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div className="max-w-2xl mx-auto text-center py-10 px-6 bg-surface-card rounded-2xl border border-dashed border-border-soft">
          <p className="text-sm text-text-muted font-medium">
            {t("pages.academicsPage.syllabusEmpty")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((entry) => (
            <div
              key={entry.class}
              className="bg-surface-card border border-border-soft rounded-2xl p-5 shadow-2xs hover:border-accent transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-border-soft/50">
                <h3 className="text-base sm:text-lg font-extrabold text-primary dark:text-accent-soft">
                  {entry.class}
                </h3>
                {entry.department && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-surface-tint text-primary dark:text-accent-soft border border-border-soft">
                    {entry.department}
                  </span>
                )}
              </div>

              {Array.isArray(entry.subjects) && entry.subjects.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-text-body">
                  {entry.subjects.map((subj, i) => (
                    <li
                      key={`${entry.class}-${i}`}
                      className="flex items-center gap-1.5 bg-surface-subtle px-2.5 py-2 rounded-lg border border-border-soft/60"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="truncate">{subj}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-text-muted">
                  {t("common.noResults")}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
