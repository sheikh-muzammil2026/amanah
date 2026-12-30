"use client";

import { useState } from "react";
import {
  Mail,
  MessageCircle,
  Copy,
  CheckCircle2,
  AlertCircle,
  Send,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export default function DeleteAccountRequestForm() {
  const { t, dir } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("student");
  const [identifier, setIdentifier] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  const roleOptions = [
    { value: "student", label: t("pages.deleteAccount.form.roles.student") },
    { value: "parent", label: t("pages.deleteAccount.form.roles.parent") },
    { value: "teacher", label: t("pages.deleteAccount.form.roles.teacher") },
    { value: "staff", label: t("pages.deleteAccount.form.roles.staff") },
  ];

  const buildRequestText = () => {
    const selectedRoleLabel =
      roleOptions.find((r) => r.value === role)?.label || role;
    return [
      `${siteConfig.name.fullEn} — Account / Data Deletion Request`,
      "----------------------------------------------",
      `Full Name: ${fullName.trim()}`,
      `Account Role: ${selectedRoleLabel}`,
      `Registered Email / Portal ID: ${identifier.trim()}`,
      `Contact Phone: ${phone.trim()}`,
      `Reason / Details: ${reason.trim() || "N/A"}`,
      "",
      `I confirm that I am requesting deletion of this ${siteConfig.name.fullEn} portal account/data.`,
    ].join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !identifier.trim() || !phone.trim() || !confirmed) {
      setError(t("pages.deleteAccount.form.errorRequired"));
      return;
    }

    const bodyText = buildRequestText();
    const subject = `Account Deletion Request - ${fullName.trim()} (${identifier.trim()})`;
    const mailtoUrl = `mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyText)}`;
    const whatsappUrl = `https://wa.me/${siteConfig.contacts.whatsappRaw}?text=${encodeURIComponent(
      bodyText,
    )}`;

    setSubmittedPayload({ bodyText, mailtoUrl, whatsappUrl });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedPayload?.bodyText) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.bodyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div dir={dir} className="space-y-6">
      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs sm:text-sm font-semibold flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="del-fullname"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              {t("pages.deleteAccount.form.fullName")}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="del-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t("pages.deleteAccount.form.fullNamePh")}
              className="input-institutional"
            />
          </div>

          <div>
            <label
              htmlFor="del-role"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              {t("pages.deleteAccount.form.accountRole")}
            </label>
            <select
              id="del-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="input-institutional"
            >
              {roleOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="del-identifier"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              {t("pages.deleteAccount.form.identifier")}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="del-identifier"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={t("pages.deleteAccount.form.identifierPh")}
              className="input-institutional"
            />
          </div>

          <div>
            <label
              htmlFor="del-phone"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              {t("pages.deleteAccount.form.phone")}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="del-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t("pages.deleteAccount.form.phonePh")}
              className="input-institutional"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="del-reason"
            className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
          >
            {t("pages.deleteAccount.form.reason")}
          </label>
          <textarea
            id="del-reason"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={t("pages.deleteAccount.form.reasonPh")}
            className="input-institutional resize-y"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-text-body cursor-pointer select-none pt-1">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-border-soft accent-primary"
          />
          <span>{t("pages.deleteAccount.form.confirmText")}</span>
        </label>

        <button type="submit" className="btn-navy w-full sm:w-auto">
          <Send className="w-4 h-4 rtl:rotate-180" />
          <span>{t("pages.deleteAccount.formTitle")}</span>
        </button>
      </form>

      {submittedPayload && (
        <div className="p-5 rounded-2xl bg-surface-tint/60 dark:bg-surface-subtle border border-border-soft space-y-4">
          <div className="flex items-start gap-2.5 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold">
                {t("pages.deleteAccount.formTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-text-muted">
                {t("pages.deleteAccount.formDesc")}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={submittedPayload.mailtoUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{t("pages.deleteAccount.form.sendEmailBtn")}</span>
            </a>

            <a
              href={submittedPayload.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t("pages.deleteAccount.form.sendWhatsappBtn")}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-card hover:bg-surface-tint text-primary dark:text-accent-soft border border-border-soft text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>
                {copied
                  ? t("common.copied")
                  : t("pages.deleteAccount.form.copyBtn")}
              </span>
            </button>
          </div>

          <pre
            dir="ltr"
            className="p-3.5 rounded-xl bg-surface-card border border-border-soft/50 text-xs text-text-body whitespace-pre-wrap break-words font-mono"
          >
            {submittedPayload.bodyText}
          </pre>
        </div>
      )}
    </div>
  );
}
