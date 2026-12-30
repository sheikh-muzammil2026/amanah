"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import NightSkyCanvas from "@/components/home/NightSkyCanvas";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

const COUNTER_TARGETS = [30, 40, 99, 10, 6];

export default function FeaturedSections() {
  const { t, dir, formatNumber } = useLanguage();
  const downloadHref =
    siteConfig.assets.admissionFormPdfUrl || "/admission/form";
  const isPdfExternal =
    /\.pdf$/i.test(downloadHref) || /^https?:\/\//i.test(downloadHref);

  const rawPillars = t("home.syllabus.pillars");
  const pillars = Array.isArray(rawPillars) ? rawPillars : [];
  const rawChecklist = t("home.syllabus.checklistItems");
  const checklistItems = Array.isArray(rawChecklist) ? rawChecklist : [];
  const rawCounters = t("home.counters.items");
  const counterItems = Array.isArray(rawCounters) ? rawCounters : [];

  const counterBandRef = useRef(null);
  const [displayCounts, setDisplayCounts] = useState(COUNTER_TARGETS);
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
            COUNTER_TARGETS.map((target) =>
              Math.max(1, Math.round(target * eased)),
            ),
          );
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayCounts(COUNTER_TARGETS);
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
  }, []);

  return (
    <>
      {/* Syllabus Section (#syllabus) */}
      <section
        id="syllabus"
        dir={dir}
        className="relative py-20 sm:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24 overflow-hidden"
      >
        <div className="as-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-3.5">
                <span className="as-eyebrow">{t("home.syllabus.eyebrow")}</span>
                <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.26]">
                  {t("home.syllabus.headingPrefix")}{" "}
                  <em>{t("home.syllabus.headingAccent")}</em>
                </h2>
                <OrnamentalDivider />
                <p className="text-[16px] sm:text-[17px] text-[#52607A] leading-[1.85]">
                  {t("home.syllabus.intro")}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 pt-2">
                {pillars.map((pillar, idx) => (
                  <div key={pillar.number || idx} className="as-pillar group">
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

              <div className="pt-2 space-y-4">
                <h3 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                  {t("home.syllabus.checklistTitle")}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {checklistItems.map((item) => (
                    <li
                      key={item}
                      className="as-check-item text-[15.5px] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/admission#enroll" className="as-btn-navy">
                  <span>{t("home.syllabus.enrollCta")}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                {isPdfExternal ? (
                  <a
                    href={downloadHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="as-btn-ghost-light"
                  >
                    <Download className="w-4 h-4 text-[#9C7426]" />
                    <span>{t("home.syllabus.downloadCta")}</span>
                  </a>
                ) : (
                  <Link href={downloadHref} className="as-btn-ghost-light">
                    <Download className="w-4 h-4 text-[#9C7426]" />
                    <span>{t("home.syllabus.downloadCta")}</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative px-3 py-3">
              <figure className="as-arch relative z-10 w-full h-[380px] sm:h-[520px] m-0">
                <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
                  <Image
                    src="/teachers_training.jpg"
                    alt={t("home.syllabus.imageAlt")}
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

      {/* Night-Sky Counters Band */}
      <section
        ref={counterBandRef}
        dir={dir}
        className="as-numband as-light relative py-20 sm:py-24 text-white"
      >
        <NightSkyCanvas density={52} />

        <div className="relative z-10 as-container space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <div className="flex justify-center">
              <span className="as-eyebrow as-eyebrow-center">
                {t("home.counters.eyebrow")}
              </span>
            </div>
            <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.28]">
              {t("home.counters.headingPrefix")}{" "}
              <em>{t("home.counters.headingAccent")}</em>
            </h2>
            <OrnamentalDivider light center />
            <p className="text-[15.5px] sm:text-[17px] text-white/75 leading-relaxed">
              {t("home.counters.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {counterItems.map((item, idx) => (
              <div key={item.label || idx} className="as-num">
                <div className="flex items-baseline justify-center">
                  <b className="as-disp text-4xl sm:text-5xl lg:text-[60px] font-bold text-white leading-none">
                    {formatNumber(
                      displayCounts[idx] ?? item.count ?? COUNTER_TARGETS[idx],
                    )}
                  </b>
                  {item.unit && (
                    <i className="as-disp not-italic text-lg sm:text-[22px] font-semibold text-[#E6C97F] ms-1">
                      {item.unit}
                    </i>
                  )}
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
