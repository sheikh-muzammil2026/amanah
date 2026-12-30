import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "অফলাইন কুরআন ক্লাস | Offline Quran Lessons",
});

export default function OfflineQuranLessonsPage() {
  const offlineCard = siteConfig.maktab.programs.cards[0];
  const { schedule, syllabus } = siteConfig.maktab;

  return (
    <section className="py-16 sm:py-20 bg-surface-subtle min-h-[70vh] font-bornomala">
      <div className="site-container max-w-5xl space-y-10">
        <div className="rounded-3xl bg-surface-card border border-border-soft p-7 sm:p-10 shadow-sm space-y-5">
          <span className="badge-accent">
            <MapPin className="w-3.5 h-3.5" />
            <span>{offlineCard.badge}</span>
          </span>
          <h1 className="heading-primary text-3xl sm:text-4xl text-primary dark:text-white">
            {offlineCard.title}
          </h1>
          <p className="text-sm sm:text-base text-text-body leading-relaxed">
            {offlineCard.description} {siteConfig.maktab.about.routineHighlight.value}।
          </p>
          <p className="text-xs sm:text-sm font-bold text-text-muted flex items-center gap-2">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span>{siteConfig.address.bn}</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {schedule.shifts.map((shift) => (
              <div
                key={shift.id}
                className="rounded-2xl bg-surface-subtle border border-border-soft p-4 space-y-2"
              >
                <p className="text-sm font-black text-primary dark:text-accent-soft flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent" />
                  <span>{shift.title} শিফট</span>
                </p>
                {shift.slots.map((slot) => (
                  <p
                    key={slot}
                    className="text-xs font-bold text-text-body font-ubuntu"
                  >
                    {slot}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-border-soft/60 space-y-3">
            <h2 className="text-lg font-black text-primary dark:text-accent-soft">
              {syllabus.checklistTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {syllabus.checklistItems.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-body font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 flex flex-wrap gap-3">
            <Link
              href="/admission"
              className="btn-primary px-6 py-3 rounded-xl text-sm font-extrabold"
            >
              <span>ভর্তি আবেদন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact-us"
              className="btn-secondary px-6 py-3 rounded-xl text-sm font-extrabold"
            >
              <span>যোগাযোগ করুন</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
