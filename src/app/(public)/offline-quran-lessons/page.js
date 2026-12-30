import { getSiteMetadata } from "@/config/siteConfig";
import { QuranLessonsView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "অফলাইন কুরআন ক্লাস | Offline Quran Lessons",
});

export default function OfflineQuranLessonsPage() {
  return <QuranLessonsView mode="offline" />;
}
