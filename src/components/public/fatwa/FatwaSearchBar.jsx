"use client";

import React, { useState } from "react";
import { Search, Sparkles, X, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SUGGESTIONS_BY_LANG = {
  bn: [
    "নামাজের পর সম্মিলিত মোনাজাতের বিধান",
    "রোজা অবস্থায় ইনজেকশন বা স্যালাইন নেয়া",
    "স্বর্ণ ও জমানো টাকার যাকাত আদায়ের নিয়ম",
    "কাযা নামাজের সঠিক হিসাব ও আদায়ের নিয়ম",
  ],
  en: [
    "Ruling on collective dua after obligatory prayer",
    "Taking an injection or IV drip while fasting",
    "Rules for calculating Zakat on gold and savings",
    "How to calculate and perform Qaza (missed) prayers",
  ],
  ar: [
    "حكم الدعاء الجماعي بعد الصلاة المكتوبة",
    "حكم أخذ الحقنة أو المحلول أثناء الصيام",
    "أحكام حساب زكاة الذهب والمال المدخر",
    "كيفية قضاء الصلوات الفائتة وترتيبها",
  ],
};

export default function FatwaSearchBar({ onSearch, isLoading }) {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState("");
  const suggestions = SUGGESTIONS_BY_LANG[language] || SUGGESTIONS_BY_LANG.bn;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onSearch(query.trim());
  };

  const handleChipClick = (suggestion) => {
    setQuery(suggestion);
    onSearch(suggestion);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center rounded-2xl bg-white border-2 border-border-soft hover:border-accent focus-within:border-accent shadow-md transition-all duration-300">
          <div className="ps-4 sm:ps-5 text-accent shrink-0">
            {isLoading ? (
              <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
            ) : (
              <Search className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={300}
            disabled={isLoading}
            placeholder={t("pages.fatwaPage.searchPlaceholder")}
            className="w-full py-4 sm:py-5 px-3 sm:px-4 text-sm sm:text-base text-text-body bg-transparent focus:outline-hidden placeholder:text-slate-400"
          />

          {query && !isLoading && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1.5 me-2 rounded-full text-slate-400 hover:text-primary hover:bg-surface-tint transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <div className="pe-2 sm:pe-3">
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="btn-primary inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>
                {isLoading
                  ? t("pages.fatwaPage.searching")
                  : t("pages.fatwaPage.askBtn")}
              </span>
            </button>
          </div>
        </div>
      </form>

      <div className="mt-4">
        <div className="flex items-center gap-1.5 mb-2 text-xs font-bold text-primary">
          <span>{t("pages.fatwaPage.examplesTitle")}:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleChipClick(suggestion)}
              disabled={isLoading}
              className="text-xs px-3 py-1.5 rounded-lg bg-surface-tint hover:bg-border-soft/40 text-primary border border-border-soft transition-all duration-200 disabled:opacity-50 cursor-pointer"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
