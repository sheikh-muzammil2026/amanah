"use client";

import React, { useState } from "react";
import { askFatwaAction } from "@/actions/assistantActions";
import FatwaSearchBar from "@/components/public/fatwa/FatwaSearchBar";
import FatwaSourcesBadge from "@/components/public/fatwa/FatwaSourcesBadge";
import FatwaDisclaimer from "@/components/public/fatwa/FatwaDisclaimer";
import FatwaAnswerCard from "@/components/public/fatwa/FatwaAnswerCard";
import PageHero from "@/components/public/shared/PageHero";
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
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrow="Fatwa & Guidance"
        titleKey="pages.fatwaPage.title"
        subtitleKey="pages.fatwaPage.subtitle"
      >
        <p
          dir="rtl"
          lang="ar"
          className="as-arabic inline-block px-5 py-1.5 rounded-full bg-white/[0.06] border border-[#E6C97F]/35 text-[#E6C97F] text-sm sm:text-base font-bold"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
      </PageHero>

      <section className="as-container py-10 sm:py-14">
        <FatwaSearchBar onSearch={handleSearch} isLoading={isLoading} />
        <FatwaSourcesBadge sources={sources} />
        <FatwaDisclaimer />
        <FatwaAnswerCard data={data} isLoading={isLoading} error={error} />
      </section>
    </div>
  );
}
