import { getSiteMetadata } from "@/config/siteConfig";
import { BoardOfDirectorsView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "পরিচালনা পর্ষদ | Board of Directors",
});

export default function BoardOfDirectorsPage() {
  return <BoardOfDirectorsView />;
}
