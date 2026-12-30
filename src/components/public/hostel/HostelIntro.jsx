"use client";

import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Home,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HostelAbout() {
  const { t, dir } = useLanguage();
  const rawCards = t("home.whyDifferent.cards");
  const highlights = Array.isArray(rawCards) ? rawCards.slice(0, 6) : [];

  return (
    <div dir={dir} className="site-container space-y-10">
      <div className="rounded-3xl bg-brand-gradient-dark text-white p-7 sm:p-10 shadow-xl border border-border-soft/30 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-amber-200">
            <Home className="w-4 h-4 text-gold-accent" />
            <span>{t("pages.hostelPage.badge")}</span>
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-snug">
            {t("common.brandName")} — {t("pages.hostelPage.title")}
          </h1>

          <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-3xl mx-auto">
            {t("pages.aboutPage.locationText")}
          </p>

          <p className="text-xs sm:text-sm text-amber-200 font-semibold inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            <span>{t("common.address")}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/admission/form"
              className="btn-primary text-xs sm:text-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t("common.applyNow")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
            <a
              href="#rules"
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              {t("pages.hostelPage.rulesTitle")}
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {highlights.map((item, idx) => (
          <div
            key={item.number || idx}
            className="bg-surface-card border border-border-soft rounded-2xl p-6 shadow-2xs hover:border-accent hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-surface-subtle text-primary dark:text-accent-soft border border-border-soft">
                {item.number}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-primary dark:text-accent-soft mb-2">
              {item.title}
            </h2>
            <p className="text-sm text-text-body leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
