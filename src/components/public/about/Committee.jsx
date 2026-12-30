"use client";

import { Award, Briefcase, GraduationCap, Shield, UserCheck } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import SectionEmptyState from "@/components/common/SectionEmptyState";

export default function Committee() {
  const { t, dir } = useLanguage();
  const governingBody = siteConfig.prospectus?.governingBody || {};
  const members = Array.isArray(governingBody.members)
    ? governingBody.members.filter((m) => m && m.nameBn)
    : [];
  const topLeader = members.find((m) => m.tier === "top");
  const executiveMembers = members.filter((m) => m.tier === "executive");
  const adminMembers = members.filter((m) => m.tier === "administration");

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 sm:mb-12">
        <span className="badge-accent mb-3">
          <Shield className="w-3.5 h-3.5" />
          <span>{t("pages.aboutPage.committeeBadge")}</span>
        </span>
        <h2 className="heading-primary">{t("pages.aboutPage.committeeTitle")}</h2>
        <p className="text-sm text-text-muted mt-2 max-w-2xl mx-auto">
          {t("pages.aboutPage.committeeSubtitle")}
        </p>
        <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      {members.length === 0 ? (
        <SectionEmptyState icon={Shield} />
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">
          {topLeader && (
            <div className="flex justify-center">
              <div className="w-full max-w-md bg-brand-gradient-dark text-white rounded-2xl p-6 sm:p-7 shadow-lg border border-gold-accent/50 text-center">
                <span className="w-14 h-14 mx-auto rounded-2xl bg-white/10 border border-gold-accent/50 flex items-center justify-center text-gold-accent mb-4">
                  <Award className="w-7 h-7" />
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {topLeader.nameBn}
                </h3>
                {topLeader.credentialBn && (
                  <p className="text-xs sm:text-sm text-accent-soft font-medium mt-1.5">
                    {topLeader.credentialBn}
                  </p>
                )}
              </div>
            </div>
          )}

          {executiveMembers.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {executiveMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-surface-card border border-border-soft rounded-2xl p-6 shadow-sm text-center flex flex-col items-center"
                >
                  <span className="w-12 h-12 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary mb-3.5">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  <h3 className="text-lg font-extrabold text-primary dark:text-text-body">
                    {member.nameBn}
                  </h3>
                </div>
              ))}
            </div>
          )}

          {adminMembers.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {adminMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-surface-card border border-border-soft border-t-4 border-t-primary rounded-2xl p-6 shadow-sm text-center flex flex-col items-center"
                >
                  <span className="w-12 h-12 rounded-xl bg-primary/10 border border-border-soft flex items-center justify-center text-primary mb-3.5">
                    {member.id === "principal" ? (
                      <GraduationCap className="w-6 h-6" />
                    ) : (
                      <UserCheck className="w-5 h-5" />
                    )}
                  </span>
                  <h3 className="text-lg font-extrabold text-primary dark:text-text-body">
                    {member.nameBn}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
