"use client";

import { Compass, HeartHandshake, MapPin, Target } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Vision() {
  const { t, dir } = useLanguage();
  const paragraphs = Array.isArray(t("home.about.paragraphs"))
    ? t("home.about.paragraphs")
    : [];

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 sm:mb-12">
        <span className="badge-accent mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>{t("pages.aboutPage.visionBadge")}</span>
        </span>
        <h2 className="heading-primary">{t("pages.aboutPage.visionTitle")}</h2>
        <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-brand-gradient-accent" />
          <div>
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-10 h-10 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft">
                <HeartHandshake className="w-5 h-5" />
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
                {t("pages.aboutPage.guardianBadge")}
              </h3>
            </div>

            <p className="text-base sm:text-lg font-bold text-primary dark:text-accent-soft mb-3">
              {t("pages.aboutPage.greeting")}
            </p>
            <div className="space-y-3 text-sm sm:text-base text-text-body leading-relaxed text-justify">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex-1 bg-brand-gradient text-white rounded-2xl p-6 sm:p-7 shadow-md border border-border-soft/30 relative overflow-hidden">
            <div className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-amber-200 shrink-0">
                  <Target className="w-5 h-5" />
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {t("pages.aboutPage.aimTitle")}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
                {t("pages.aboutPage.aimText")}
              </p>
            </div>
          </div>

          <div className="flex-1 bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
                {t("pages.aboutPage.locationTitle")}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-text-body leading-relaxed text-justify">
              {t("pages.aboutPage.locationText")}
            </p>
            <div className="mt-4 pt-3 border-t border-border-soft/50 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary dark:text-accent-soft">
              <MapPin className="w-4 h-4 text-accent shrink-0" />
              <span>{t("common.address")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
