import { getSiteMetadata } from "@/config/siteConfig";
import { QuranLessonsView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "অনলাইন কুরআন শিক্ষা | Online Quran Lessons",
});

export default function OnlineQuranLessonsPage() {
  return <QuranLessonsView mode="online" />;
}
