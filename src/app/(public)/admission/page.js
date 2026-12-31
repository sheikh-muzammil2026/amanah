import { getSiteMetadata } from "@/config/siteConfig";
import HashScrollHandler from "@/components/layout/HashScrollHandler";
import AdmissionPageClient from "@/components/public/admission/AdmissionPageClient";

export const metadata = getSiteMetadata({ title: "ভর্তি তথ্য | Admission" });

const HASH_ALIAS = {
  timeline: "process",
  test: "process",
  requirements: "requirements",
  fees: "syllabus",
  rules: "process",
  terms: "process",
  form: "enroll",
};

export default function AdmissionPage() {
  return (
    <div className="scroll-smooth">
      <HashScrollHandler legacyAliases={HASH_ALIAS} />
      <AdmissionPageClient />
    </div>
  );
}
