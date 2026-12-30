"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getRoleDashboardPath, getRoleDisplayName } from "@/lib/roleRouting";
import { performHardLogout } from "@/lib/logoutClient";
import { useLanguage } from "@/context/LanguageContext";
import LinkPendingHint from "@/components/common/LinkPendingHint";
import {
  Home,
  FileText,
  GraduationCap,
  BookOpen,
  Menu,
  X,
  ChevronRight,
  Info,
  School,
  Image as ImageIcon,
  PhoneCall,
  UserCheck,
  LogIn,
  LogOut,
} from "lucide-react";

const FIRST_SECTION_HASHES = new Set([
  "profile",
  "teachers",
  "timeline",
  "about",
  "hifz",
]);

export default function BottomNavbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const { data: session } = authClient.useSession();
  const isLoggedIn = !!session?.user;
  const userRole = session?.user?.role;
  const userName = session?.user?.name;

  const getDashboardPath = () => {
    if (!userRole) return "/dashboard";
    return getRoleDashboardPath(userRole);
  };

  const handleLogout = async () => {
    setIsMenuOpen(false);
    await performHardLogout();
  };

  const handleSubmenuClick = useCallback(
    (e, href) => {
      setIsMenuOpen(false);
      setActiveDropdown(null);

      if (!href) return;

      const currentPath =
        typeof window !== "undefined" ? window.location.pathname : pathname;

      if (!href.includes("#")) {
        if (currentPath === href) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const [targetPath, hash] = href.split("#");
      const normalizedTarget = targetPath || "/";

      if (currentPath === normalizedTarget) {
        if (FIRST_SECTION_HASHES.has(hash)) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.history.pushState(null, "", href);
          return;
        }

        const element = document.getElementById(hash);
        if (element) {
          e.preventDefault();
          const header = document.querySelector("header");
          const headerHeight = header ? header.offsetHeight : 70;
          const top =
            element.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            16;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          window.history.pushState(null, "", href);
        }
      }
    },
    [pathname],
  );

  const menuItems = [
    { name: t("menu.home"), href: "/", icon: <Home className="w-4 h-4" /> },
    {
      name: t("menu.about"),
      icon: <Info className="w-4 h-4" />,
      dropdown: [
        { name: t("menu.our_story"), href: "/our-story" },
        { name: t("menu.board_of_directors"), href: "/board-of-directors" },
        {
          name: t("menu.message_from_coordinator"),
          href: "/message-from-chairman",
        },
        { name: t("menu.meet_our_teachers"), href: "/meet-our-teachers" },
        { name: t("menu.mission_vision"), href: "/mission-vision" },
      ],
    },
    {
      name: t("menu.our_classes"),
      href: "/our-classes",
      icon: <School className="w-4 h-4" />,
    },
    {
      name: t("menu.academics"),
      icon: <BookOpen className="w-4 h-4" />,
      dropdown: [
        { name: t("menu.admission"), href: "/admission" },
        { name: t("menu.offline_quran"), href: "/offline-quran-lessons" },
        { name: t("menu.online_quran"), href: "/online-quran-lessons" },
        { name: t("menu.notice_single"), href: "/notice" },
      ],
    },
    {
      name: t("menu.admission"),
      href: "/admission",
      icon: <GraduationCap className="w-4 h-4" />,
    },
    {
      name: t("menu.gallery"),
      href: "/gallery",
      icon: <ImageIcon className="w-4 h-4" />,
    },
    {
      name: t("menu.results"),
      href: "/results",
      icon: <FileText className="w-4 h-4" />,
    },
    {
      name: t("menu.contact_us"),
      href: "/contact-us",
      icon: <PhoneCall className="w-4 h-4" />,
    },
  ];

  const primaryItems = [
    {
      name: t("menu.home"),
      href: "/",
      icon: <Home className="w-[21px] h-[21px]" />,
    },
    {
      name: t("menu.admission"),
      href: "/admission",
      icon: <GraduationCap className="w-[21px] h-[21px]" />,
    },
    {
      name: t("menu.notice_single"),
      href: "/notice",
      icon: <FileText className="w-[21px] h-[21px]" />,
    },
    isLoggedIn
      ? {
          name: t("menu.dashboard"),
          href: getDashboardPath(),
          icon: <UserCheck className="w-[21px] h-[21px]" />,
        }
      : {
          name: t("menu.login"),
          href: "/login",
          icon: <LogIn className="w-[21px] h-[21px]" />,
        },
  ];

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <>
      {/* 1. Mobile Bottom Bar (Night-Sky & Gold Theme) */}
      <div className="fixed bottom-0 left-0 right-0 z-[70] bg-[#081B33] border-t border-[#E6C97F]/25 shadow-2xl rounded-t-2xl md:hidden pb-safe print:hidden text-white">
        <div className="flex justify-around items-center h-16 px-2">
          {primaryItems.map((item, idx) => {
            const isActive = pathname === item.href;
            const isDashboardHref = item.href?.startsWith("/dashboard");
            return (
              <Link
                key={idx}
                href={item.href}
                prefetch={isDashboardHref ? false : true}
                onClick={(e) => handleSubmenuClick(e, item.href)}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 relative group ${
                  isActive
                    ? "text-[#E6C97F] font-bold"
                    : "text-white/75 hover:text-[#E6C97F]"
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 w-8 h-1 bg-[#C79A3E] rounded-full shadow-[0_2px_10px_rgba(230,201,127,0.7)]" />
                )}
                <div
                  className={`transition-transform duration-300 ${
                    isActive ? "text-[#E6C97F] scale-110" : "group-hover:scale-105"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-[10.5px] mt-1 break-keep text-center tracking-tight font-medium inline-flex items-center gap-1">
                  <span>{item.name}</span>
                  <LinkPendingHint />
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 relative group cursor-pointer ${
              isMenuOpen ? "text-[#E6C97F] font-bold" : "text-white/75 hover:text-white"
            }`}
          >
            {isMenuOpen && (
              <span className="absolute top-0 w-8 h-1 bg-[#C79A3E] rounded-full" />
            )}
            <div
              className={`p-1.5 rounded-xl transition-all duration-300 ${
                isMenuOpen
                  ? "bg-[#C79A3E] text-[#081B33] rotate-90"
                  : "bg-white/10 text-[#E6C97F] border border-[#E6C97F]/25 hover:bg-white/20"
              }`}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </div>
            <span className="text-[10.5px] mt-0.5 font-medium">
              {t("menu.more")}
            </span>
          </button>
        </div>
      </div>

      {/* 2. Mobile "More" Bottom Sheet Drawer */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[65] bg-[#081B33]/70 backdrop-blur-xs md:hidden flex items-end print:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="w-full max-h-[82vh] overflow-y-auto bg-[#FBF7EE] rounded-t-3xl border-t-2 border-[#C79A3E]/50 p-5 pb-24 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-1.5 bg-[#C79A3E]/50 rounded-full mx-auto mb-4" />

            {isLoggedIn && (
              <div className="bg-[#0E2A4A] border border-[#E6C97F]/30 text-white p-3.5 rounded-2xl mb-4 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C79A3E] text-[#081B33] font-bold flex items-center justify-center text-sm shadow-sm">
                    {userRole ? userRole[0].toUpperCase() : "U"}
                  </div>
                  <div>
                    <p className="text-xs text-[#E6C97F] font-medium">
                      {getRoleDisplayName(userRole)}
                    </p>
                    <p className="text-sm font-semibold truncate max-w-[150px]">
                      {userName || t("common.account")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 bg-rose-500/20 hover:bg-rose-500 text-rose-100 px-3 py-1.5 rounded-xl text-xs font-semibold border border-rose-400/30 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t("menu.logout") || "Logout"}</span>
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 mb-4 border-b border-[#C79A3E]/25 pb-3">
              <School className="w-5 h-5 text-[#9C7426]" />
              <h3 className="as-disp text-center font-bold text-[#0E2A4A] text-base">
                {t("menu.menu_title")}
              </h3>
            </div>

            <div className="space-y-2.5">
              {menuItems.map((item, idx) => {
                const hasDropdown = !!item.dropdown;
                const isDropdownOpen = activeDropdown === idx;

                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#13233B]/10 shadow-2xs overflow-hidden transition-all"
                  >
                    {hasDropdown ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => toggleDropdown(idx)}
                          className={`w-full flex justify-between items-center p-3.5 text-left font-semibold transition-colors cursor-pointer ${
                            isDropdownOpen
                              ? "bg-[#F4ECDB] text-[#0E2A4A]"
                              : "text-[#13233B] hover:bg-[#FBF7EE]"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`p-1.5 rounded-lg ${
                                isDropdownOpen
                                  ? "bg-[#0E2A4A] text-[#E6C97F]"
                                  : "bg-[#F7F0E1] text-[#9C7426]"
                              }`}
                            >
                              {item.icon}
                            </div>
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 text-[#9C7426] transition-transform duration-300 ${
                              isDropdownOpen ? "rotate-90" : ""
                            }`}
                          />
                        </button>

                        {isDropdownOpen && (
                          <div className="bg-[#FBF7EE] border-t border-[#C79A3E]/20 divide-y divide-[#C79A3E]/15">
                            {item.dropdown.map((subItem, subIdx) => (
                              <Link
                                key={subIdx}
                                href={subItem.href}
                                onClick={(e) =>
                                  handleSubmenuClick(e, subItem.href)
                                }
                                className="flex items-center gap-2.5 p-3.5 pl-12 text-xs font-semibold text-[#52607A] hover:text-[#0E2A4A] hover:bg-white transition-colors"
                              >
                                <span className="w-1.5 h-1.5 rotate-45 bg-[#C79A3E]" />
                                <span>{subItem.name}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href || "#"}
                        onClick={(e) => handleSubmenuClick(e, item.href)}
                        className="flex items-center gap-3 p-3.5 text-sm font-semibold text-[#13233B] hover:bg-[#F4ECDB]/60 transition-colors"
                      >
                        <div className="p-1.5 rounded-lg bg-[#F7F0E1] text-[#9C7426]">
                          {item.icon}
                        </div>
                        <span>{item.name}</span>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
