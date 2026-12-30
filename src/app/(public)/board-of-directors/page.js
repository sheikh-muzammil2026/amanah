import Link from "next/link";
import { ArrowRight, Award, ShieldCheck, Users } from "lucide-react";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "পরিচালনা পর্ষদ | Board of Directors",
});

export default function BoardOfDirectorsPage() {
  const { chiefAdvisor, chiefCoordinator } = siteConfig.maktab.leadership;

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
            {siteConfig.maktab.hero.badge} — {siteConfig.name.fullBn}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3 text-center">
            <span className="w-14 h-14 mx-auto rounded-2xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft">
              <Award className="w-7 h-7" />
            </span>
            <span className="inline-block px-3 py-1 rounded-full bg-surface-tint text-xs font-extrabold text-primary dark:text-accent-soft border border-border-soft">
              {chiefAdvisor.roleBn} · {chiefAdvisor.roleEn}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-primary dark:text-white">
              {chiefAdvisor.nameBn}
            </h2>
            <p className="text-xs sm:text-sm text-text-muted">
              {siteConfig.name.bn}
            </p>
          </div>

          <div className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3 text-center">
            <span className="w-14 h-14 mx-auto rounded-2xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft">
              <ShieldCheck className="w-7 h-7" />
            </span>
            <span className="inline-block px-3 py-1 rounded-full bg-surface-tint text-xs font-extrabold text-primary dark:text-accent-soft border border-border-soft">
              {chiefCoordinator.roleBn} · {chiefCoordinator.roleEn}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-primary dark:text-white">
              {chiefCoordinator.nameBn}
            </h2>
            <p className="text-xs sm:text-sm text-text-muted">
              {siteConfig.maktab.hero.badge}
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/message-from-chairman"
            className="btn-navy inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold"
          >
            <span>প্রধান সমন্বয়কের বাণী পড়ুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
