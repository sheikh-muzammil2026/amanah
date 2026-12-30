"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  EightPointStarSvg,
  OrnamentalDivider,
} from "@/components/home/OrnamentalDivider";

export default function AboutMaktabSection() {
  const { t, dir } = useLanguage();
  const rawParagraphs = t("home.about.paragraphs");
  const paragraphs = Array.isArray(rawParagraphs) ? rawParagraphs : [];
  const headingSuffix = t("home.about.headingSuffix");

  return (
    <section
      id="about"
      dir={dir}
      className="relative py-20 sm:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24 overflow-hidden"
    >
      <div className="as-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 relative as-picwrap-pat px-3 pt-3 pb-10">
            <figure className="as-arch relative z-10 w-full h-[400px] sm:h-[490px] m-0">
              <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
                <Image
                  src="/assembly1.jpg"
                  alt={t("common.brandFull")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </figure>

            <figure className="absolute right-0 bottom-0 z-20 w-[46%] h-[165px] sm:h-[195px] m-0 rounded-3xl overflow-hidden border-[6px] border-[#FBF7EE] shadow-[0_24px_50px_-20px_rgba(8,27,51,0.45)]">
              <Image
                src="/nice_campas.jpg"
                alt={t("home.about.campusAlt")}
                fill
                sizes="220px"
                className="object-cover"
              />
            </figure>

            <div
              aria-hidden="true"
              className="absolute -left-2 bottom-2 z-20 w-20 h-20 sm:w-24 sm:h-24 text-[#C79A3E] opacity-90"
            >
              <EightPointStarSvg className="as-picstar w-full h-full" />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7 space-y-5">
            <span className="as-eyebrow">{t("home.about.eyebrow")}</span>

            <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.28]">
              {t("home.about.headingPrefix")}{" "}
              <em>{t("home.about.headingAccent")}</em>
              {headingSuffix ? ` ${headingSuffix}` : ""}
            </h2>

            <OrnamentalDivider />

            <div className="space-y-4 text-[16px] sm:text-[17px] text-[#52607A] leading-[1.85]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[#C79A3E]/35 shadow-[0_18px_40px_-26px_rgba(8,27,51,0.4)]">
              <span className="w-12 h-12 rounded-full bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <small className="block text-xs sm:text-[13px] font-semibold text-[#9C7426]">
                  {t("home.about.routineLabel")}
                </small>
                <b className="as-disp block text-[15px] sm:text-[17px] font-semibold text-[#13233B] leading-snug mt-0.5">
                  {t("home.about.routineValue")}
                </b>
              </div>
            </div>

            <blockquote className="ps-4 border-s-[3px] border-[#C79A3E] bg-[#F4ECDB]/65 rounded-e-2xl py-3.5 pe-5 italic text-[15.5px] sm:text-[16.5px] font-medium text-[#13233B] leading-relaxed">
              “{t("home.about.quote")}”
            </blockquote>

            <div className="pt-2">
              <Link href="/our-story" className="as-btn-navy">
                <span>{t("home.about.cta")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
