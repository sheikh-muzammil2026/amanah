import ContactComponent from "@/components/public/contact/ContactComponent";
import { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "যোগাযোগ | Contact Us",
});

export default function ContactUsPage() {
  return <ContactComponent />;
}
