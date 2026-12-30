import { getSiteMetadata } from "@/config/siteConfig";
import { MessageFromChairmanView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "প্রধান সমন্বয়কের বাণী | Message from Chief Coordinator",
});

export default function MessageFromChairmanPage() {
  return <MessageFromChairmanView />;
}
