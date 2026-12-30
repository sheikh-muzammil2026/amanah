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
    <div dir={dir} className="site-container py-10 sm:py-14 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="badge-accent">
          <Phone className="w-3.5 h-3.5" />
          <span>{t("pages.contactPage.badge")}</span>
        </span>
        <h1 className="heading-primary dark:text-accent-soft">
          {t("pages.contactPage.title")}
        </h1>
        <p className="text-sm text-text-muted leading-relaxed">
          {t("pages.contactPage.subtitle")}
        </p>
        <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-surface-card border border-border-soft p-6 sm:p-8 rounded-3xl shadow-sm space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-primary dark:text-accent-soft">
                {t("pages.contactPage.officialTitle")}
              </h2>
              <p className="text-xs font-semibold text-text-muted">
                {t("common.brandFull")}
              </p>
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70">
              <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-text-muted block">
                  {t("common.addressLabel")}
                </span>
                <p className="text-sm sm:text-base font-bold text-text-body mt-0.5">
                  {t("common.address")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70">
              <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold text-text-muted block">
                  {t("common.phone")}
                </span>
                <p
                  dir="ltr"
                  className="text-sm font-bold text-primary dark:text-accent-soft"
                >
                  {t("common.phoneDisplay")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70">
              <Globe className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="space-y-1.5 min-w-0">
                <span className="text-xs font-bold text-text-muted block">
                  {t("common.website")} &amp; {t("common.email")}
                </span>
                <a
                  href={contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-primary dark:text-accent-soft hover:underline flex items-center gap-1.5 break-all"
                >
                  <span>{contact.websiteLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm font-semibold text-text-body hover:text-primary dark:hover:text-accent-soft flex items-center gap-1.5 break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{contact.email}</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-surface-subtle border border-border-soft/70">
              <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-text-muted block">
                  {t("common.officeHoursLabel")}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-text-body mt-0.5">
                  {t("common.officeHours")}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-border-soft/60">
            <span className="text-xs font-bold text-text-muted block mb-2.5">
              {t("pages.contactPage.socialTitle")}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-surface-tint hover:bg-primary text-primary hover:text-white dark:text-accent-soft border border-border-soft font-bold text-xs sm:text-sm transition-colors"
              >
                <Globe className="w-4 h-4 shrink-0" />
                <span>Facebook</span>
              </a>
              <a
                href={contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-surface-tint hover:bg-primary text-primary hover:text-white dark:text-accent-soft border border-border-soft font-bold text-xs sm:text-sm transition-colors"
              >
                <Video className="w-4 h-4 shrink-0" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

        <div
          id="feedback"
          className="lg:col-span-7 bg-surface-card border border-border-soft p-6 sm:p-8 rounded-3xl shadow-sm scroll-mt-24"
        >
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border-soft/60">
            <span className="w-11 h-11 rounded-xl bg-surface-tint border border-border-soft flex items-center justify-center text-primary dark:text-accent-soft shrink-0">
              <MessageSquare className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-primary dark:text-accent-soft">
                {t("pages.contactPage.formTitle")}
              </h2>
              <p className="text-xs text-text-muted mt-0.5">
                {t("pages.contactPage.formSubtitle")}
              </p>
            </div>
          </div>

          {submitted && (
            <div className="mb-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-sm font-bold flex items-center gap-2.5">
              <Check className="w-4 h-4 shrink-0" />
              <span>{t("pages.contactPage.sentSuccess")}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-primary dark:text-accent-soft mb-1.5">
                  {t("pages.contactPage.nameLabel")}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={t("pages.contactPage.namePlaceholder")}
                  value={formData.name}
                  onChange={handleChange}
                  className="input-institutional"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-primary dark:text-accent-soft mb-1.5">
                  {t("pages.contactPage.mobileLabel")}
                </label>
                <input
                  type="text"
                  name="mobile"
                  required
                  placeholder="01XXXXXXXXX"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="input-institutional"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-primary dark:text-accent-soft mb-1.5">
                {t("pages.contactPage.subjectLabel")}
              </label>
              <input
                type="text"
                name="subject"
                required
                placeholder={t("pages.contactPage.subjectPlaceholder")}
                value={formData.subject}
                onChange={handleChange}
                className="input-institutional"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-primary dark:text-accent-soft mb-1.5">
                {t("pages.contactPage.msgLabel")}
              </label>
              <textarea
                name="message"
                required
                rows="4"
                placeholder={t("pages.contactPage.msgPlaceholder")}
                value={formData.message}
                onChange={handleChange}
                className="input-institutional resize-none"
              />
            </div>

            <button type="submit" className="btn-primary w-full py-3.5">
              <Send className="w-4 h-4 rtl:rotate-180" />
              <span>{t("pages.contactPage.sendBtn")}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Zakat & Sadaqah Donation Fund */}
      <section
        id="donation"
        className="scroll-mt-24 rounded-3xl bg-brand-gradient-dark text-white p-6 sm:p-10 shadow-xl border border-gold-accent/40 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gold-accent/15 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl bg-gold-accent/20 border border-gold-accent/50 flex items-center justify-center text-amber-200 shrink-0">
                <HandHeart className="w-6 h-6" />
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white">
                  {t("pages.contactPage.donationTitle")}
                </h2>
                <p className="text-xs font-semibold text-accent-soft uppercase tracking-wider">
                  {t("pages.contactPage.donationBadge")}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              {t("pages.contactPage.donationAppeal")}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                <Landmark className="w-4 h-4 text-gold-accent" />
                <span>{t("pages.contactPage.bankTitle")}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-xs text-slate-300 block">
                    {t("pages.contactPage.accountName")}
                  </span>
                  <span className="font-bold text-white">
                    {donation.accountName}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-300 block">
                    {t("pages.contactPage.bankName")}
                  </span>
                  <span className="font-bold text-white">
                    {donation.bankFull}
                  </span>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-slate-300 block">
                    {t("pages.contactPage.accountNo")}
                  </span>
                  <span className="font-mono text-base sm:text-lg font-extrabold tracking-wider text-amber-200">
                    {donation.accountNumber}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("bank", donation.accountNumber)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-colors cursor-pointer"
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

            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-accent/25 border border-accent-soft/40 flex items-center justify-center text-accent-soft shrink-0">
                  <Smartphone className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-bold text-amber-200 block">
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-colors cursor-pointer"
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
      </section>
    </div>
  );
}
