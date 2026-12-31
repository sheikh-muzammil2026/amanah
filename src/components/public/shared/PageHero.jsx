"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Shared dark ornamental inner-page hero matching afterschoolmaktabmirpur.com (`as-pagehero`).
 * Accepts either literal strings (`title`, `subtitle`, `eyebrow`) or locale keys
 * (`titleKey`, `subtitleKey`, `eyebrowKey`) so both Server and Client pages stay localized.
 */
export default function PageHero({
  eyebrow = "",
  eyebrowKey = "",
  title = "",
  titleKey = "",
  subtitle = "",
  subtitleKey = "",
  breadcrumbs = null,
  parentTrail = null,
  children = null,
}) {
  const { t, dir } = useLanguage();

  const resolvedEyebrow = eyebrowKey ? t(eyebrowKey) : eyebrow;
  const resolvedTitle = titleKey ? t(titleKey) : title;
  const resolvedSubtitle = subtitleKey ? t(subtitleKey) : subtitle;

  const trail = Array.isArray(breadcrumbs)
    ? breadcrumbs
    : [
        { label: t("menu.home"), href: "/" },
        ...(parentTrail
          ? [
              {
                label: parentTrail.labelKey
                  ? t(parentTrail.labelKey)
                  : parentTrail.label,
                href: parentTrail.href,
              },
            ]
          : []),
        { label: resolvedTitle },
      ];

  return (
    <section
      dir={dir}
      className="as-pagehero as-light text-white py-14 sm:py-20 lg:py-22"
    >
      <div className="as-container relative z-10 flex flex-col items-center text-center">
        {/* Inline Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-white/75"
        >
          {trail.map((crumb, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                {idx > 0 && <span className="text-[#E6C97F]/60">/</span>}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#E6C97F] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-white">{crumb.label}</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Gold Spaced Eyebrow */}
        {resolvedEyebrow && (
          <p className="as-eyebrow as-eyebrow-center text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C97F] mb-2.5">
            {resolvedEyebrow}
          </p>
        )}

        {/* Main Display Heading */}
        <h1 className="as-disp as-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-4xl">
          {resolvedTitle}
        </h1>

        {/* Exact 8-Point Islamic Star Ornament Divider (as-orn) */}
        <div
          className="as-orn as-orn-light my-5 text-[#E6C97F]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 220 24"
            className="w-48 sm:w-56 h-6 mx-auto"
            fill="none"
          >
            <path
              d="M0 12h82M138 12h82"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M90 12l5-5 5 5-5 5z M120 12l5-5 5 5-5 5z"
              fill="currentColor"
            />
            <polygon
              points="110.00,2.00 112.93,4.93 117.07,4.93 117.07,9.07 120.00,12.00 117.07,14.93 117.07,19.07 112.93,19.07 110.00,22.00 107.07,19.07 102.93,19.07 102.93,14.93 100.00,12.00 102.93,9.07 102.93,4.93 107.07,4.93"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="110" cy="12" r="2.4" fill="currentColor" />
          </svg>
        </div>

        {/* Subtitle */}
        {resolvedSubtitle && (
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            {resolvedSubtitle}
          </p>
        )}

        {/* Optional Extra Content (e.g., Bismillah, metadata line, quick nav) */}
        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}
