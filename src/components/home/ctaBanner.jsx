"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

export default function HomeCtaBanner() {
  const { t, dir } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ fullName: "", phone: "", address: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      dir={dir}
      className="relative py-20 sm:py-24 bg-[#F4ECDB] scroll-mt-24"
    >
      <div className="as-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="as-eyebrow">{t("home.contact.eyebrow")}</span>
              <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#13233B] leading-[1.28]">
                {t("home.contact.heading")}
              </h2>
              <OrnamentalDivider />
              <p className="text-[16px] text-[#52607A] leading-relaxed">
                {t("home.contact.intro")}
              </p>
            </div>

            <div className="grid gap-3">
              <div className="flex items-center gap-4 p-4 rounded-[20px] bg-white border border-[#13233B]/10 transition-all duration-300 hover:border-[#C79A3E]/55">
                <span className="w-12 h-12 rounded-[14px] bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <small className="block text-[13px] font-semibold text-[#9C7426]">
                    {t("common.phone")}
                  </small>
                  <b
                    dir="ltr"
                    className="block text-[15.5px] font-semibold text-[#13233B] mt-0.5 break-words"
                  >
                    {t("common.phoneDisplay")}
                  </b>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-[20px] bg-white border border-[#13233B]/10 transition-all duration-300 hover:border-[#C79A3E]/55">
                <span className="w-12 h-12 rounded-[14px] bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <small className="block text-[13px] font-semibold text-[#9C7426]">
                    {t("common.email")}
                  </small>
                  <a
                    href={
                      siteConfig.contacts.emailHref ||
                      `mailto:${siteConfig.contacts.email}`
                    }
                    className="block text-[15.5px] font-semibold text-[#13233B] hover:text-[#1E5A8C] break-all mt-0.5 transition-colors"
                  >
                    {siteConfig.contacts.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-[20px] bg-white border border-[#13233B]/10 transition-all duration-300 hover:border-[#C79A3E]/55">
                <span className="w-12 h-12 rounded-[14px] bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <small className="block text-[13px] font-semibold text-[#9C7426]">
                    {t("common.addressLabel")}
                  </small>
                  <b className="block text-[15.5px] font-medium text-[#13233B] mt-0.5 leading-snug">
                    {t("common.address")}
                  </b>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-[20px] bg-white border border-[#13233B]/10 transition-all duration-300 hover:border-[#C79A3E]/55">
                <span className="w-12 h-12 rounded-[14px] bg-[#0E2A4A] text-[#E6C97F] grid place-items-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <small className="block text-[13px] font-semibold text-[#9C7426]">
                    {t("common.officeHoursLabel")}
                  </small>
                  <b className="block text-[15.5px] font-medium text-[#13233B] mt-0.5">
                    {t("common.officeHours")}
                  </b>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-[#C79A3E]/28 p-6 sm:p-8 lg:p-10 shadow-[0_30px_80px_-40px_rgba(8,27,51,0.45)]">
            <div className="space-y-1.5 pb-6 border-b border-[#13233B]/10">
              <h3 className="as-disp text-2xl sm:text-[26px] font-bold text-[#13233B]">
                {t("home.contact.formTitle")}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#52607A]">
                {t("home.contact.formSubtitle")}
              </p>
            </div>

            {submitted && (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>{t("home.contact.successMessage")}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="maktab-fullName"
                    className="block text-sm font-semibold text-[#13233B] mb-1.5"
                  >
                    {t("home.contact.fullNameLabel")}
                  </label>
                  <input
                    id="maktab-fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={t("home.contact.fullNamePlaceholder")}
                    className="w-full min-h-[50px] rounded-2xl border border-[#13233B]/15 bg-[#FBF7EE] px-4 py-3 text-[15px] text-[#13233B] placeholder:text-[#52607A]/70 focus:outline-none focus:border-[#C79A3E] focus:bg-white focus:ring-4 focus:ring-[#C79A3E]/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="maktab-phone"
                    className="block text-sm font-semibold text-[#13233B] mb-1.5"
                  >
                    {t("home.contact.phoneLabel")}{" "}
                    <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="maktab-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t("home.contact.phonePlaceholder")}
                    className="w-full min-h-[50px] rounded-2xl border border-[#13233B]/15 bg-[#FBF7EE] px-4 py-3 text-[15px] text-[#13233B] placeholder:text-[#52607A]/70 focus:outline-none focus:border-[#C79A3E] focus:bg-white focus:ring-4 focus:ring-[#C79A3E]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="maktab-address"
                  className="block text-sm font-semibold text-[#13233B] mb-1.5"
                >
                  {t("home.contact.addressLabel")}
                </label>
                <input
                  id="maktab-address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder={t("home.contact.addressPlaceholder")}
                  className="w-full min-h-[50px] rounded-2xl border border-[#13233B]/15 bg-[#FBF7EE] px-4 py-3 text-[15px] text-[#13233B] placeholder:text-[#52607A]/70 focus:outline-none focus:border-[#C79A3E] focus:bg-white focus:ring-4 focus:ring-[#C79A3E]/15 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="maktab-message"
                  className="block text-sm font-semibold text-[#13233B] mb-1.5"
                >
                  {t("home.contact.messageLabel")}
                </label>
                <textarea
                  id="maktab-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("home.contact.messagePlaceholder")}
                  className="w-full rounded-2xl border border-[#13233B]/15 bg-[#FBF7EE] px-4 py-3 text-[15px] text-[#13233B] placeholder:text-[#52607A]/70 focus:outline-none focus:border-[#C79A3E] focus:bg-white focus:ring-4 focus:ring-[#C79A3E]/15 transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                className="as-btn-navy w-full min-h-[54px] text-base cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#E6C97F] rtl:rotate-180" />
                <span>{t("home.contact.submitLabel")}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
