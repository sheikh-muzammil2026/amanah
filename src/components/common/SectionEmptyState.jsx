"use client";

import { Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const DEFAULT_EMPTY_SECTION_MESSAGE =
  "এই সেকশনের তথ্য এখনো প্রস্তুত হয়নি। শীঘ্রই হালনাগাদ করা হবে।";

export default function SectionEmptyState({
  title = "",
  message = "",
  icon: IconComponent = Info,
  className = "",
}) {
  const { t, dir } = useLanguage();
  const resolvedMessage = message || t("common.emptySectionMessage");

  return (
    <div
      dir={dir}
      className={`max-w-2xl mx-auto rounded-3xl bg-surface-card border border-dashed border-[#C79A3E]/45 dark:border-border-soft px-6 py-12 sm:px-10 sm:py-14 text-center shadow-xs space-y-3.5 ${className}`}
    >
      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F7F0E1] dark:bg-surface-tint border border-[#C79A3E]/35 dark:border-border-soft flex items-center justify-center text-[#9C7426] dark:text-accent-soft">
        <IconComponent className="w-7 h-7" />
      </div>
      {title && (
        <h3 className="text-lg sm:text-xl font-black text-primary dark:text-white">
          {title}
        </h3>
      )}
      <p className="text-sm sm:text-base font-medium text-text-muted leading-relaxed">
        {resolvedMessage}
      </p>
    </div>
  );
}
