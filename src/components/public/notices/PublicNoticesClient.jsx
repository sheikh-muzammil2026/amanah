"use client";

import React, { useMemo } from "react";
import NoticeList from "@/components/public/notices/NoticeList";
import { useLanguage } from "@/context/LanguageContext";

export default function NoticesPage({ initialData = {} }) {
  const { t, dateLocale } = useLanguage();

  const data = useMemo(() => {
    const noticesPayload = initialData?.notices;
    const rawList = Array.isArray(noticesPayload?.notices)
      ? noticesPayload.notices
      : Array.isArray(noticesPayload?.data)
        ? noticesPayload.data
        : [];

    const formattedList = rawList.map((n) => ({
      id: n._id || n.id,
      type: n.category || "general",
      title: n.title,
      description: n.description,
      date: n.publishDate
        ? new Date(n.publishDate).toLocaleDateString(dateLocale)
        : t("pages.notices.noDate"),
      size: n.attachmentUrl
        ? t("pages.notices.docFile")
        : t("pages.notices.textNotice"),
      attachmentUrl: n.attachmentUrl,
      priority: n.priority,
    }));

    return {
      title: t("pages.notices.title"),
      subtitle: t("pages.notices.subtitle"),
      categories: [
        { id: "all", label: t("pages.notices.categories.all") },
        { id: "exam", label: t("pages.notices.categories.exam") },
        { id: "holiday", label: t("pages.notices.categories.holiday") },
        { id: "admission", label: t("pages.notices.categories.admission") },
        { id: "general", label: t("pages.notices.categories.general") },
        { id: "urgent", label: t("pages.notices.categories.urgent") },
      ],
      list: formattedList,
    };
  }, [initialData, t, dateLocale]);

  return (
    <div className="page-wrapper">
      <NoticeList data={data} />
    </div>
  );
}
