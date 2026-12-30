"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  ScrollText,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AdmissionRules() {
  const { t, dir } = useLanguage();
  const rawTerms = t("pages.admissionForm.p2.terms");
  const guardianRules = Array.isArray(rawTerms) ? rawTerms.slice(9) : [];

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10">
        <span className="badge-accent mb-3">
          <ScrollText className="w-3.5 h-3.5" />
          <span>{t("pages.admissionOverview.rulesBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.admissionOverview.rulesTitle")}
        </h2>
        <p className="text-sm text-text-muted mt-2 max-w-2xl mx-auto">
          {t("pages.admissionOverview.rulesSubtitle")}
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-surface-card border border-border-soft rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border-soft/60">
            <span className="w-10 h-10 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft shrink-0">
              <Users className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-extrabold text-primary dark:text-accent-soft">
              {t("pages.admissionOverview.navTerms")}
            </h3>
          </div>

          <ul className="space-y-3.5">
            {guardianRules.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70 text-sm text-text-body font-medium leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-5 border-t border-border-soft/60 flex flex-wrap items-center justify-end gap-3">
            <Link
              href="/admission/form"
              className="btn-primary text-xs sm:text-sm py-2.5 px-5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t("pages.admissionOverview.applyFormBtn")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
