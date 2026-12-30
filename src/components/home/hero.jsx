"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Clock,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import NightSkyCanvas from "@/components/home/NightSkyCanvas";
import {
  HangingLanternSvg,
  IslamicRosetteSvg,
} from "@/components/home/OrnamentalDivider";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBanglaDigits = (value) =>
  String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] || d);

export default function HeroSection() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const hero = siteConfig.maktab.hero;
  const heroSlides = siteConfig.heroSlides || [];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const totalSlides = heroSlides.length || 1;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="as-hero as-light relative w-full text-white select-none"
    >
      {/* Twinkling Night-Sky Starfield Canvas */}
      <NightSkyCanvas density={78} />

      {/* Main Container */}
      <div className="relative z-10 as-container pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-18 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Islamic Copy & CTAs (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Arabic Bismillah in Amiri */}
            <p
              dir="rtl"
              lang="ar"
              className="as-arabic text-[24px] sm:text-[30px] text-[#E6C97F]"
            >
              {hero.bismillah}
            </p>

            {/* Branch Chip */}
            {(hero.badge || hero.branchBadge) && (
              <div className="as-chip">
                <span className="as-chip-dot" />
                {hero.badge && (
                  <span className="text-xs sm:text-sm font-medium text-white/95">
                    {hero.badge}
                  </span>
                )}
                {hero.branchBadge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C79A3E]/25 border border-[#E6C97F]/40 text-[11px] font-bold text-[#F6E3AE]">
                    {hero.branchBadge}
                  </span>
                )}
              </div>
            )}

            {/* Headline (H1) with Gold Gradient Accent */}
            <div className="space-y-2">
              <h1 className="as-heading as-disp text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-tight leading-[1.18] text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.28)]">
                {hero.headlinePrefix}{" "}
                <em className="italic">{hero.headlineAccent}</em>
              </h1>
              {siteConfig.slogan?.taglineBn && (
                <p className="text-lg sm:text-xl font-bold text-[#F6E3AE] tracking-wide">
                  {siteConfig.slogan.taglineBn}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-base sm:text-[17.5px] text-white/80 leading-[1.85] max-w-xl">
              {hero.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link href={hero.primaryCta.href} className="as-btn-gold">
                <GraduationCap className="w-5 h-5" />
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href={hero.secondaryCta.href} className="as-btn-ghost-dark">
                <span>{hero.secondaryCta.label}</span>
                <ArrowRight className="w-4 h-4 text-[#E6C97F]" />
              </Link>
            </div>

            {/* 3 Light Translucent Quick Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {hero.quickPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 text-xs sm:text-sm font-medium text-white/90 backdrop-blur-xs"
                >
                  <Clock className="w-3.5 h-3.5 text-[#E6C97F] shrink-0" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Islamic Stage (6 Cols) */}
          <div className="lg:col-span-6 relative pt-10 pb-4 sm:px-4">
            {/* Rotating 8-Point Islamic Rosette SVG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] text-[#E6C97F] opacity-25 z-0"
            >
              <IslamicRosetteSvg className="as-rosette w-full h-full" />
            </div>

            {/* Two Glowing Hanging Gold Lanterns */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-12 left-4 z-20"
            >
              <HangingLanternSvg
                idSuffix="hero1"
                className="as-lantern w-11 h-auto"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-14 left-18 z-20"
            >
              <HangingLanternSvg
                idSuffix="hero2"
                className="as-lantern as-lantern-2 w-8 h-auto"
              />
            </div>

            {/* Arched 3-Slide Showcase Frame */}
            <div className="relative z-10 max-w-[540px] mx-auto">
              <div className="as-frame h-[300px] sm:h-[420px] w-full">
                {heroSlides.map((slide, index) => {
                  const isActive = index === currentSlide;
                  return (
                    <figure
                      key={slide.titleBn}
                      className={`absolute inset-0 m-0 transition-opacity duration-1000 ${
                        isActive
                          ? "opacity-100 z-10 as-slide-active"
                          : "opacity-0 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.subtitleBn}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 540px"
                        className="as-slide-img object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#081B33]/20 to-[#081B33]/90 pointer-events-none" />

                      <figcaption
                        className={`absolute left-5 sm:left-7 right-20 bottom-5 sm:bottom-6 z-10 transition-all duration-700 ${
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-3"
                        }`}
                      >
                        <small className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6C97F] text-[#081B33] text-xs font-bold shadow-xs">
                          <Sparkles className="w-3 h-3 shrink-0" />
                          <span>{slide.titleBn}</span>
                        </small>
                        <b className="as-disp block mt-2 text-lg sm:text-2xl font-bold text-white leading-snug drop-shadow">
                          {slide.subtitleBn}
                        </b>
                      </figcaption>
                    </figure>
                  );
                })}

                {/* Bangla Slide Counter (১/৩) */}
                <div className="absolute right-5 sm:right-6 bottom-6 z-20 text-sm text-white/75 font-medium">
                  <b className="as-disp text-xl sm:text-2xl font-bold text-[#E6C97F]">
                    {toBanglaDigits(currentSlide + 1)}
                  </b>
                  <span>/{toBanglaDigits(totalSlides)}</span>
                </div>
              </div>

              {/* 3 Bottom Thumbnail Progress Tabs (.as-thumbs) */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {heroSlides.map((slide, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <button
                      key={slide.titleBn}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`স্লাইড ${idx + 1}: ${slide.subtitleBn}`}
                      className={`relative h-14 sm:h-[72px] rounded-2xl overflow-hidden border-2 bg-[#081B33] cursor-pointer transition-all duration-300 ${
                        isActive
                          ? "opacity-100 border-[#E6C97F] -translate-y-0.5 shadow-lg"
                          : "opacity-55 border-white/15 hover:opacity-85 hover:-translate-y-0.5"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.titleBn}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-[#081B33]/30" />
                      {isActive && (
                        <span
                          key={`bar-${currentSlide}`}
                          className="as-thumb-bar"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Floating Card 1 (Bottom-Left on desktop) */}
              <div className="as-float hidden md:flex absolute -left-8 bottom-24 z-30 max-w-[235px]">
                <span className="w-11 h-11 rounded-2xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <BookOpenCheck className="w-5 h-5" />
                </span>
                <div>
                  <b className="as-disp block text-[17px] font-bold text-[#0E2A4A] leading-tight">
                    {hero.floatingCards[0].title}
                  </b>
                  <span className="block text-[13px] font-medium text-[#52607A] leading-snug mt-0.5">
                    {hero.floatingCards[0].subtitle}
                  </span>
                </div>
              </div>

              {/* Floating Card 2 (Top-Right on desktop) */}
              <div className="as-float as-float-2 hidden md:flex absolute -right-4 top-6 z-30 max-w-[225px]">
                <b className="as-disp text-4xl font-bold text-[#9C7426] leading-none shrink-0">
                  {hero.floatingCards[1].title}
                </b>
                <span className="block text-[13px] font-semibold text-[#13233B] leading-snug">
                  {hero.floatingCards[1].subtitle}
                </span>
              </div>

              {/* Mobile Compact Floating Cards Row */}
              <div className="grid grid-cols-2 gap-3 mt-4 md:hidden">
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/95 text-[#13233B] shadow-lg">
                  <span className="w-9 h-9 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                    <BookOpenCheck className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <b className="as-disp block text-sm font-bold text-[#0E2A4A] leading-tight">
                      {hero.floatingCards[0].title}
                    </b>
                    <span className="block text-[11px] font-medium text-[#52607A]">
                      {hero.floatingCards[0].subtitle}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/95 text-[#13233B] shadow-lg">
                  <b className="as-disp text-2xl font-bold text-[#9C7426] shrink-0">
                    {hero.floatingCards[1].title}
                  </b>
                  <span className="block text-[11px] font-semibold text-[#13233B] leading-snug">
                    {hero.floatingCards[1].subtitle}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
