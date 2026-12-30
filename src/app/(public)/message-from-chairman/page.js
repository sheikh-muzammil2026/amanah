import Link from "next/link";
import { ArrowRight, Award, Quote } from "lucide-react";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";
import SectionEmptyState from "@/components/common/SectionEmptyState";

export const metadata = getSiteMetadata({
  title: "প্রধান সমন্বয়কের বাণী | Message from Chief Coordinator",
});

export default function MessageFromChairmanPage() {
  const chiefCoordinator = siteConfig.maktab?.leadership?.chiefCoordinator;
  const hasMessage = Boolean(chiefCoordinator?.nameBn && chiefCoordinator?.messageBn);

  return (
    <section className="py-16 sm:py-20 bg-surface-subtle min-h-[70vh] font-bornomala">
      <div className="site-container max-w-4xl">
        {!hasMessage ? (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <span className="badge-accent">
                <Award className="w-3.5 h-3.5" />
                <span>Message from Leadership</span>
              </span>
              <h1 className="heading-primary text-2xl sm:text-3xl lg:text-4xl text-primary dark:text-white">
                প্রধান সমন্বয়কের বাণী
              </h1>
            </div>
            <SectionEmptyState icon={Quote} />
          </div>
        ) : (
          <div className="rounded-3xl bg-surface-card border border-border-soft shadow-md overflow-hidden">
            <div className="h-1.5 w-full bg-brand-gradient-accent" />
            <div className="p-7 sm:p-10 space-y-6">
              <div className="space-y-2.5">
                <span className="badge-accent">
                  <Award className="w-3.5 h-3.5" />
                  <span>Message from Chief Coordinator</span>
                </span>
                <h1 className="heading-primary text-2xl sm:text-3xl lg:text-4xl text-primary dark:text-white">
                  {chiefCoordinator.roleBn}-এর বাণী
                </h1>
                <p className="text-sm sm:text-base font-extrabold text-accent">
                  {chiefCoordinator.nameBn} — {siteConfig.name.fullBn}
                </p>
              </div>

              <div className="rounded-2xl bg-surface-tint/65 dark:bg-surface-subtle border border-border-soft p-6 sm:p-8 space-y-4">
                <Quote className="w-8 h-8 text-accent/40" />
                <p className="text-sm sm:text-base text-text-body leading-relaxed text-justify">
                  {chiefCoordinator.messageBn}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/admission"
                  className="btn-primary px-6 py-3 rounded-xl text-sm font-extrabold"
                >
                  <span>ভর্তি আবেদন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/our-story"
                  className="btn-secondary px-6 py-3 rounded-xl text-sm font-extrabold"
                >
                  <span>আমাদের সম্পর্কে আরও জানুন</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
