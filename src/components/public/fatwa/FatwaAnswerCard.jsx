"use client";

import React, { useState } from "react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import {
  BookOpen,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  AlertCircle,
  PhoneCall,
  MessageCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function FatwaAnswerCard({ data, isLoading, error }) {
  const { t, formatNumber } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isRefsOpen, setIsRefsOpen] = useState(true);

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto mt-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-emerald-600/10 shadow-lg animate-pulse">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="h-6 w-48 bg-emerald-200/50 rounded-full" />
          <div className="h-6 w-24 bg-gray-200 rounded-full" />
        </div>
        <div className="h-20 bg-emerald-50 rounded-2xl mb-6" />
        <div className="space-y-3 mb-6">
          <div className="h-4 bg-gray-200 rounded-md w-full" />
          <div className="h-4 bg-gray-200 rounded-md w-5/6" />
          <div className="h-4 bg-gray-200 rounded-md w-4/6" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-4xl mx-auto mt-8 p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-center">
        <AlertCircle className="w-8 h-8 text-rose-600 mx-auto mb-2" />
        <p className="text-sm font-medium text-rose-800 dark:text-rose-200">
          {error}
        </p>
      </div>
    );
  }

  if (!data) return null;

  if (!data.found) {
    return (
      <div className="w-full max-w-4xl mx-auto mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-amber-50/90 to-amber-100/40 dark:from-amber-950/40 dark:to-zinc-900 border border-amber-300 shadow-md">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-amber-100 text-amber-700 shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h4 className="text-base sm:text-lg font-bold text-amber-950 dark:text-amber-100 mb-2">
              {t("common.noResults")}
            </h4>
            <p className="text-sm sm:text-base text-amber-900/90 dark:text-amber-200/90 leading-relaxed mb-6 font-medium">
              {data.fallbackMessage || t("pages.fatwaPage.disclaimerText")}
            </p>

            <div className="pt-4 border-t border-amber-200/80 flex flex-wrap gap-3">
              <a
                href={`tel:${siteConfig.contacts.phone?.[0] || siteConfig.contacts.primaryPhone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span dir="ltr">{t("common.phoneDisplay")}</span>
              </a>
              <a
                href={siteConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 text-xs sm:text-sm font-medium transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>{t("common.contactUs")}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleCopy = () => {
    const textToCopy = `${t("pages.fatwaPage.title")} - ${t("common.brandFull")}\n\n${data.summary || ""}\n\n${data.detailedExplanation || ""}\n\n${data.sourceUrl || ""}`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 rounded-3xl bg-white dark:bg-zinc-900 border border-emerald-600/20 shadow-[0_10px_40px_rgba(4,120,87,0.08)] overflow-hidden">
      <div className="bg-brand-gradient text-white px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-600/50 border border-emerald-400/30 text-amber-300">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-wide text-emerald-100 block">
              {t("pages.fatwaPage.answerTitle")}
            </span>
            {data.publisher && (
              <span className="text-xs text-emerald-200/90 font-medium">
                {data.publisher}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-900 text-white text-xs font-medium border border-emerald-600/40 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              <span>{t("common.copied")}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{t("pages.fatwaPage.copyAnswer")}</span>
            </>
          )}
        </button>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {data.sourceTitle && (
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 leading-snug">
            {data.sourceTitle}
          </h3>
        )}

        {data.summary && (
          <div className="p-4 sm:p-5 rounded-2xl bg-surface-tint border-s-4 border-emerald-600 shadow-2xs">
            <p className="text-sm sm:text-base font-semibold text-primary leading-relaxed">
              {data.summary}
            </p>
          </div>
        )}

        {data.detailedExplanation && (
          <div className="text-sm sm:text-base text-gray-800 dark:text-zinc-200 leading-relaxed space-y-3 whitespace-pre-line">
            {data.detailedExplanation}
          </div>
        )}

        {data.references && data.references.length > 0 && (
          <div className="rounded-2xl border border-emerald-600/20 bg-emerald-50/30 overflow-hidden">
            <button
              type="button"
              onClick={() => setIsRefsOpen(!isRefsOpen)}
              className="w-full px-5 py-3.5 flex items-center justify-between text-start hover:bg-emerald-50/70 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-emerald-700" />
                <span className="text-xs sm:text-sm font-bold text-gray-900">
                  {t("pages.fatwaPage.referencesTitle")} (
                  {formatNumber(data.references.length)})
                </span>
              </div>
              {isRefsOpen ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </button>

            {isRefsOpen && (
              <div className="p-4 sm:p-5 pt-0 space-y-2 border-t border-emerald-600/10">
                {data.references.map((ref, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white border border-emerald-600/15 shadow-2xs flex items-start gap-2.5 text-xs sm:text-sm text-gray-800"
                  >
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] shrink-0">
                      {formatNumber(idx + 1)}
                    </span>
                    <span className="leading-relaxed">{ref}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {data.sourceUrl && (
          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <a
              href={data.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-md transition-all"
            >
              <span>{t("common.viewDetails")}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
