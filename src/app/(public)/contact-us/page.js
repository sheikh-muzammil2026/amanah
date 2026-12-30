import HomeCtaBanner from "@/components/home/ctaBanner";
import { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "যোগাযোগ | Contact Us",
});

export default function ContactUsPage() {
  return (
    <div className="min-h-[70vh] bg-surface-subtle">
      <HomeCtaBanner />
    </div>
  );
}
