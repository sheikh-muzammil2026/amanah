import Profile from "@/components/public/about/Profile";
import Vision from "@/components/public/about/Vision";
import Features from "@/components/public/about/Features";
import Committee from "@/components/public/about/Committee";
import Faculty from "@/components/public/about/Faculty";
import Staff from "@/components/public/about/Staff";
import HashScrollHandler from "@/components/layout/HashScrollHandler";
import PageHero from "@/components/public/shared/PageHero";
import { getSiteMetadata } from "@/config/siteConfig";
import { getPublicFaculty, getPublicStaffs } from "@/lib/serverData";

export const metadata = getSiteMetadata({ title: "আমাদের সম্পর্কে | About" });

const LEGACY_HASH_ALIAS = {
  founder: "committee",
  testimonials: "vision",
};

export default async function AboutPage() {
  const [faculty, staffs] = await Promise.all([
    getPublicFaculty(),
    getPublicStaffs(),
  ]);

  const initialFaculty = Array.isArray(faculty?.data)
    ? faculty.data
    : Array.isArray(faculty)
      ? faculty
      : [];
  const initialStaffs = Array.isArray(staffs?.data)
    ? staffs.data
    : Array.isArray(staffs)
      ? staffs
      : [];

  return (
    <div className="w-full bg-[#FBF7EE] scroll-smooth">
      <HashScrollHandler
        topHashes={["profile"]}
        legacyAliases={LEGACY_HASH_ALIAS}
      />

      <PageHero
        eyebrow="About Us"
        titleKey="menu.about"
        subtitleKey="common.slogan"
      />

      {/* 1. Institutional Identity & Motto */}
      <section
        id="profile"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-[#FBF7EE]"
      >
        <Profile />
      </section>

      {/* 2. Guardian Message, Aim/Objectives & Location Feature */}
      <section
        id="vision"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-white"
      >
        <Vision />
      </section>

      {/* 3. Institutional & Campus Facilities */}
      <section
        id="features"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 as-patterned"
      >
        <Features />
      </section>

      {/* 4. Governing Body */}
      <section
        id="committee"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-[#FBF7EE]"
      >
        <Committee />
      </section>

      {/* 5. Live DB-Backed Faculty Section */}
      <section
        id="faculty"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-white"
      >
        <Faculty initialTeachers={initialFaculty} />
      </section>

      {/* 6. Live DB-Backed Staff Section */}
      <section
        id="staff"
        className="py-12 sm:py-16 scroll-mt-24 bg-[#FBF7EE]"
      >
        <Staff initialStaffs={initialStaffs} />
      </section>
    </div>
  );
}
