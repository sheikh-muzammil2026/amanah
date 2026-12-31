"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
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
import PageHero from "@/components/public/shared/PageHero";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

export function BoardOfDirectorsView() {
  const { t, dir, language } = useLanguage();
  const leadership = siteConfig.maktab?.leadership || {};
  const configuredDirectors = Array.isArray(siteConfig.directors)
    ? siteConfig.directors.filter((m) => m && m.nameBn)
    : [];
  const explicitMembers = Array.isArray(leadership.boardMembers)
    ? leadership.boardMembers.filter((m) => m && m.nameBn)
    : [];
  const legacyMembers = [
    leadership.chiefAdvisor,
    leadership.chiefCoordinator,
  ].filter((m) => m && m.nameBn);
  const members =
    configuredDirectors.length > 0
      ? configuredDirectors
      : explicitMembers.length > 0
        ? explicitMembers
        : legacyMembers;
  const hasCoordinatorMessage = Boolean(leadership.chiefCoordinator?.messageBn);

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrowKey="pages.board.badge"
        titleKey="pages.board.title"
        subtitleKey="common.brandFull"
      />

      <section className="py-14 sm:py-20 min-h-[55vh]">
        <div className="as-container space-y-10">
          {members.length === 0 ? (
            <SectionEmptyState icon={Users} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {members.map((member, index) => {
                const IconComp = index === 0 ? Award : ShieldCheck;
                return (
                  <div
                    key={member.id || member.nameBn || index}
                    className="as-card p-7 sm:p-8 space-y-3.5 text-center"
                  >
                    <span className="w-14 h-14 mx-auto rounded-2xl bg-[#0E2A4A] text-[#E6C97F] flex items-center justify-center shadow-sm">
                      <IconComp className="w-7 h-7" />
                    </span>
                    {(member.roleBn || member.roleEn) && (
                      <span className="inline-block px-3.5 py-1 rounded-full bg-[#FBF7EE] text-xs font-bold text-[#9C7426] border border-[#C79A3E]/35">
                        {[member.roleBn, member.roleEn]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    )}
                    <h2 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                      {language === "en"
                        ? member.nameEn || member.nameBn
                        : language === "ar"
                          ? member.nameAr || member.nameBn
                          : member.nameBn}
                    </h2>
                    {(member.credentialBn || member.credentialEn) && (
                      <p className="text-xs sm:text-sm text-[#52607A] leading-relaxed">
                        {language === "en"
                          ? member.credentialEn || member.credentialBn
                          : language === "ar"
                            ? member.credentialAr || member.credentialBn
                            : member.credentialBn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {hasCoordinatorMessage && (
            <div className="text-center">
              <Link href="/message-from-chairman" className="as-btn-navy">
                <span>{t("pages.board.readCoordinatorMessage")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function MessageFromChairmanView() {
  const { t, dir } = useLanguage();
  const chiefCoordinator = siteConfig.maktab?.leadership?.chiefCoordinator;
  const hasMessage = Boolean(
    chiefCoordinator?.nameBn && chiefCoordinator?.messageBn,
  );

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrowKey="pages.chairman.badge"
        titleKey="pages.chairman.title"
        subtitleKey="common.brandFull"
      />

      <section className="py-14 sm:py-20 min-h-[55vh]">
        <div className="as-container max-w-4xl">
          {!hasMessage ? (
            <SectionEmptyState icon={Quote} />
          ) : (
            <div className="as-card overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#C79A3E] via-[#E6C97F] to-[#0E2A4A]" />
              <div className="p-7 sm:p-10 space-y-6">
                <div className="space-y-2.5">
                  <span className="as-eyebrow">
                    {t("pages.chairman.coordinatorBadge")}
                  </span>
                  <h2 className="as-disp text-2xl sm:text-3xl font-bold text-[#13233B]">
                    {chiefCoordinator.roleBn}
                    {t("pages.chairman.roleSuffix")}
                  </h2>
                  <p className="text-sm sm:text-base font-bold text-[#9C7426]">
                    {chiefCoordinator.nameBn} — {t("common.brandFull")}
                  </p>
                  <OrnamentalDivider />
                </div>

                <div className="rounded-2xl bg-[#FBF7EE] border border-[#C79A3E]/30 p-6 sm:p-8 space-y-4">
                  <Quote className="w-8 h-8 text-[#C79A3E]/55" />
                  <p className="text-sm sm:text-base text-[#13233B] leading-[1.9] text-justify">
                    {chiefCoordinator.messageBn}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link href="/admission" className="as-btn-navy">
                    <span>{t("pages.chairman.applyBtn")}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                  <Link href="/our-story" className="as-btn-ghost-light">
                    <span>{t("pages.chairman.learnMoreBtn")}</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function MissionVisionView() {
  const { t, dir } = useLanguage();
  const paragraphs = Array.isArray(t("home.about.paragraphs"))
    ? t("home.about.paragraphs")
    : [];

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrowKey="pages.missionVision.badge"
        titleKey="pages.missionVision.title"
        subtitle={`${t("common.brandFull")} — ${t("common.slogan")}`}
      />

      <section className="as-patterned py-14 sm:py-20 border-b border-[#13233B]/10">
        <div className="as-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <div className="as-card p-7 sm:p-9 space-y-4">
              <span className="w-12 h-12 rounded-2xl bg-[#0E2A4A] text-[#E6C97F] flex items-center justify-center shadow-sm">
                <Target className="w-6 h-6" />
              </span>
              <h2 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                {t("pages.missionVision.missionTitle")}
              </h2>
              <OrnamentalDivider />
              <p className="text-sm sm:text-base text-[#52607A] leading-[1.85] text-justify">
                {paragraphs[2] || ""}
              </p>
            </div>

            <div className="as-card p-7 sm:p-9 space-y-4">
              <span className="w-12 h-12 rounded-2xl bg-[#0E2A4A] text-[#E6C97F] flex items-center justify-center shadow-sm">
                <Compass className="w-6 h-6" />
              </span>
              <h2 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                {t("pages.missionVision.visionTitle")}
              </h2>
              <OrnamentalDivider />
              <p className="text-sm sm:text-base text-[#52607A] leading-[1.85] text-justify">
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
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrow={card.badge || (isOffline ? "Offline Quran" : "Online Quran")}
        title={card.title || ""}
        subtitle={card.description || ""}
        parentTrail={{ labelKey: "menu.our_classes", href: "/our-classes" }}
      />

      <section className="py-14 sm:py-20">
        <div className="as-container max-w-5xl space-y-8">
          <div className="as-card p-6 sm:p-10 space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#13233B]/10">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-2xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <BadgeIcon className="w-6 h-6" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9C7426]">
                    {card.badge}
                  </span>
                  <h2 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                    {card.title}
                  </h2>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBF7EE] border border-[#C79A3E]/35 text-xs font-bold text-[#13233B]">
                <Clock className="w-3.5 h-3.5 text-[#9C7426]" />
                <span>{t("home.about.routineValue")}</span>
              </span>
            </div>

            {isOffline && (
              <div className="as-cinfo-item bg-[#FBF7EE]/70">
                <span className="w-9 h-9 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <small className="block text-[11px] font-bold text-[#9C7426]">
                    {t("common.addressLabel")}
                  </small>
                  <p className="text-sm font-bold text-[#13233B]">
                    {t("common.address")}
                  </p>
                </div>
              </div>
            )}

            {/* Shift Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {shifts.map((shift) => (
                <div
                  key={shift.id}
                  className="rounded-2xl bg-[#FBF7EE] border border-[#C79A3E]/35 p-4 sm:p-5 space-y-2.5"
                >
                  <p className="as-disp text-base font-bold text-[#13233B] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#9C7426]" />
                    <span>
                      {t(`home.schedule.shifts.${shift.id}`)}{" "}
                      {t("pages.quranLessons.shiftSuffix")}
                    </span>
                  </p>
                  <div className="space-y-1">
                    {shift.slots.map((slot) => (
                      <p
                        key={slot}
                        dir="ltr"
                        className="text-xs sm:text-sm font-bold text-[#52607A]"
                      >
                        {slot}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Syllabus Checklist */}
            <div className="pt-5 border-t border-[#13233B]/10 space-y-4">
              <h3 className="as-disp text-lg sm:text-xl font-bold text-[#13233B]">
                {t("home.syllabus.checklistTitle")}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {checklistItems.map((item) => (
                  <li
                    key={item}
                    className="as-check-item text-sm sm:text-[15px] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="pt-3 flex flex-wrap gap-3.5">
              <Link href="/admission#enroll" className="as-btn-navy">
                <span>{t("pages.quranLessons.applyBtn")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link href="/contact-us" className="as-btn-ghost-light">
                <span>{t("pages.quranLessons.contactBtn")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AdmissionHeroView() {
  const { t, dir } = useLanguage();

  return (
    <div dir={dir}>
      <PageHero
        eyebrowKey="pages.admissionOverview.badge"
        titleKey="pages.admissionOverview.title"
        subtitleKey="pages.admissionOverview.subtitle"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={siteConfig.admissionConfig.formRoute || "/admission/form"}
            className="as-btn-gold text-sm"
          >
            <GraduationCap className="w-4 h-4" />
            <span>{t("pages.admissionOverview.applyFormBtn")}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </PageHero>
    </div>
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
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrowKey="pages.privacyPolicy.badge"
        titleKey="pages.privacyPolicy.title"
        subtitle={t("common.brandFull")}
      >
        <p className="text-xs sm:text-sm text-white/75">
          {t("pages.privacyPolicy.lastUpdated")} •{" "}
          {t("pages.privacyPolicy.websiteLabel")}{" "}
          <a
            href={siteConfig.contacts.website}
            className="text-[#E6C97F] underline hover:text-white"
          >
            {siteConfig.contacts.domain}
          </a>
        </p>
      </PageHero>

      <section className="py-14 sm:py-18">
        <div className="as-container max-w-4xl space-y-5">
          {sections.map((sec, idx) => {
            const IconComp = PRIVACY_ICONS[idx % PRIVACY_ICONS.length];
            const isGps = idx === 2;
            const isDelete = idx === 5;
            const isContact = idx === 6;

            return (
              <section
                key={idx}
                className={`as-card p-6 sm:p-8 space-y-4 ${
                  isGps ? "!border-[#C79A3E]" : ""
                }`}
              >
                <div className="flex items-center gap-3 text-[#13233B]">
                  <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                    <IconComp
                      className={`w-5 h-5 ${isDelete ? "text-rose-300" : ""}`}
                    />
                  </span>
                  <h2 className="as-disp text-lg sm:text-xl font-bold">
                    {sec.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#52607A] leading-[1.85]">
                  {sec.body}
                </p>

                {isDelete && (
                  <div className="pt-1">
                    <Link
                      href="/delete-account"
                      className="as-btn-navy text-xs sm:text-sm py-2.5 px-5"
                    >
                      <Trash2 className="w-4 h-4 text-[#E6C97F]" />
                      <span>{t("pages.privacyPolicy.deleteCta")}</span>
                    </Link>
                  </div>
                )}

                {isContact && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-1">
                    <div className="p-4 rounded-xl bg-[#FBF7EE] border border-[#C79A3E]/30 space-y-1">
                      <div className="text-xs font-bold text-[#9C7426]">
                        {t("pages.privacyPolicy.institutionLabel")}
                      </div>
                      <div className="text-[#13233B] font-bold">
                        {t("common.brandFull")}
                      </div>
                      <div className="text-[#52607A] pt-1">
                        {t("common.address")}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FBF7EE] border border-[#C79A3E]/30 space-y-2">
                      <div className="text-xs font-bold text-[#9C7426]">
                        {t("pages.privacyPolicy.contactsLabel")}
                      </div>
                      <div className="flex items-center gap-2 text-[#13233B]">
                        <Mail className="w-4 h-4 text-[#9C7426] shrink-0" />
                        <a
                          href={`mailto:${siteConfig.contacts.email}`}
                          className="hover:underline break-all font-semibold"
                        >
                          {siteConfig.contacts.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-[#13233B] font-semibold">
                        <Phone className="w-4 h-4 text-[#9C7426] shrink-0" />
                        <span dir="ltr">{t("common.phoneDisplay")}</span>
                      </div>
                      <div className="text-xs text-[#52607A] pt-1">
                        {t("common.officeHours")}
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function DeleteAccountView() {
  const { t, dir } = useLanguage();
  const deletedItems = Array.isArray(t("pages.deleteAccount.deletedItems"))
    ? t("pages.deleteAccount.deletedItems")
    : [];

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      <PageHero
        eyebrowKey="pages.deleteAccount.badge"
        titleKey="pages.deleteAccount.title"
        subtitleKey="pages.deleteAccount.subtitle"
      />

      <section className="py-14 sm:py-18">
        <div className="as-container max-w-4xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="as-card p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2.5 text-[#13233B]">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
                <h2 className="as-disp text-base sm:text-lg font-bold">
                  {t("pages.deleteAccount.deletedTitle")}
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-[#52607A] leading-relaxed list-disc ps-5">
                {deletedItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="as-card p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2.5 text-[#13233B]">
                <FileCheck2 className="w-5 h-5 text-[#9C7426] shrink-0" />
                <h2 className="as-disp text-base sm:text-lg font-bold">
                  {t("pages.deleteAccount.retainedTitle")}
                </h2>
              </div>
              <p className="text-sm text-[#52607A] leading-relaxed">
                {t("pages.deleteAccount.retainedBody")}
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-[#9C7426] pt-1">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{t("pages.deleteAccount.processingTime")}</span>
              </div>
            </section>
          </div>

          <section className="as-formcard p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h2 className="as-disp text-lg sm:text-xl font-bold text-[#13233B]">
                {t("pages.deleteAccount.formTitle")}
              </h2>
              <p className="text-sm text-[#52607A]">
                {t("pages.deleteAccount.formDesc")}
              </p>
            </div>
            <DeleteAccountRequestForm />
          </section>

          <section className="as-card p-6 sm:p-8 space-y-4">
            <h2 className="as-disp text-base sm:text-lg font-bold text-[#13233B]">
              {t("pages.deleteAccount.directTitle")}
            </h2>
            <p className="text-sm text-[#52607A] leading-relaxed">
              {t("pages.deleteAccount.directDesc")}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
              <a
                href={`mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
                  `${siteConfig.name.en} Account Deletion Request`,
                )}`}
                className="inline-flex items-center gap-2 font-bold text-[#13233B] hover:text-[#9C7426] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#9C7426] shrink-0" />
                <span>{siteConfig.contacts.email}</span>
              </a>
              <span
                dir="ltr"
                className="inline-flex items-center gap-2 font-bold text-[#13233B]"
              >
                <Phone className="w-4 h-4 text-[#9C7426] shrink-0" />
                <span>{t("common.phoneDisplay")}</span>
              </span>
            </div>
            <div className="pt-3 border-t border-[#13233B]/10 flex items-center justify-between flex-wrap gap-3 text-xs sm:text-sm">
              <span className="text-[#52607A]">{t("common.address")}</span>
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-1.5 font-bold text-[#13233B] hover:text-[#9C7426] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#9C7426]" />
                <span>{t("pages.deleteAccount.privacyLink")}</span>
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
