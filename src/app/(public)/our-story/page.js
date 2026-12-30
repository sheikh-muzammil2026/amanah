import AboutMaktabSection from "@/components/home/AboutMaktabSection";
import WhyChooseUs from "@/components/home/whyChooseUs";
import { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "আমাদের সম্পর্কে | Our Story",
});

export default function OurStoryPage() {
  return (
    <div>
      <AboutMaktabSection />
      <WhyChooseUs />
    </div>
  );
}
