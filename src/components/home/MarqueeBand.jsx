"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function MarqueeBand() {
  const { t, dir } = useLanguage();
  const rawItems = t("home.marqueeItems");
  const items = Array.isArray(rawItems) ? rawItems : [];
  const repeated = [...items, ...items];

  return (
    <div
      dir="ltr"
      aria-label="Syllabus Highlights Marquee"
      className="as-band relative w-full py-3.5 sm:py-4 border-y border-[#9C7426]/40 select-none"
    >
      <div className="as-marquee-mask">
        <div className="maktab-marquee-track flex items-center gap-7">
          {repeated.map((text, idx) => (
            <div
              key={`${idx}-${text}`}
              dir={dir}
              className="inline-flex items-center gap-7 whitespace-nowrap"
            >
              <span className="as-disp text-base sm:text-[19px] font-semibold text-[#081B33] tracking-wide">
                {text}
              </span>
              <span aria-hidden="true" className="as-marquee-star" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
