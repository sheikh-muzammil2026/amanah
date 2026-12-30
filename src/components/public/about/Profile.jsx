"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export default function Profile() {
  const { t, dir } = useLanguage();
  const { hero } = siteConfig.prospectus;

  const sectionLinks = [
    { href: "#vision", label: t("pages.aboutPage.visionBadge") },
    { href: "#features", label: t("pages.aboutPage.featuresBadge") },
    { href: "#committee", label: t("pages.aboutPage.committeeBadge") },
    { href: "#faculty", label: t("pages.aboutPage.facultyBadge") },
    { href: "#staff", label: t("pages.aboutPage.staffBadge") },
  ];

  return (
    <div dir={dir} className="site-container">
      <div className="relative overflow-hidden rounded-3xl bg-brand-gradient-dark text-white border border-border-soft/25 shadow-xl">
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold-accent/15 blur-3xl" />

        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <p
              dir="rtl"
              lang="ar"
              className="text-gold-accent font-semibold tracking-wide text-base sm:text-lg mb-4"
            >
              {hero.bismillahArabic}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-1 shadow-lg ring-2 ring-gold-accent/60 overflow-hidden shrink-0">
                <Image
                  src={siteConfig.assets.logo}
                  alt={t("common.brandName")}
                  width={80}
                  height={80}
                  priority
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="text-center sm:text-start">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-snug">
                  {t("common.brandName")}
                </h1>
                <p className="text-sm sm:text-base font-semibold text-accent-soft tracking-wide mt-0.5">
                  {t("common.branchName")}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-gold-accent/40 text-amber-200 text-xs sm:text-sm font-bold tracking-wider mb-4">
              <Sparkles className="w-4 h-4 text-gold-accent shrink-0" />
              <span>{t("common.slogan")}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-slate-100 text-xs sm:text-sm font-medium">
              <ShieldCheck className="w-4 h-4 text-accent-soft shrink-0" />
              <span>{t("pages.aboutPage.ethos")}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full mt-8 text-start">
              <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200 mb-2.5">
                    <BookOpen className="w-4 h-4 text-gold-accent shrink-0" />
                    <span>{t("pages.aboutPage.verseLabel")}</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                    {t("pages.aboutPage.verseText")}
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-accent-soft mt-3 pt-2.5 border-t border-white/10">
                  — {t("pages.aboutPage.verseRef")}
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200 mb-2.5">
                    <Quote className="w-4 h-4 text-gold-accent shrink-0" />
                    <span>{t("pages.aboutPage.hadithLabel")}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
                    {t("pages.aboutPage.hadithText")}
                  </p>
                </div>
                <p className="text-xs font-semibold text-accent-soft mt-3 pt-2.5 border-t border-white/10">
                  — {t("pages.aboutPage.hadithRef")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <Link
                href={siteConfig.admissionConfig.formRoute}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-bold text-sm shadow-md transition-all"
              >
                <span>{t("pages.admissionOverview.applyFormBtn")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/admission#fees"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-all"
              >
                <Compass className="w-4 h-4 text-accent-soft" />
                <span>{t("pages.admissionOverview.navFees")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {sectionLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-surface-card border border-border-soft text-primary dark:text-accent-soft hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-2xs"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
