"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Database,
  FileCheck2,
  GraduationCap,
  Laptop,
  Lock,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldAlert,
  ShieldCheck,
  Target,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import SectionEmptyState from "@/components/common/SectionEmptyState";
import FeaturedSections from "@/components/home/featuredSection";
import DeleteAccountRequestForm from "@/components/public/legal/DeleteAccountRequestForm";

export function BoardOfDirectorsView() {
  const { t, dir } = useLanguage();
  const leadership = siteConfig.maktab?.leadership || {};
  const explicitMembers = Array.isArray(leadership.boardMembers)
    ? leadership.boardMembers.filter((m) => m && m.nameBn)
    : [];
  const legacyMembers = [
    leadership.chiefAdvisor,
    leadership.chiefCoordinator,
  ].filter((m) => m && m.nameBn);
  const members = explicitMembers.length > 0 ? explicitMembers : legacyMembers;
  const hasCoordinatorMessage = Boolean(leadership.chiefCoordinator?.messageBn);

  return (
    <section
      dir={dir}
      className="py-16 sm:py-20 bg-surface-subtle min-h-[70vh]"
    >
      <div className="site-container space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="badge-accent">
            <Users className="w-3.5 h-3.5" />
            <span>{t("pages.board.badge")}</span>
          </span>
          <h1 className="heading-primary text-3xl sm:text-4xl text-primary dark:text-white">
            {t("pages.board.title")}
          </h1>
          <p className="text-sm sm:text-base text-text-muted">
            {t("common.brandFull")}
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
              <span>{t("pages.board.readCoordinatorMessage")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function MessageFromChairmanView() {
  const { t, dir } = useLanguage();
  const chiefCoordinator = siteConfig.maktab?.leadership?.chiefCoordinator;
  const hasMessage = Boolean(
    chiefCoordinator?.nameBn && chiefCoordinator?.messageBn,
  );

  return (
    <section
      dir={dir}
      className="py-16 sm:py-20 bg-surface-subtle min-h-[70vh]"
    >
      <div className="site-container max-w-4xl">
        {!hasMessage ? (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <span className="badge-accent">
                <Award className="w-3.5 h-3.5" />
                <span>{t("pages.chairman.badge")}</span>
              </span>
              <h1 className="heading-primary text-2xl sm:text-3xl lg:text-4xl text-primary dark:text-white">
                {t("pages.chairman.title")}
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
                  <span>{t("pages.chairman.coordinatorBadge")}</span>
                </span>
                <h1 className="heading-primary text-2xl sm:text-3xl lg:text-4xl text-primary dark:text-white">
                  {chiefCoordinator.roleBn}
                  {t("pages.chairman.roleSuffix")}
                </h1>
                <p className="text-sm sm:text-base font-extrabold text-accent">
                  {chiefCoordinator.nameBn} — {t("common.brandFull")}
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
                  <span>{t("pages.chairman.applyBtn")}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/our-story"
                  className="btn-secondary px-6 py-3 rounded-xl text-sm font-extrabold"
                >
                  <span>{t("pages.chairman.learnMoreBtn")}</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function MissionVisionView() {
  const { t, dir } = useLanguage();
  const paragraphs = Array.isArray(t("home.about.paragraphs"))
    ? t("home.about.paragraphs")
    : [];

  return (
    <div dir={dir}>
      <section className="py-16 sm:py-20 bg-surface-subtle border-b border-border-soft/40">
        <div className="site-container space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="badge-accent">
              <Target className="w-3.5 h-3.5" />
              <span>{t("pages.missionVision.badge")}</span>
            </span>
            <h1 className="heading-primary text-3xl sm:text-4xl text-primary dark:text-white">
              {t("pages.missionVision.title")}
            </h1>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              {t("common.brandFull")} — {t("common.slogan")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3">
              <span className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-accent">
                <Target className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-black text-primary dark:text-accent-soft">
                {t("pages.missionVision.missionTitle")}
              </h2>
              <p className="text-sm sm:text-base text-text-body leading-relaxed text-justify">
                {paragraphs[2] || ""}
              </p>
            </div>

            <div className="rounded-3xl bg-surface-card border border-border-soft p-7 shadow-sm space-y-3">
              <span className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-accent">
                <Compass className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-black text-primary dark:text-accent-soft">
                {t("pages.missionVision.visionTitle")}
              </h2>
              <p className="text-sm sm:text-base text-text-body leading-relaxed text-justify">
                {paragraphs[0] || ""} {t("home.about.quote")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedSections />
    </div>
  );
}

export function QuranLessonsView({ mode = "offline" }) {
  const { t, dir } = useLanguage();
  const isOffline = mode === "offline";
  const cards = Array.isArray(t("home.programs.cards"))
    ? t("home.programs.cards")
    : [];
  const card =
    cards.find((c) => c.id === mode) || cards[isOffline ? 0 : 1] || {};
  const checklistItems = Array.isArray(t("home.syllabus.checklistItems"))
    ? t("home.syllabus.checklistItems")
    : [];
  const shifts = siteConfig.maktab.schedule.shifts || [];
  const BadgeIcon = isOffline ? MapPin : Laptop;

  return (
    <section
      dir={dir}
      className="py-16 sm:py-20 bg-surface-subtle min-h-[70vh]"
    >
      <div className="site-container max-w-5xl space-y-10">
        <div className="rounded-3xl bg-surface-card border border-border-soft p-7 sm:p-10 shadow-sm space-y-5">
          <span className="badge-accent">
            <BadgeIcon className="w-3.5 h-3.5" />
            <span>{card.badge}</span>
          </span>
          <h1 className="heading-primary text-3xl sm:text-4xl text-primary dark:text-white">
            {card.title}
          </h1>
          <p className="text-sm sm:text-base text-text-body leading-relaxed">
            {card.description} {t("home.about.routineValue")}.
          </p>

          {isOffline && (
            <p className="text-xs sm:text-sm font-bold text-text-muted flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent shrink-0" />
              <span>{t("common.address")}</span>
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {shifts.map((shift) => (
              <div
                key={shift.id}
                className="rounded-2xl bg-surface-subtle border border-border-soft p-4 space-y-2"
              >
                <p className="text-sm font-black text-primary dark:text-accent-soft flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent" />
                  <span>
                    {t(`home.schedule.shifts.${shift.id}`)}{" "}
                    {t("pages.quranLessons.shiftSuffix")}
                  </span>
                </p>
                {shift.slots.map((slot) => (
                  <p
                    key={slot}
                    dir="ltr"
                    className="text-xs font-bold text-text-body"
                  >
                    {slot}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-border-soft/60 space-y-3">
            <h2 className="text-lg font-black text-primary dark:text-accent-soft">
              {t("home.syllabus.checklistTitle")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {checklistItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-text-body font-semibold"
                >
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
              <span>{t("pages.quranLessons.applyBtn")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
            <Link
              href="/contact-us"
              className="btn-secondary px-6 py-3 rounded-xl text-sm font-extrabold"
            >
              <span>{t("pages.quranLessons.contactBtn")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdmissionHeroView() {
  const { t, dir } = useLanguage();

  return (
    <section
      dir={dir}
      className="py-10 sm:py-12 border-b border-border-soft/40 bg-surface-card"
    >
      <div className="site-container">
        <div className="rounded-3xl bg-brand-gradient text-white p-7 sm:p-10 shadow-lg border border-border-soft/30 text-center max-w-5xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-surface-tint mb-4">
            <GraduationCap className="w-4 h-4 text-accent-soft" />
            <span>{t("pages.admissionOverview.badge")}</span>
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-snug">
            {t("pages.admissionOverview.title")}
          </h1>
          <p className="text-sm sm:text-base text-surface-tint/90 mt-3 max-w-2xl mx-auto leading-relaxed">
            {t("pages.admissionOverview.subtitle")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <Link
              href={siteConfig.admissionConfig.formRoute || "/admission/form"}
              className="btn-primary text-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t("pages.admissionOverview.applyFormBtn")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
            <a
              href="#fees"
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              {t("pages.admissionOverview.navFees")}
            </a>
            <a
              href="#process"
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              {t("pages.admissionOverview.navProcess")}
            </a>
            <a
              href="#terms"
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              {t("pages.admissionOverview.navTerms")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const PRIVACY_ICONS = [
  Building2,
  Database,
  MapPin,
  UserCheck,
  Lock,
  Trash2,
  Mail,
];

export function PrivacyPolicyView() {
  const { t, dir } = useLanguage();
  const sections = Array.isArray(t("pages.privacyPolicy.sections"))
    ? t("pages.privacyPolicy.sections")
    : [];

  return (
    <div
      dir={dir}
      className="min-h-screen bg-surface-tint/60 dark:bg-surface-dark py-10 sm:py-14 transition-colors duration-300"
    >
      <div className="site-container max-w-4xl">
        <div className="bg-brand-gradient text-white rounded-2xl p-6 sm:p-10 shadow-lg border border-border-soft/30 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>{t("pages.privacyPolicy.badge")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
            {t("pages.privacyPolicy.title")}
          </h1>
          <p className="text-sm sm:text-base text-surface-tint/90 mt-2">
            {t("common.brandFull")}
          </p>
          <p className="text-xs sm:text-sm text-border-soft mt-4">
            {t("pages.privacyPolicy.lastUpdated")} •{" "}
            {t("pages.privacyPolicy.websiteLabel")}{" "}
            <a
              href={siteConfig.contacts.website}
              className="underline hover:text-white"
            >
              {siteConfig.contacts.domain}
            </a>
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((sec, idx) => {
            const IconComp = PRIVACY_ICONS[idx % PRIVACY_ICONS.length];
            const isGps = idx === 2;
            const isDelete = idx === 5;
            const isContact = idx === 6;

            return (
              <section
                key={idx}
                className={`bg-surface-card rounded-2xl p-6 sm:p-8 shadow-xs space-y-4 ${
                  isGps
                    ? "border-2 border-accent/50"
                    : "border border-border-soft/50"
                }`}
              >
                <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
                  <IconComp
                    className={`w-5 h-5 shrink-0 ${
                      isDelete ? "text-rose-600 dark:text-rose-400" : ""
                    }`}
                  />
                  <h2 className="text-lg sm:text-xl font-extrabold">
                    {sec.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-text-body leading-relaxed">
                  {sec.body}
                </p>

                {isDelete && (
                  <div className="pt-1">
                    <Link
                      href="/delete-account"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-sm transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{t("pages.privacyPolicy.deleteCta")}</span>
                    </Link>
                  </div>
                )}

                {isContact && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-1">
                    <div className="p-4 rounded-xl bg-surface-subtle border border-border-soft/40 space-y-1">
                      <div className="font-bold text-primary dark:text-accent-soft">
                        {t("pages.privacyPolicy.institutionLabel")}
                      </div>
                      <div className="text-text-body font-semibold">
                        {t("common.brandFull")}
                      </div>
                      <div className="text-text-muted pt-1">
                        {t("common.address")}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-surface-subtle border border-border-soft/40 space-y-2">
                      <div className="font-bold text-primary dark:text-accent-soft">
                        {t("pages.privacyPolicy.contactsLabel")}
                      </div>
                      <div className="flex items-center gap-2 text-text-body">
                        <Mail className="w-4 h-4 text-accent shrink-0" />
                        <a
                          href={`mailto:${siteConfig.contacts.email}`}
                          className="hover:underline break-all"
                        >
                          {siteConfig.contacts.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-text-body">
                        <Phone className="w-4 h-4 text-accent shrink-0" />
                        <span dir="ltr">{t("common.phoneDisplay")}</span>
                      </div>
                      <div className="text-xs text-text-muted pt-1">
                        {t("common.officeHours")}
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function DeleteAccountView() {
  const { t, dir } = useLanguage();
  const deletedItems = Array.isArray(t("pages.deleteAccount.deletedItems"))
    ? t("pages.deleteAccount.deletedItems")
    : [];

  return (
    <div
      dir={dir}
      className="min-h-screen bg-surface-tint/60 dark:bg-surface-dark py-10 sm:py-14 transition-colors duration-300"
    >
      <div className="site-container max-w-4xl">
        <div className="bg-brand-gradient text-white rounded-2xl p-6 sm:p-10 shadow-lg border border-border-soft/30 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide mb-4">
            <Trash2 className="w-4 h-4" />
            <span>{t("pages.deleteAccount.badge")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
            {t("pages.deleteAccount.title")}
          </h1>
          <p className="text-sm sm:text-base text-surface-tint/90 mt-2">
            {t("common.brandFull")}
          </p>
          <p className="text-xs sm:text-sm text-border-soft mt-3">
            {t("pages.deleteAccount.subtitle")}
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-surface-card rounded-2xl p-6 border border-border-soft/50 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-accent-soft">
                <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold">
                  {t("pages.deleteAccount.deletedTitle")}
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-text-body leading-relaxed list-disc ps-5">
                {deletedItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-card rounded-2xl p-6 border border-border-soft/50 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-accent-soft">
                <FileCheck2 className="w-5 h-5 text-accent shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold">
                  {t("pages.deleteAccount.retainedTitle")}
                </h2>
              </div>
              <p className="text-sm text-text-body leading-relaxed">
                {t("pages.deleteAccount.retainedBody")}
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-text-muted pt-1">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span>{t("pages.deleteAccount.processingTime")}</span>
              </div>
            </section>
          </div>

          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
                {t("pages.deleteAccount.formTitle")}
              </h2>
              <p className="text-sm text-text-muted">
                {t("pages.deleteAccount.formDesc")}
              </p>
            </div>
            <DeleteAccountRequestForm />
          </section>

          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-primary dark:text-accent-soft">
              {t("pages.deleteAccount.directTitle")}
            </h2>
            <p className="text-sm text-text-body leading-relaxed">
              {t("pages.deleteAccount.directDesc")}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
              <a
                href={`mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
                  "After School Maktab Account Deletion Request",
                )}`}
                className="inline-flex items-center gap-2 font-semibold text-primary dark:text-accent-soft hover:underline"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>{siteConfig.contacts.email}</span>
              </a>
              <span
                dir="ltr"
                className="inline-flex items-center gap-2 font-semibold text-primary dark:text-accent-soft"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>{t("common.phoneDisplay")}</span>
              </span>
            </div>
            <div className="pt-2 border-t border-border-soft/40 flex items-center justify-between flex-wrap gap-3 text-xs sm:text-sm">
              <span className="text-text-muted">{t("common.address")}</span>
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-1.5 font-bold text-primary dark:text-accent-soft hover:underline"
              >
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>{t("pages.deleteAccount.privacyLink")}</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
