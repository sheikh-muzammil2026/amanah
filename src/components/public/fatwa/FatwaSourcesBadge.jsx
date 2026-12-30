"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const FALLBACK_SOURCES = [
  { id: "alkawsar", name: "Al-Kawsar", fullName: "Markazud Dawah Al-Islamia Dhaka" },
  { id: "darulifta-deoband", name: "Darul Uloom Deoband", fullName: "Darul Uloom Deoband (Darul Ifta)" },
  { id: "ahlehaqmedia", name: "AhleHaq Media", fullName: "AhleHaq Media" },
  { id: "fatwabd", name: "FatwaBD", fullName: "FatwaBD.com" },
  { id: "islamqa-org", name: "IslamQA (Hanafi)", fullName: "IslamQA Hanafi Fiqh Collection" },
];

export default function FatwaSourcesBadge({ sources }) {
  const { t } = useLanguage();
  const list =
    Array.isArray(sources) && sources.length > 0 ? sources : FALLBACK_SOURCES;

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <div className="flex items-center justify-center gap-2 mb-3">
        <ShieldCheck className="w-5 h-5 text-accent" />
        <span className="text-xs sm:text-sm font-semibold text-primary">
          {t("pages.fatwaPage.sourcesTitle")}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {list.map((source) => (
          <div
            key={source.id}
            title={source.fullName}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border-soft bg-surface-tint text-primary shadow-2xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>{source.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
