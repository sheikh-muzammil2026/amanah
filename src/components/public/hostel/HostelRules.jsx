"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Home,
  ScrollText,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HostelRules() {
  const { t, dir } = useLanguage();
  const rawTerms = t("pages.admissionForm.p2.terms");
  const duties = Array.isArray(rawTerms) ? rawTerms.slice(5) : [];

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 sm:mb-12">
        <span className="badge-accent mb-3">
          <ScrollText className="w-3.5 h-3.5" />
          <span>{t("pages.hostelPage.rulesBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.hostelPage.rulesTitle")}
        </h2>
        <p className="text-sm text-text-muted mt-2 max-w-2xl mx-auto">
          {t("pages.hostelPage.rulesSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" />
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
              {t("pages.hostelPage.rulesTitle")}
            </h3>
          </div>

          <ul className="space-y-3.5">
            {duties.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70 text-sm text-text-body font-medium leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex-1 bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-border-soft/60">
                <span className="w-11 h-11 rounded-xl bg-accent text-white flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </span>
                <h3 className="text-lg font-extrabold text-primary dark:text-accent-soft">
                  {t("pages.admissionOverview.navTerms")}
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-tint border border-border-soft text-xs font-extrabold text-primary dark:text-accent-soft mb-4">
                <Clock className="w-3.5 h-3.5 text-accent" />
                <span>{t("pages.hostelPage.visitingHours")}</span>
              </div>

              <p className="text-sm text-text-body leading-relaxed font-medium">
                {t("pages.admissionForm.p2.declarationText")}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-border-soft/60">
              <Link
                href="/admission#fees"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary dark:text-accent-soft hover:text-accent transition-colors"
              >
                <span>{t("pages.admissionOverview.navFees")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
