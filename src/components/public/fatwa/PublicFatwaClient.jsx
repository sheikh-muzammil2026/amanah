"use client";

import React, { useState } from "react";
import { askFatwaAction } from "@/actions/assistantActions";
import FatwaSearchBar from "@/components/public/fatwa/FatwaSearchBar";
import FatwaSourcesBadge from "@/components/public/fatwa/FatwaSourcesBadge";
import FatwaDisclaimer from "@/components/public/fatwa/FatwaDisclaimer";
import FatwaAnswerCard from "@/components/public/fatwa/FatwaAnswerCard";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function FatwaPage({ initialData = {} }) {
  const { t, dir } = useLanguage();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const sources = initialData?.sources?.data || [];

  const handleSearch = async (queryText) => {
    if (!queryText || isLoading) return;

    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const json = await askFatwaAction(queryText);

      if (!json?.ok || !json?.success) {
        setError(json?.error || t("pages.fatwaPage.errorMsg"));
      } else {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fatwa search error:", err);
      setError(t("pages.fatwaPage.errorMsg"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div dir={dir} className="page-wrapper">
      <div className="site-container py-10 sm:py-14">
        <div className="text-center mb-8 sm:mb-12">
          <div
            dir="rtl"
            lang="ar"
            className="inline-block mb-3 px-4 py-1.5 rounded-full bg-surface-tint border border-border-soft text-primary text-xs sm:text-sm font-semibold kufi-custom"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          <h1 className="heading-primary mb-4 flex items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
            <span>{t("pages.fatwaPage.title")}</span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-text-body leading-relaxed">
            {t("pages.fatwaPage.subtitle")}
          </p>
        </div>

        <FatwaSearchBar onSearch={handleSearch} isLoading={isLoading} />
        <FatwaSourcesBadge sources={sources} />
        <FatwaDisclaimer />
        <FatwaAnswerCard data={data} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
}
