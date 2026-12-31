import ScheduleAndNoticesSection from "@/components/home/ScheduleAndNoticesSection";
import FeaturedSections from "@/components/home/featuredSection";
import PageHero from "@/components/public/shared/PageHero";
import { getSiteMetadata } from "@/config/siteConfig";
import { getPublicNotices } from "@/lib/serverData";

export const metadata = getSiteMetadata({
  title: "ক্লাসের সময়সূচি ও সিলেবাস | Our Classes",
});

export default async function OurClassesPage() {
  const noticesRes = await getPublicNotices(6);
  const initialNotices = Array.isArray(noticesRes?.data)
    ? noticesRes.data
    : Array.isArray(noticesRes?.notices)
      ? noticesRes.notices
      : Array.isArray(noticesRes)
        ? noticesRes
        : [];

  return (
    <div>
      <PageHero
        eyebrow="Our Classes"
        titleKey="menu.our_classes"
        subtitleKey="home.schedule.intro"
      />
      <ScheduleAndNoticesSection initialNotices={initialNotices} />
      <FeaturedSections />
    </div>
  );
}
