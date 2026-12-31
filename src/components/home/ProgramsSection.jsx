"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  Clock,
  GraduationCap,
  Languages,
  Megaphone,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

const PROGRAM_ICONS = [
  BookOpen,
  GraduationCap,
  Users,
  Sparkles,
  Languages,
  Clock,
  BookMarked,
  Calendar,
  Megaphone,
];

export default function ProgramsSection() {
  const { t, dir } = useLanguage();
  const rawCards = t("home.programs.cards");
  const cards = Array.isArray(rawCards) ? rawCards : [];

  return (
    <section
      id="programs"
      dir={dir}
      className="relative py-20 sm:py-24 bg-[#FBF7EE] border-b border-[#13233B]/10 scroll-mt-24"
    >
      <div className="as-container space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="flex justify-center">
            <span className="as-eyebrow as-eyebrow-center">
              {t("home.programs.eyebrow")}
            </span>
          </div>
          <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#13233B] leading-[1.28]">
            {t("home.programs.headingPrefix")}{" "}
            <em>{t("home.programs.headingAccent")}</em>
          </h2>
          <OrnamentalDivider center />
          <p className="text-[16px] sm:text-[17px] text-[#52607A] leading-relaxed">
            {t("home.programs.intro")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {cards.map((card, idx) => {
            const CardIcon = PROGRAM_ICONS[idx % PROGRAM_ICONS.length];
            return (
              <Link
                key={card.id}
                href={card.href}
                className="group flex flex-col rounded-[28px] overflow-hidden bg-white border border-[#13233B]/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)] hover:border-[#C79A3E]/45"
              >
                <figure className="relative h-[260px] sm:h-[300px] w-full m-0 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081B33]/65 via-transparent to-transparent" />
                  <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#081B33]/85 text-[#E6C97F] text-xs font-semibold border border-[#E6C97F]/30 backdrop-blur-xs">
                    {card.badge}
                  </span>
                </figure>

                <div className="relative px-7 sm:px-8 pb-8 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="relative z-10 -mt-8 w-[62px] h-[62px] rounded-[18px] bg-[#C79A3E] text-[#081B33] grid place-items-center shadow-[0_14px_30px_-12px_rgba(199,154,62,0.85)]">
                      <CardIcon className="w-6 h-6" />
                    </span>

                    <h3 className="as-disp mt-4 mb-2 text-2xl sm:text-[26px] font-bold text-[#13233B] leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-[15.5px] sm:text-[16px] text-[#52607A] leading-[1.8] mb-5">
                      {card.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#1E5A8C] group-hover:text-[#9C7426] transition-colors">
                    <span>{t("home.programs.ctaLabel")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
