import { getSiteMetadata } from "@/config/siteConfig";
import { DeleteAccountView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({
  title: "Delete Account & Data | অ্যাকাউন্ট ও তথ্য মুছে ফেলুন",
  description:
    "Request deletion of your After School Maktab – Ishwarganj Branch portal account and associated personal data.",
});

export default function DeleteAccountPage() {
  return <DeleteAccountView />;
}
