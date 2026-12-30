"use client";

import { Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  EightPointStarSvg,
  OrnamentalDivider,
} from "@/components/home/OrnamentalDivider";

export default function TestimonialsSection() {
  const { t, dir } = useLanguage();
  const rawItems = t("home.testimonials.items");
  const items = Array.isArray(rawItems) ? rawItems : [];

  return (
    <section
      id="testimonials"
      dir={dir}
      className="relative py-20 sm:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24"
    >
      <div className="as-container space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <div className="flex justify-center">
            <span className="as-eyebrow as-eyebrow-center">
              {t("home.testimonials.eyebrow")}
            </span>
          </div>
          <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.28]">
            {t("home.testimonials.headingPrefix")}{" "}
            <em>{t("home.testimonials.headingAccent")}</em>
          </h2>
          <OrnamentalDivider center />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-3">
          {items.map((item, idx) => (
            <figure
              key={idx}
              className="relative m-0 pt-10 px-7 pb-7 rounded-[28px] bg-white border border-[#13233B]/10 flex flex-col gap-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)] hover:border-[#C79A3E]/40"
            >
              <span
                aria-hidden="true"
                className="absolute -top-5 start-7 w-12 h-12 rounded-full grid place-items-center bg-[#C79A3E] text-[#081B33] shadow-[0_12px_26px_-10px_rgba(199,154,62,0.85)]"
              >
                <Quote className="w-5 h-5 fill-current" />
              </span>

              <blockquote className="m-0 p-0 border-0 text-[16px] leading-[1.9] text-[#13233B] flex-1">
                {item.quote}
              </blockquote>

              <figcaption className="flex items-center gap-3.5 pt-4 border-t border-dashed border-[#C79A3E]/45">
                <span className="w-11 h-11 rounded-full grid place-items-center bg-[#0E2A4A] text-[#E6C97F] shrink-0">
                  <EightPointStarSvg className="w-5 h-5" />
                </span>
                <div>
                  <b className="as-disp block text-[16px] font-semibold text-[#13233B] leading-snug">
                    {item.author}
                  </b>
                  <small className="block text-[13px] font-medium text-[#52607A]">
                    {item.role}
                  </small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
