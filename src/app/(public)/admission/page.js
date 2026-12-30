import { getSiteMetadata } from "@/config/siteConfig";
import FeeStructure from "@/components/public/admission/FeeStructure";
import AdmissionRequirements from "@/components/public/admission/AdmissionRequirements";
import AdmissionRules from "@/components/public/admission/AdmissionRules";
import HashScrollHandler from "@/components/layout/HashScrollHandler";
import { AdmissionHeroView } from "@/components/public/pages/PublicStaticPagesClient";

export const metadata = getSiteMetadata({ title: "ভর্তি তথ্য | Admission" });

const HASH_ALIAS = {
  timeline: "fees",
  test: "process",
  requirements: "process",
  rules: "terms",
};

export default function AdmissionPage() {
  return (
    <div className="page-wrapper scroll-smooth">
      <HashScrollHandler legacyAliases={HASH_ALIAS} />

      <AdmissionHeroView />

      <section
        id="fees"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-subtle"
      >
        <FeeStructure />
      </section>

      <section
        id="process"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <div id="requirements" className="scroll-mt-24" />
        <AdmissionRequirements />
      </section>

      <section
        id="terms"
        className="py-12 sm:py-16 scroll-mt-24 bg-surface-subtle"
      >
        <div id="rules" className="scroll-mt-24" />
        <AdmissionRules />
      </section>
    </div>
  );
}
