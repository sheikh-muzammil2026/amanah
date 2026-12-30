"use client";

import {
  Award,
  BookMarked,
  BookOpen,
  CalendarHeart,
  CheckSquare,
  GraduationCap,
  HeartHandshake,
  Library,
  MonitorPlay,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

const FEATURE_ICONS = [
  MonitorPlay,
  GraduationCap,
  BookOpen,
  Sparkles,
  BookMarked,
  HeartHandshake,
  Award,
  Library,
  CheckSquare,
  Trophy,
  Users,
  CalendarHeart,
];

export default function WhyChooseUs() {
  const { t, dir } = useLanguage();
  const rawCards = t("home.whyDifferent.cards");
  const cards = Array.isArray(rawCards) ? rawCards : [];
  const headingSuffix = t("home.whyDifferent.headingSuffix");

  return (
    <section
      id="features"
      dir={dir}
      className="as-diff as-light relative py-20 sm:py-24 scroll-mt-24 text-white"
    >
      <div className="relative z-10 as-container space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex justify-center">
            <span className="as-eyebrow as-eyebrow-center">
              {t("home.whyDifferent.eyebrow")}
            </span>
          </div>

          <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.28]">
            {t("home.whyDifferent.headingPrefix")}{" "}
            <em>{t("home.whyDifferent.headingAccent")}</em>
            {headingSuffix ? ` ${headingSuffix}` : ""}
          </h2>

          <OrnamentalDivider light center />

          <p className="text-[15.5px] sm:text-[17px] text-white/75 leading-[1.85]">
            {t("home.whyDifferent.intro")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {cards.map((card, idx) => {
            const IconComp = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <article key={card.number || idx} className="as-feat p-6 sm:p-7">
                <span className="as-disp absolute end-5 top-4 text-2xl font-bold text-[#E6C97F]/28 select-none">
                  {card.number}
                </span>

                <span className="as-feat-ic mb-5">
                  <IconComp className="w-6 h-6" />
                </span>

                <h3 className="as-disp text-[19px] font-bold text-white leading-snug mb-2">
                  {card.title}
                </h3>

                <p className="text-[15px] text-white/72 leading-[1.8]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
