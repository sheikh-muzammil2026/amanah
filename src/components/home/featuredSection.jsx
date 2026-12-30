"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import NightSkyCanvas from "@/components/home/NightSkyCanvas";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const BN_TO_EN = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

function parseBanglaInt(str) {
  const normalized = String(str || "0").replace(/[০-৯]/g, (d) => BN_TO_EN[d] || d);
  const parsed = parseInt(normalized, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function toBanglaDigits(num) {
  return String(num).replace(/\d/g, (d) => BN_DIGITS[Number(d)] || d);
}

export default function FeaturedSections() {
  const { syllabus, counters } = siteConfig.maktab;
  const downloadHref =
    siteConfig.assets.admissionFormPdfUrl || "/admission/form";
  const isPdfExternal =
    /\.pdf$/i.test(downloadHref) || /^https?:\/\//i.test(downloadHref);

  const counterBandRef = useRef(null);
  const targets = counters.items.map((item) => parseBanglaInt(item.count));
  const [displayCounts, setDisplayCounts] = useState(targets);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = counterBandRef.current;
    if (!node || hasAnimatedRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    // On mobile viewports, keep final counters static to prevent scroll-time jank
    if (
      prefersReducedMotion ||
      isMobile ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayCounts(
            targets.map((target) => Math.max(1, Math.round(target * eased))),
          );
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayCounts(targets);
          }
        };
        rafId = window.requestAnimationFrame(step);
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* G. Syllabus Section (#syllabus) */}
      <section
        id="syllabus"
        className="relative py-20 sm:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24 overflow-hidden"
      >
        <div className="as-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* LEFT COLUMN: 5 Pillars + 2-Col Checklist + CTAs (7 Cols) */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-3.5">
                <span className="as-eyebrow">{syllabus.eyebrow}</span>
                <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.26]">
                  {syllabus.headingPrefix} <em>{syllabus.headingAccent}</em>
                </h2>
                <OrnamentalDivider />
                <p className="text-[16px] sm:text-[17px] text-[#52607A] leading-[1.85]">
                  {syllabus.intro}
                </p>
              </div>

              {/* 5 Vertical Arched Islamic Pillar Cards (.as-pillars) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 pt-2">
                {syllabus.pillars.map((pillar) => (
                  <div key={pillar.number} className="as-pillar group">
                    <i className="as-pillar-num not-italic">{pillar.number}</i>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="as-arabic text-[26px] font-bold text-[#9C7426] group-hover:text-[#E6C97F] transition-colors"
                    >
                      {pillar.arabic}
                    </span>
                    <b className="text-[14px] font-semibold text-[#13233B] group-hover:text-white transition-colors leading-snug">
                      {pillar.title}
                    </b>
                  </div>
                ))}
              </div>

              {/* 2-Column Checkmark List ("কাঙ্ক্ষিত যোগ্যতা") */}
              <div className="pt-2 space-y-4">
                <h3 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                  {syllabus.checklistTitle}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {syllabus.checklistItems.map((item) => (
                    <li
                      key={item}
                      className="as-check-item text-[15.5px] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary + Ghost Download Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href={syllabus.enrollCta.href} className="as-btn-navy">
                  <span>{syllabus.enrollCta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {isPdfExternal ? (
                  <a
                    href={downloadHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="as-btn-ghost-light"
                  >
                    <Download className="w-4 h-4 text-[#9C7426]" />
                    <span>{syllabus.downloadCtaLabel}</span>
                  </a>
                ) : (
                  <Link href={downloadHref} className="as-btn-ghost-light">
                    <Download className="w-4 h-4 text-[#9C7426]" />
                    <span>{syllabus.downloadCtaLabel}</span>
                  </Link>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Arch Photo Frame (5 Cols) */}
            <div className="lg:col-span-5 relative px-3 py-3">
              <figure className="as-arch relative z-10 w-full h-[380px] sm:h-[520px] m-0">
                <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
                  <Image
                    src="/teachers_training.jpg"
                    alt="আফটার স্কুল মাকতাব সিলেবাস পাঠদান"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* H. Night-Sky Counters Band (.as-numband) */}
      <section
        ref={counterBandRef}
        className="as-numband as-light relative py-20 sm:py-24 text-white"
      >
        <NightSkyCanvas density={52} />

        <div className="relative z-10 as-container space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <div className="flex justify-center">
              <span className="as-eyebrow as-eyebrow-center">
                {counters.eyebrow}
              </span>
            </div>
            <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.28]">
              {counters.headingPrefix} <em>{counters.headingAccent}</em>
            </h2>
            <OrnamentalDivider light center />
            <p className="text-[15.5px] sm:text-[17px] text-white/75 leading-relaxed">
              {counters.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {counters.items.map((item, idx) => (
              <div key={item.label} className="as-num">
                <div className="flex items-baseline justify-center">
                  <b className="as-disp text-4xl sm:text-5xl lg:text-[60px] font-bold text-white leading-none">
                    {toBanglaDigits(displayCounts[idx] ?? targets[idx])}
                  </b>
                  <i className="as-disp not-italic text-lg sm:text-[22px] font-semibold text-[#E6C97F] ml-1">
                    {item.unit}
                  </i>
                </div>
                <span className="block mt-3 text-sm sm:text-base font-medium text-white/80">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
