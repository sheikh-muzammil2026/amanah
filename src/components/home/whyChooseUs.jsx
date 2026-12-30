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
import siteConfig from "@/config/siteConfig";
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
  const { whyDifferent } = siteConfig.maktab;

  return (
    <section
      id="features"
      className="as-diff as-light relative py-20 sm:py-24 scroll-mt-24 text-white"
    >
      <div className="relative z-10 as-container space-y-12">
        {/* Centered Header + Ornamental Divider */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex justify-center">
            <span className="as-eyebrow as-eyebrow-center">
              {whyDifferent.eyebrow}
            </span>
          </div>

          <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.28]">
            {whyDifferent.headingPrefix} <em>{whyDifferent.headingAccent}</em>{" "}
            {whyDifferent.headingSuffix}
          </h2>

          <OrnamentalDivider light center />

          <p className="text-[15.5px] sm:text-[17px] text-white/75 leading-[1.85]">
            {whyDifferent.intro}
          </p>
        </div>

        {/* 12 Glass/Bordered Dark Cards (.as-feat) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {whyDifferent.cards.map((card, idx) => {
            const IconComp = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <article key={card.number} className="as-feat p-6 sm:p-7">
                {/* Subtle Bangla Corner Numeral */}
                <span className="as-disp absolute right-5 top-4 text-2xl font-bold text-[#E6C97F]/28 select-none">
                  {card.number}
                </span>

                {/* Gold Icon Badge */}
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
