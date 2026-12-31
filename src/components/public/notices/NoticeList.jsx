"use client";

import { useState } from "react";
import {
  Bell,
  Calendar,
  Download,
  FileText,
  Paperclip,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import PageHero from "@/components/public/shared/PageHero";

export default function NoticeList({ data }) {
  const { t, dir } = useLanguage();
  const [activeTab, setActiveTab] = useState("all");

  const currentData = data || {
    title: t("pages.notices.title"),
    subtitle: t("pages.notices.subtitle"),
    categories: [
      { id: "all", label: t("pages.notices.categories.all") },
      { id: "exam", label: t("pages.notices.categories.exam") },
      { id: "holiday", label: t("pages.notices.categories.holiday") },
      { id: "general", label: t("pages.notices.categories.general") },
    ],
    list: [],
  };

  const list = Array.isArray(currentData.list) ? currentData.list : [];
  const filteredList =
    activeTab === "all" ? list : list.filter((n) => n.type === activeTab);

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrow="Notice Board"
        title={currentData.title}
        subtitle={currentData.subtitle}
      />

      <section className="as-container py-10 sm:py-14 lg:py-16">
        {/* Underline Category Navigation */}
        <div className="mb-8 sm:mb-10 flex justify-center">
          <div
            className="as-gal-tabs w-full max-w-4xl"
            role="tablist"
            aria-label="Notice categories"
          >
            {currentData.categories?.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`as-gal-tab text-sm sm:text-[15px] ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notices List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredList.map((notice) => (
            <article
              key={notice.id}
              className="as-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-[#0E2A4A] text-[#E6C97F] flex items-center justify-center shrink-0 shadow-xs">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="as-disp text-base sm:text-lg font-bold text-[#13233B] leading-snug">
                    {notice.title}
                  </h2>
                  {notice.description && (
                    <p className="text-xs sm:text-sm text-[#52607A] mt-1.5 line-clamp-2 leading-relaxed">
                      {notice.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-3.5 mt-2.5 text-xs font-semibold text-[#52607A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#9C7426]" />
                      {notice.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Paperclip className="w-3.5 h-3.5 text-[#9C7426]" />
                      {notice.size}
                    </span>
                  </div>
                </div>
              </div>

              {notice.attachmentUrl ? (
                <a
                  href={notice.attachmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="as-btn-navy text-xs sm:text-sm py-2.5 px-5 self-end sm:self-center shrink-0"
                >
                  <Download className="w-4 h-4 text-[#E6C97F]" />
                  <span>
                    {t("pages.notices.download")} / {t("pages.notices.view")}
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7426] self-end sm:self-center px-3.5 py-1.5 bg-[#FBF7EE] border border-[#C79A3E]/35 rounded-full shrink-0">
                  <Bell className="w-3.5 h-3.5" />
                  <span>{t("home.schedule.noticeFallbackTitle")}</span>
                </span>
              )}
            </article>
          ))}

          {filteredList.length === 0 && (
            <div className="as-card p-12 text-center space-y-2.5 border-dashed">
              <Bell className="w-10 h-10 text-[#C79A3E] mx-auto opacity-85" />
              <p className="as-disp text-base font-bold text-[#13233B]">
                {t("pages.notices.emptyTitle")}
              </p>
              <p className="text-xs sm:text-sm text-[#52607A]">
                {t("pages.notices.emptyDesc")}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
