import AboutMaktabSection from "@/components/home/AboutMaktabSection";
import WhyChooseUs from "@/components/home/whyChooseUs";
import PageHero from "@/components/public/shared/PageHero";
import { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "আমাদের সম্পর্কে | Our Story",
});

export default function OurStoryPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        titleKey="menu.our_story"
        subtitleKey="common.slogan"
      />
      <AboutMaktabSection />
      <WhyChooseUs />
    </div>
  );
}
