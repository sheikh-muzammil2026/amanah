import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import {
  EightPointStarSvg,
  OrnamentalDivider,
} from "@/components/home/OrnamentalDivider";

export default function AboutMaktabSection() {
  const { about } = siteConfig.maktab;

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24 overflow-hidden"
    >
      <div className="as-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Arch Photo + Overlapping Small Photo + Gold 8-Point Star (5 Cols) */}
          <div className="lg:col-span-5 relative as-picwrap-pat px-3 pt-3 pb-10">
            {/* Main Arch Photo */}
            <figure className="as-arch relative z-10 w-full h-[400px] sm:h-[490px] m-0">
              <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
                <Image
                  src="/assembly1.jpg"
                  alt={`${siteConfig.name.bn} — ${siteConfig.name.branchBn}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </figure>

            {/* Overlapping Smaller Photo */}
            <figure className="absolute right-0 bottom-0 z-20 w-[46%] h-[165px] sm:h-[195px] m-0 rounded-3xl overflow-hidden border-[6px] border-[#FBF7EE] shadow-[0_24px_50px_-20px_rgba(8,27,51,0.45)]">
              <Image
                src="/nice_campas.jpg"
                alt="আফটার স্কুল মাকতাব ক্যাম্পাস"
                fill
                sizes="220px"
                className="object-cover"
              />
            </figure>

            {/* Spinning 8-Point Gold Star Accent */}
            <div
              aria-hidden="true"
              className="absolute -left-2 bottom-2 z-20 w-20 h-20 sm:w-24 sm:h-24 text-[#C79A3E] opacity-90"
            >
              <EightPointStarSvg className="as-picstar w-full h-full" />
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Story, Routine Box & Quote (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <span className="as-eyebrow">{about.eyebrow}</span>

            <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.28]">
              {about.headingPrefix} <em>{about.headingAccent}</em>{" "}
              {about.headingSuffix}
            </h2>

            <OrnamentalDivider />

            <div className="space-y-4 text-[16px] sm:text-[17px] text-[#52607A] leading-[1.85]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Highlighted Routine Box (.as-routine) */}
            <div className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[#C79A3E]/35 shadow-[0_18px_40px_-26px_rgba(8,27,51,0.4)]">
              <span className="w-12 h-12 rounded-full bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <small className="block text-xs sm:text-[13px] font-semibold text-[#9C7426]">
                  {about.routineHighlight.label}
                </small>
                <b className="as-disp block text-[15px] sm:text-[17px] font-semibold text-[#13233B] leading-snug mt-0.5">
                  {about.routineHighlight.value}
                </b>
              </div>
            </div>

            {/* Italic Quote */}
            <blockquote className="pl-4 border-l-[3px] border-[#C79A3E] bg-[#F4ECDB]/65 rounded-r-2xl py-3.5 pr-5 italic text-[15.5px] sm:text-[16.5px] font-medium text-[#13233B] leading-relaxed">
              “{about.quote}”
            </blockquote>

            <div className="pt-2">
              <Link href={about.cta.href} className="as-btn-navy">
                <span>{about.cta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
