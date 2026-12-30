import { getSiteMetadata } from "@/config/siteConfig";
import { PrivacyPolicyView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "Privacy Policy | গোপনীয়তা নীতিমালা",
  description:
    "Privacy Policy for After School Maktab – Ishwarganj Branch web portal and app.",
});

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView />;
}
