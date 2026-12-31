"use client";

import { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  HandHeart,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Smartphone,
  Video,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import PageHero from "@/components/public/shared/PageHero";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

export default function ContactComponent() {
  const { t, dir } = useLanguage();
  const { donation, contact } = siteConfig.prospectus.donationAndContact;
  const [copiedKey, setCopiedKey] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const handleCopy = async (key, value) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const el = document.createElement("textarea");
        el.value = value;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2200);
    } catch (err) {
      console.error("Failed to copy value:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", mobile: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE]">
      {/* Page Hero */}
      <PageHero
        eyebrow="Contact Us"
        titleKey="pages.contactPage.title"
        subtitleKey="pages.contactPage.subtitle"
      />

      {/* Main Contact Info & Inquiry Form Band */}
      <section className="py-14 sm:py-20 bg-[#FBF7EE] border-b border-[#13233B]/10">
        <div className="as-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Official Contact Info Cards (as-cinfo) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="as-eyebrow">
                {t("pages.contactPage.badge")}
              </span>
              <h2 className="as-heading as-disp text-2xl sm:text-3xl font-bold text-[#13233B] leading-snug">
                {t("pages.contactPage.officialTitle")}
              </h2>
              <OrnamentalDivider />
              <p className="text-sm text-[#52607A]">{t("common.brandFull")}</p>
            </div>

            <div className="space-y-3">
              <div className="as-cinfo-item">
                <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#9C7426] block">
                    {t("common.addressLabel")}
                  </span>
                  <p className="text-sm font-bold text-[#13233B] mt-0.5 leading-snug">
                    {t("common.address")}
                  </p>
                </div>
              </div>

              <div className="as-cinfo-item">
                <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#9C7426] block">
                    {t("common.phone")}
                  </span>
                  <a
                    href={`tel:${siteConfig.contacts.phone?.[0] || ""}`}
                    dir="ltr"
                    className="text-sm font-bold text-[#13233B] hover:text-[#1E5A8C] transition-colors mt-0.5 inline-block"
                  >
                    {t("common.phoneDisplay")}
                  </a>
                </div>
              </div>

              <div className="as-cinfo-item">
                <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <div className="space-y-1 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#9C7426] block">
                    {t("common.website")} &amp; {t("common.email")}
                  </span>
                  <a
                    href={contact.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#13233B] hover:text-[#1E5A8C] hover:underline flex items-center gap-1.5 break-all"
                  >
                    <span>{contact.websiteLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#9C7426]" />
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm font-semibold text-[#52607A] hover:text-[#13233B] flex items-center gap-1.5 break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#9C7426] shrink-0" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="as-cinfo-item">
                <span className="w-10 h-10 rounded-xl bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#9C7426] block">
                    {t("common.officeHoursLabel")}
                  </span>
                  <p className="text-sm font-semibold text-[#13233B] mt-0.5">
                    {t("common.officeHours")}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wide text-[#9C7426] block mb-2.5">
                {t("pages.contactPage.socialTitle")}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="as-btn-ghost-light py-2.5 text-xs sm:text-sm"
                >
                  <Globe className="w-4 h-4 text-[#9C7426] shrink-0" />
                  <span>Facebook</span>
                </a>
                <a
                  href={contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="as-btn-ghost-light py-2.5 text-xs sm:text-sm"
                >
                  <Video className="w-4 h-4 text-[#9C7426] shrink-0" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Inquiry Form Card (as-formcard) */}
          <div
            id="feedback"
            className="lg:col-span-7 as-formcard p-6 sm:p-8 lg:p-10 scroll-mt-24"
          >
            <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-[#13233B]/10">
              <div>
                <h2 className="as-disp text-xl sm:text-2xl font-bold text-[#13233B]">
                  {t("pages.contactPage.formTitle")}
                </h2>
                <p className="text-xs sm:text-sm text-[#52607A] mt-0.5">
                  {t("pages.contactPage.formSubtitle")}
                </p>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-[#FBF7EE] border border-[#C79A3E]/35 text-[#9C7426] grid place-items-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </span>
            </div>

            {submitted && (
              <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2.5">
                <Check className="w-4 h-4 shrink-0" />
                <span>{t("pages.contactPage.sentSuccess")}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-[#13233B] mb-1.5">
                    {t("pages.contactPage.nameLabel")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={t("pages.contactPage.namePlaceholder")}
                    value={formData.name}
                    onChange={handleChange}
                    className="as-input"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-[#13233B] mb-1.5">
                    {t("pages.contactPage.mobileLabel")}
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    required
                    placeholder="01XXXXXXXXX"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="as-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#13233B] mb-1.5">
                  {t("pages.contactPage.subjectLabel")}
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder={t("pages.contactPage.subjectPlaceholder")}
                  value={formData.subject}
                  onChange={handleChange}
                  className="as-input"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#13233B] mb-1.5">
                  {t("pages.contactPage.msgLabel")}
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder={t("pages.contactPage.msgPlaceholder")}
                  value={formData.message}
                  onChange={handleChange}
                  className="as-input resize-none"
                />
              </div>

              <button
                type="submit"
                className="as-btn-navy w-full py-3.5 text-sm sm:text-base cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#E6C97F] rtl:rotate-180" />
                <span>{t("pages.contactPage.sendBtn")}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Zakat & Sadaqah Donation Fund (Deep Night + Gold Accent Band) */}
      <section
        id="donation"
        className="as-patterned py-14 sm:py-18 scroll-mt-24"
      >
        <div className="as-container">
          <div className="as-diff as-light rounded-3xl text-white p-6 sm:p-10 shadow-xl border border-[#E6C97F]/35">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-2xl bg-[#E6C97F]/15 border border-[#E6C97F]/45 flex items-center justify-center text-[#E6C97F] shrink-0">
                    <HandHeart className="w-6 h-6" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E6C97F]">
                      {t("pages.contactPage.donationBadge")}
                    </p>
                    <h2 className="as-disp text-xl sm:text-2xl font-bold text-white mt-0.5">
                      {t("pages.contactPage.donationTitle")}
                    </h2>
                  </div>
                </div>

                <OrnamentalDivider light />

                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {t("pages.contactPage.donationAppeal")}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-2xl bg-white/[0.06] border border-[#E6C97F]/25 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6C97F]">
                    <Landmark className="w-4 h-4" />
                    <span>{t("pages.contactPage.bankTitle")}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-xs text-white/65 block">
                        {t("pages.contactPage.accountName")}
                      </span>
                      <span className="font-bold text-white">
                        {donation.accountName}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-white/65 block">
                        {t("pages.contactPage.bankName")}
                      </span>
                      <span className="font-bold text-white">
                        {donation.bankFull}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-white/65 block">
                        {t("pages.contactPage.accountNo")}
                      </span>
                      <span className="font-mono text-base sm:text-lg font-extrabold tracking-wider text-[#E6C97F]">
                        {donation.accountNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("bank", donation.accountNumber)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-white/10 hover:bg-[#E6C97F] hover:text-[#081B33] border border-[#E6C97F]/35 text-white transition-colors cursor-pointer"
                    >
                      {copiedKey === "bank" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>{t("common.copied")}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t("common.copy")}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-[#E6C97F]/25 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#E6C97F]/15 border border-[#E6C97F]/35 flex items-center justify-center text-[#E6C97F] shrink-0">
                      <Smartphone className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-xs font-bold text-[#E6C97F] block">
                        {t("pages.contactPage.mobileBanking")}
                      </span>
                      <span className="font-mono text-base sm:text-lg font-extrabold text-white">
                        {donation.mobileBankingNumber}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("mobile", donation.mobileBankingNumber)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-white/10 hover:bg-[#E6C97F] hover:text-[#081B33] border border-[#E6C97F]/35 text-white transition-colors cursor-pointer"
                  >
                    {copiedKey === "mobile" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{t("common.copied")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t("common.copy")}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
