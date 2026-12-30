"use client";

import Image from "next/image";
import Link from "next/link";
import { BsYoutube } from "react-icons/bs";
import { RiFacebookCircleFill, RiGlobalFill } from "react-icons/ri";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";

function EightPointStarIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <polygon points="12,1 14.6,5.8 20,4 18.2,9.4 23,12 18.2,14.6 20,20 14.6,18.2 12,23 9.4,18.2 4,20 5.8,14.6 1,12 5.8,9.4 4,4 9.4,5.8" />
    </svg>
  );
}

export default function Footer() {
  const { language } = useLanguage();
  const maktabFooter = siteConfig.maktab.footer;

  const labels = {
    bn: {
      colSitemap: "সাইটম্যাপ",
      colImportant: "গুরুত্বপূর্ণ লিংক",
      colContact: "যোগাযোগ করুন",
      address: siteConfig.address.bn,
      officeHours: siteConfig.officeHours.bn,
      privacyLabel: "গোপনীয়তা নীতিমালা",
      deleteAccountLabel: "অ্যাকাউন্ট ডিলিট",
    },
    en: {
      colSitemap: "Sitemap",
      colImportant: "Important Links",
      colContact: "Contact Info",
      address: siteConfig.address.en,
      officeHours: siteConfig.officeHours.en,
      privacyLabel: "Privacy Policy",
      deleteAccountLabel: "Delete Account",
    },
    ar: {
      colSitemap: "خريطة الموقع",
      colImportant: "روابط هامة",
      colContact: "تواصل معنا",
      address: siteConfig.address.ar,
      officeHours: siteConfig.officeHours.ar,
      privacyLabel: "سياسة الخصوصية",
      deleteAccountLabel: "حذف الحساب",
    },
  };

  const active = labels[language] || labels.bn;

  return (
    <footer className="as-foot as-light print:hidden text-white/80 pb-20 md:pb-0">
      {/* Top Antique Gold Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C79A3E] to-transparent" />

      {/* Main Footer Container */}
      <div className="relative z-10 as-container py-16 md:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* 1. Brand Identity (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-13 h-13 rounded-full p-[2px] ring-2 ring-[#E6C97F]/60 shadow-lg flex-shrink-0 bg-white">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={siteConfig.assets.logo}
                    alt={`${siteConfig.name.en} Logo`}
                    fill
                    sizes="52px"
                    className="object-cover scale-[1.08] rounded-full"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="as-disp font-bold text-xl text-white tracking-wide leading-tight">
                  {siteConfig.name.bn}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E6C97F] mt-1">
                  {siteConfig.name.en} · {siteConfig.name.branchBn}
                </span>
              </div>
            </Link>

            {maktabFooter.badge && (
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-[#E6C97F]/35 text-xs sm:text-[13px] font-semibold text-[#F6E3AE]">
                <EightPointStarIcon className="w-4 h-4 text-[#E6C97F] shrink-0" />
                <span>{maktabFooter.badge}</span>
              </div>
            )}

            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {maktabFooter.description}
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/[0.06] border border-[#E6C97F]/25 text-[#E6C97F] hover:bg-[#C79A3E] hover:text-[#081B33] hover:border-[#C79A3E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 text-lg cursor-pointer"
                title="Facebook"
              >
                <RiFacebookCircleFill />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/[0.06] border border-[#E6C97F]/25 text-[#E6C97F] hover:bg-[#C79A3E] hover:text-[#081B33] hover:border-[#C79A3E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 text-base cursor-pointer"
                title="YouTube"
              >
                <BsYoutube />
              </a>
              <a
                href={siteConfig.contacts.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/[0.06] border border-[#E6C97F]/25 text-[#E6C97F] hover:bg-[#C79A3E] hover:text-[#081B33] hover:border-[#C79A3E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 text-lg cursor-pointer"
                title="Website"
              >
                <RiGlobalFill />
              </a>
            </div>
          </div>

          {/* 2. Sitemap Links (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="as-disp text-base font-bold text-white border-b border-[#E6C97F]/25 pb-3 mb-5">
              {active.colSitemap}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {maktabFooter.sitemapLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-white/75 hover:text-[#E6C97F] transition-colors duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#C79A3E] group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Important Links (3 Cols) */}
          <div className="lg:col-span-3">
            <h3 className="as-disp text-base font-bold text-white border-b border-[#E6C97F]/25 pb-3 mb-5">
              {active.colImportant}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {maktabFooter.importantLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group inline-flex items-center gap-1.5 transition-colors duration-200 ${
                      item.highlight
                        ? "text-[#E6C97F] font-semibold hover:text-white"
                        : "text-white/75 hover:text-[#E6C97F]"
                    }`}
                  >
                    {item.highlight ? (
                      <Sparkles className="w-3.5 h-3.5 text-[#E6C97F]" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-[#C79A3E] group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
                    )}
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & Office Hours (3 Cols) */}
          <div className="lg:col-span-3">
            <h3 className="as-disp text-base font-bold text-white border-b border-[#E6C97F]/25 pb-3 mb-5">
              {active.colContact}
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6C97F]/12 border border-[#E6C97F]/25 flex items-center justify-center text-[#E6C97F] flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="leading-relaxed">{active.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6C97F]/12 border border-[#E6C97F]/25 flex items-center justify-center text-[#E6C97F] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{siteConfig.contacts.primaryPhoneBn}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6C97F]/12 border border-[#E6C97F]/25 flex items-center justify-center text-[#E6C97F] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <a
                  href={
                    siteConfig.contacts.emailHref ||
                    `mailto:${siteConfig.contacts.email}`
                  }
                  className="break-all hover:text-[#E6C97F] transition-colors"
                >
                  {siteConfig.contacts.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6C97F]/12 border border-[#E6C97F]/25 flex items-center justify-center text-[#E6C97F] flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="leading-relaxed">{active.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bismillah + Admission CTA Bar (.as-ftag) */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0E2A4A]/90 via-[#0B2340]/95 to-[#0E2A4A]/90 border border-[#E6C97F]/30 px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)]">
          <div className="text-center sm:text-start">
            <p
              className="as-arabic text-2xl sm:text-[26px] text-[#E6C97F]"
              dir="rtl"
              lang="ar"
            >
              {maktabFooter.bannerBismillah}
            </p>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              {siteConfig.name.fullBn}
              {maktabFooter.badge ? ` — ${maktabFooter.badge}` : ""}
            </p>
          </div>
          <Link href={maktabFooter.bannerHref} className="as-btn-gold shrink-0">
            <span>{maktabFooter.bannerCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Bottom Copyright & MTM Tech BD Credit Bar */}
      <div className="relative z-10 bg-[#051224]/90 border-t border-[#E6C97F]/15 text-xs py-5 px-4">
        <div className="as-container flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 text-white/75 font-medium">
            <span>{maktabFooter.copyright}</span>
            <span className="hidden sm:inline text-[#E6C97F]/45">•</span>
            <span>
              {siteConfig.developer.creditText[language] ||
                siteConfig.developer.creditText.en}{" "}
              <a
                href={siteConfig.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6C97F] hover:underline font-bold"
              >
                {siteConfig.developer.name}
              </a>
            </span>
          </div>
          <span className="inline-flex items-center gap-2.5">
            <Link
              href="/privacy-policy"
              className="text-white/75 hover:text-[#E6C97F] hover:underline transition-colors"
            >
              {active.privacyLabel}
            </Link>
            <span className="text-[#E6C97F]/40">|</span>
            <Link
              href="/delete-account"
              className="text-white/75 hover:text-[#E6C97F] hover:underline transition-colors"
            >
              {active.deleteAccountLabel}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
