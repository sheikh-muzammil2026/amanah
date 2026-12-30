"use client";

import {
  Award,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  CalendarHeart,
  CheckSquare,
  GraduationCap,
  HeartHandshake,
  Library,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [
  MonitorPlay,
  GraduationCap,
  BookOpen,
  Sparkles,
  BookMarked,
  HeartHandshake,
  Award,
  Library,
  CheckSquare,
  Trophy,
  Users,
  CalendarHeart,
];

export default function Features() {
  const { t, dir } = useLanguage();
  const rawCards = t("home.whyDifferent.cards");
  const cards = Array.isArray(rawCards) ? rawCards : [];
  const academicCards = cards.slice(0, 6);
  const campusCards = cards.slice(6);

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 sm:mb-12">
        <span className="badge-accent mb-3">
          <span>{t("pages.aboutPage.featuresBadge")}</span>
        </span>
        <h2 className="heading-primary">{t("pages.aboutPage.featuresTitle")}</h2>
        <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      <div className="space-y-10">
        <div className="bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-4 mb-6 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs">
              <BookOpenCheck className="w-5 h-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
              {t("pages.aboutPage.academicGroupTitle")}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {academicCards.map((item, idx) => {
              const IconComponent = ICONS[idx % ICONS.length];
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-surface-subtle border border-border-soft/70 hover:border-accent transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft shrink-0 mt-0.5">
                    <IconComponent className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-primary dark:text-accent-soft">
                      {item.title}
                    </p>
                    <p className="text-xs sm:text-sm text-text-body mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-4 mb-6 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-brand-secondary text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
              {t("pages.aboutPage.campusGroupTitle")}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {campusCards.map((item, idx) => {
              const IconComponent = ICONS[(idx + 6) % ICONS.length];
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-surface-subtle border border-border-soft/70 hover:border-accent transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg bg-surface-tint border border-border-soft flex items-center justify-center text-brand-secondary dark:text-accent-soft shrink-0 mt-0.5">
                    <IconComponent className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-primary dark:text-accent-soft">
                      {item.title}
                    </p>
                    <p className="text-xs sm:text-sm text-text-body mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
