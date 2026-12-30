"use client";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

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
    <div dir={dir} className="site-container py-12">
      <div className="text-center mb-10 space-y-3">
        <h2 className="heading-primary flex items-center justify-center gap-2">
          <span className="text-accent">❖</span> {currentData.title}{" "}
          <span className="text-accent">❖</span>
        </h2>
        <p className="text-sm text-text-body max-w-xl mx-auto leading-relaxed">
          {currentData.subtitle}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {currentData.categories?.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`text-xs font-bold px-4 py-2 rounded-full transition-all border cursor-pointer ${
              activeTab === tab.id
                ? "bg-accent text-white border-accent shadow-sm"
                : "bg-white text-text-body border-border-soft hover:bg-surface-tint"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredList.map((notice) => (
          <div
            key={notice.id}
            className="bg-white border border-border-soft p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-surface-tint rounded-xl flex flex-col items-center justify-center text-primary flex-shrink-0 border border-border-soft/50">
                <span className="text-xl">📄</span>
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-primary leading-snug">
                  {notice.title}
                </h4>
                {notice.description && (
                  <p className="text-xs text-text-body mt-1 line-clamp-2">
                    {notice.description}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-1.5 text-[11px] font-medium text-slate-500">
                  <span>📅 {notice.date}</span>
                  <span>💾 {notice.size}</span>
                </div>
              </div>
            </div>
            {notice.attachmentUrl ? (
              <a
                href={notice.attachmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2 px-4 self-end sm:self-center whitespace-nowrap"
              >
                📥 {t("pages.notices.download")} / {t("pages.notices.view")}
              </a>
            ) : (
              <span className="text-xs text-primary self-end sm:self-center font-bold px-3 py-1 bg-surface-tint border border-border-soft rounded-full">
                {t("home.schedule.noticeFallbackTitle")}
              </span>
            )}
          </div>
        ))}
        {filteredList.length === 0 && (
          <div className="text-center py-10 space-y-1.5">
            <p className="text-sm font-bold text-primary">
              {t("pages.notices.emptyTitle")}
            </p>
            <p className="text-xs text-text-muted">
              {t("pages.notices.emptyDesc")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
