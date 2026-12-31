import { HostelAbout } from "@/components/public/hostel/HostelIntro";
import HostelRules from "@/components/public/hostel/HostelRules";
import HashScrollHandler from "@/components/layout/HashScrollHandler";
import PageHero from "@/components/public/shared/PageHero";
import { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({ title: "আবাসন ব্যবস্থা | Hostel" });

const LEGACY_HASH_ALIAS = {
  directors: "about",
  chart: "about",
  routine: "rules",
};

export default function HostelPage() {
  return (
    <div className="w-full bg-[#FBF7EE] scroll-smooth">
      <HashScrollHandler
        topHashes={["about"]}
        legacyAliases={LEGACY_HASH_ALIAS}
      />

      <PageHero
        eyebrow="Residential Hostel"
        titleKey="menu.hostel"
        subtitleKey="menu.hostel_about"
      />

      {/* 1. Residential Overview & Facilities (#about) */}
      <section
        id="about"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-[#FBF7EE]"
      >
        <HostelAbout />
      </section>

      {/* 2. Mandatory Residential Rules & Visiting Policy (#rules) */}
      <section
        id="rules"
        className="py-12 sm:py-16 scroll-mt-24 bg-white"
      >
        <HostelRules />
      </section>
    </div>
  );
}
