import siteConfig, { getSiteMetadata } from "@/config/siteConfig";
import { PrivacyPolicyView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "Privacy Policy | গোপনীয়তা নীতিমালা",
  description: `Privacy Policy for ${siteConfig.name.fullEn} web portal and app.`,
});

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView />;
}
