import Link from "next/link";
import { ArrowRight, Award, ShieldCheck, Users } from "lucide-react";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";
import SectionEmptyState from "@/components/common/SectionEmptyState";

export const metadata = getSiteMetadata({
  title: "পরিচালনা পর্ষদ | Board of Directors",
});

export default function BoardOfDirectorsPage() {
  const leadership = siteConfig.maktab?.leadership || {};
  const explicitMembers = Array.isArray(leadership.boardMembers)
    ? leadership.boardMembers.filter((m) => m && m.nameBn)
    : [];
  const legacyMembers = [leadership.chiefAdvisor, leadership.chiefCoordinator].filter(
    (m) => m && m.nameBn,
  );
  const members =
    explicitMembers.length > 0 ? explicitMembers : legacyMembers;

  const hasCoordinatorMessage = Boolean(leadership.chiefCoordinator?.messageBn);

  return (
    <section className="py-16 sm:py-20 bg-surface-subtle min-h-[70vh] font-bornomala">
      <div className="site-container space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="badge-accent">
            <Users className="w-3.5 h-3.5" />
            <span>Board of Directors</span>
          </span>
          <h1 className="heading-primary text-3xl sm:text-4xl text-primary dark:text-white">
            উপদেষ্টা ও পরিচালনা পর্ষদ
          </h1>
          <p className="text-sm sm:text-base text-text-muted">
            {siteConfig.name.fullBn}
          </p>
        </div>

        {members.length === 0 ? (
          <SectionEmptyState icon={Users} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {members.map((member, index) => {
              const IconComp = index === 0 ? Award : ShieldCheck;
              return (
                <div
                  key={member.id || member.nameBn || index}
                  className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3 text-center"
                >
                  <span className="w-14 h-14 mx-auto rounded-2xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft">
                    <IconComp className="w-7 h-7" />
                  </span>
                  {(member.roleBn || member.roleEn) && (
                    <span className="inline-block px-3 py-1 rounded-full bg-surface-tint text-xs font-extrabold text-primary dark:text-accent-soft border border-border-soft">
                      {[member.roleBn, member.roleEn].filter(Boolean).join(" · ")}
                    </span>
                  )}
                  <h2 className="text-xl sm:text-2xl font-black text-primary dark:text-white">
                    {member.nameBn}
                  </h2>
                  {member.credentialBn && (
                    <p className="text-xs sm:text-sm text-text-muted">
                      {member.credentialBn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {hasCoordinatorMessage && (
          <div className="text-center">
            <Link
              href="/message-from-chairman"
              className="btn-navy inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold"
            >
              <span>প্রধান সমন্বয়কের বাণী পড়ুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
