import { Target, Compass } from "lucide-react";
import FeaturedSections from "@/components/home/featuredSection";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "লক্ষ্য ও উদ্দেশ্য | Mission & Vision",
});

export default function MissionVisionPage() {
  const { about } = siteConfig.maktab;

  return (
    <div className="font-bornomala">
      <section className="py-16 sm:py-20 bg-surface-subtle border-b border-border-soft/40">
        <div className="site-container space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="badge-accent">
              <Target className="w-3.5 h-3.5" />
              <span>Mission &amp; Vision</span>
            </span>
            <h1 className="heading-primary text-3xl sm:text-4xl text-primary dark:text-white">
              আমাদের লক্ষ্য ও উদ্দেশ্য
            </h1>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              {siteConfig.name.fullBn} — {siteConfig.maktab.hero.badge}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3">
              <span className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-accent">
                <Target className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-black text-primary dark:text-accent-soft">
                আমাদের লক্ষ্য (Mission)
              </h2>
              <p className="text-sm sm:text-base text-text-body leading-relaxed text-justify">
                {about.paragraphs[2]}
              </p>
            </div>

            <div className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3">
              <span className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-accent">
                <Compass className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-black text-primary dark:text-accent-soft">
                আমাদের দৃষ্টিভঙ্গি (Vision)
              </h2>
              <p className="text-sm sm:text-base text-text-body leading-relaxed text-justify">
                {about.paragraphs[0]} {about.quote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedSections />
    </div>
  );
}
