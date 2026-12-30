import { getSiteMetadata } from "@/config/siteConfig";
import { MissionVisionView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "লক্ষ্য ও উদ্দেশ্য | Mission & Vision",
});

export default function MissionVisionPage() {
  return <MissionVisionView />;
}
