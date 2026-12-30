"use client";

import Link from "next/link";
import { ArrowRight, Bell, Clock, CloudSun, Moon, Sun } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { OrnamentalDivider } from "@/components/home/OrnamentalDivider";

const SHIFT_ICONS = {
  morning: Sun,
  afternoon: CloudSun,
  evening: Moon,
};

function parseNoticeDateParts(rawDate, dateLocale, fallbackLabel) {
  if (!rawDate) return { day: "—", monthYear: fallbackLabel, full: "" };
  try {
    const d = new Date(rawDate);
    if (Number.isNaN(d.getTime())) {
      return { day: "—", monthYear: String(rawDate), full: String(rawDate) };
    }
    const day = d.toLocaleDateString(dateLocale, { day: "2-digit" });
    const month = d.toLocaleDateString(dateLocale, { month: "short" });
    const year = d.toLocaleDateString(dateLocale, { year: "numeric" });
    const full = d.toLocaleDateString(dateLocale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    return { day, monthYear: `${month} ${year}`, full };
  } catch {
    return { day: "—", monthYear: String(rawDate), full: String(rawDate) };
  }
}

export default function ScheduleAndNoticesSection({ initialNotices = [] }) {
  const { t, dir, dateLocale } = useLanguage();
  const { schedule } = siteConfig.maktab;
  const notices = Array.isArray(initialNotices) ? initialNotices.slice(0, 5) : [];

  return (
    <section
      id="schedule"
      dir={dir}
      className="relative py-20 sm:py-24 bg-[#F4ECDB] border-b border-[#13233B]/10 scroll-mt-24"
    >
      <div className="as-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: 3 Shift Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="as-eyebrow">{t("home.schedule.eyebrow")}</span>
              <h2 className="as-heading as-disp text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#13233B] leading-[1.28]">
                {t("home.schedule.headingPrefix")}{" "}
                <em>{t("home.schedule.headingAccent")}</em>
              </h2>
              <OrnamentalDivider />
              <p className="text-[16px] sm:text-[17px] text-[#52607A] leading-relaxed">
                {t("home.schedule.intro")}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {schedule.shifts.map((shift, idx) => {
                const ShiftIcon = SHIFT_ICONS[shift.id] || Clock;
                const isEvening = idx === 2 || shift.id === "evening";
                const shiftTitle =
                  t(`home.schedule.shifts.${shift.id}`) || shift.title;
                return (
                  <div
                    key={shift.id}
                    className="rounded-3xl bg-white border border-[#13233B]/10 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)] hover:border-[#C79A3E]/50 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <span
                        className={`w-12 h-12 rounded-full grid place-items-center mb-3.5 ${
                          isEvening
                            ? "bg-[#0E2A4A] text-[#E6C97F]"
                            : "bg-[#F7F0E1] text-[#9C7426]"
                        }`}
                      >
                        <ShiftIcon className="w-5 h-5" />
                      </span>
                      <h3 className="as-disp text-[22px] font-bold text-[#13233B]">
                        {shiftTitle}
                      </h3>
                    </div>

                    <ul className="space-y-2">
                      {shift.slots.map((slot) => (
                        <li
                          key={slot}
                          dir="ltr"
                          className="flex items-center gap-2 rounded-xl bg-[#FBF7EE] border border-[#C79A3E]/20 px-3 py-2 text-[13.5px] font-semibold text-[#52607A]"
                        >
                          <Clock className="w-3.5 h-3.5 text-[#9C7426] shrink-0" />
                          <span className="truncate">{slot}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link href={schedule.cta.href} className="as-btn-navy">
                <span>{t("home.schedule.cta")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Live Notice Board */}
          <aside className="lg:col-span-5 rounded-[26px] bg-white border border-[#13233B]/10 shadow-[0_30px_70px_-30px_rgba(8,27,51,0.4)] overflow-hidden">
            <div className="bg-[#0E2A4A] text-white px-6 py-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-[#E6C97F] shrink-0" />
                <h3 className="as-disp text-[19px] font-semibold text-white">
                  {t("home.schedule.noticeHeader")}
                </h3>
              </div>
              <Link
                href={schedule.noticeViewAll.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#E6C97F] hover:text-white transition-colors"
              >
                <span>{t("home.schedule.noticeViewAll")}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>

            <div className="p-4 sm:p-5">
              {notices.length > 0 ? (
                <ul className="space-y-2.5">
                  {notices.map((notice, idx) => {
                    const noticeId = notice._id || notice.id || idx;
                    const title =
                      notice.title ||
                      notice.noticeTitle ||
                      notice.headline ||
                      t("home.schedule.noticeFallbackTitle");
                    const dateParts = parseNoticeDateParts(
                      notice.date || notice.publishedAt || notice.createdAt,
                      dateLocale,
                      t("home.schedule.noticeFallbackTitle"),
                    );
                    const summary =
                      notice.description || notice.content || notice.summary || "";

                    return (
                      <li key={noticeId}>
                        <Link
                          href={schedule.noticeViewAll.href}
                          className="group flex items-center gap-4 p-3.5 rounded-2xl border border-transparent hover:bg-[#FBF7EE] hover:border-[#C79A3E]/30 transition-all duration-300"
                        >
                          <div className="w-16 shrink-0 flex flex-col items-center justify-center py-2 px-1.5 rounded-xl bg-[#F7F0E1] border border-[#C79A3E]/35 text-center">
                            <span className="as-disp text-xl font-bold text-[#0E2A4A] leading-none">
                              {dateParts.day}
                            </span>
                            <span className="text-[11px] font-semibold text-[#9C7426] mt-1 leading-tight">
                              {dateParts.monthYear}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="as-disp text-[15.5px] font-bold text-[#13233B] group-hover:text-[#1E5A8C] transition-colors line-clamp-2 leading-snug">
                              {title}
                            </h4>
                            {summary && (
                              <p className="text-xs text-[#52607A] line-clamp-2 mt-1 leading-relaxed">
                                {summary}
                              </p>
                            )}
                          </div>

                          <ArrowRight className="w-4 h-4 text-[#9C7426] shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-center py-10 px-4 space-y-2.5">
                  <span className="w-12 h-12 mx-auto rounded-2xl bg-[#F7F0E1] border border-[#C79A3E]/30 flex items-center justify-center text-[#9C7426]">
                    <Bell className="w-5 h-5" />
                  </span>
                  <p className="as-disp text-base font-bold text-[#13233B]">
                    {t("home.schedule.noNoticesTitle")}
                  </p>
                  <p className="text-xs sm:text-sm text-[#52607A] max-w-xs mx-auto">
                    {t("home.schedule.noNoticesSubtitle")}
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
