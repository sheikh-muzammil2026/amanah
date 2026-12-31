import EducationLevels from "@/components/public/academics/EducationLevels";
import {
  CoCurricular,
  Syllabus,
} from "@/components/public/academics/SyllabusAndCoCurricular";
import ClassTeachers from "@/components/public/academics/ClassTeachers";
import RoutineSection from "@/components/public/academics/RoutineSection";
import HashScrollHandler from "@/components/layout/HashScrollHandler";
import PageHero from "@/components/public/shared/PageHero";
import { getSiteMetadata } from "@/config/siteConfig";
import { getPublicSyllabus, getPublicTeachers } from "@/lib/serverData";

export const metadata = getSiteMetadata({
  title: "শিক্ষা কার্যক্রম | Academics",
});

const HASH_ALIAS = {
  departments: "levels",
  methodology: "co-curricular",
  "exam-routine": "class-routine",
};

export default async function AcademicsPage() {
  const [syllabus, teachers] = await Promise.all([
    getPublicSyllabus(),
    getPublicTeachers(),
  ]);

  return (
    <div className="w-full bg-[#FBF7EE] scroll-smooth">
      <HashScrollHandler topHashes={["levels"]} legacyAliases={HASH_ALIAS} />

      <PageHero
        eyebrow="Academics"
        titleKey="menu.academics"
        subtitleKey="home.syllabus.intro"
      />

      {/* 1. Academic Departments (#departments / #levels) */}
      <section
        id="levels"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-[#FBF7EE]"
      >
        <div id="departments" className="scroll-mt-24" />
        <EducationLevels />
      </section>

      {/* 2. Teaching Methodology & Co-Curricular Activities */}
      <section
        id="co-curricular"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-white"
      >
        <div id="methodology" className="scroll-mt-24" />
        <CoCurricular />
      </section>

      {/* 3. Live DB-Backed Class-Wise Syllabus */}
      <section
        id="syllabus"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 as-patterned"
      >
        <Syllabus initialSyllabus={syllabus} />
      </section>

      {/* 4. Live DB-Backed Teachers Directory */}
      <section
        id="teachers"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-[#13233B]/10 bg-[#FBF7EE]"
      >
        <ClassTeachers initialTeachers={teachers} />
      </section>

      {/* 5. Live Class / Exam Routine & Results Portal Links */}
      <section
        id="class-routine"
        className="py-12 sm:py-16 scroll-mt-24 bg-white"
      >
        <RoutineSection />
      </section>
    </div>
  );
}
