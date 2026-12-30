"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  ChevronDown,
  ChevronRight,
  User,
  LogIn,
  MapPin,
  Mail,
  Phone,
  Clock,
  PenTool,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getRoleDashboardPath } from "@/lib/roleRouting";
import { performHardLogout } from "@/lib/logoutClient";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import LinkPendingHint from "@/components/common/LinkPendingHint";

const FIRST_SECTION_HASHES = new Set([
  "profile",
  "teachers",
  "timeline",
  "about",
  "hifz",
]);

export default function Navbar() {
  const { language, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const headerRef = useRef(null);

  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const { data: session, refetch } = authClient.useSession();
  const isLoggedIn = mounted && !!session?.user;
  const userRole = session?.user?.role;
  const isArabic = language === "ar";

  useEffect(() => {
    const authSyncChannel = siteConfig.storageKeys.authSyncChannel;
    const authSyncTimestampKey = siteConfig.storageKeys.authSyncTimestampKey;
    let channel;
    try {
      channel = new BroadcastChannel(authSyncChannel);
      channel.onmessage = (event) => {
        if (
          event.data?.type === "ROLE_UPDATED" ||
          event.data?.type === "PERMISSIONS_UPDATED"
        ) {
          if (typeof refetch === "function") refetch();
        }
      };
    } catch (_) {}
    const handleSync = () => {
      if (typeof refetch === "function") refetch();
    };
    const handleStorage = (event) => {
      if (
        (event.key === authSyncChannel || event.key === authSyncTimestampKey) &&
        typeof refetch === "function"
      ) {
        refetch();
      }
    };
    window.addEventListener(authSyncChannel, handleSync);
    window.addEventListener("storage", handleStorage);
    return () => {
      if (channel) channel.close();
      window.removeEventListener(authSyncChannel, handleSync);
      window.removeEventListener("storage", handleStorage);
    };
  }, [refetch]);

  useEffect(() => {
    const isDark =
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", isDark);
    window.__isDarkModeActive = isDark;
    const frameId = requestAnimationFrame(() => {
      setMounted(true);
      setDarkMode(isDark);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setIsScrolled((prev) => (prev ? y > 12 : y > 36));
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveDropdown(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newMode);
    if (typeof window !== "undefined") {
      window.__isDarkModeActive = newMode;
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.__toggleMobileDarkMode = toggleDarkMode;
      window.__isDarkModeActive = darkMode;
    }
  });

  const handleLogout = async () => {
    await performHardLogout();
  };

  const getDashboardPath = () => {
    if (!userRole) return "/dashboard";
    return getRoleDashboardPath(userRole);
  };

  const scrollToElementCleanly = useCallback((hash) => {
    if (typeof window === "undefined" || !hash) return false;

    if (FIRST_SECTION_HASHES.has(hash)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return true;
    }

    const element = document.getElementById(hash);
    if (!element) return false;

    const header =
      typeof document !== "undefined" ? document.querySelector("header") : null;
    const headerHeight = header ? header.offsetHeight : 120;
    const elementTop = element.getBoundingClientRect().top + window.scrollY;

    const targetY = Math.max(0, elementTop - headerHeight - 16);
    window.scrollTo({ top: targetY, behavior: "smooth" });
    return true;
  }, []);

  const handleSubmenuClick = (e, href) => {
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
      const didScroll = scrollToElementCleanly(hash);
      if (didScroll) {
        e.preventDefault();
        window.history.pushState(null, "", href);
      }
    }
  };

  const menuItems = [
    { id: "home", name: t("menu.home"), href: "/" },
    {
      id: "about",
      name: t("menu.about"),
      href: "/our-story",
      basePath: "/our-story",
      matchPaths: [
        "/our-story",
        "/board-of-directors",
        "/message-from-chairman",
        "/meet-our-teachers",
        "/mission-vision",
        "/about",
      ],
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
      id: "our-classes",
      name: t("menu.our_classes"),
      href: "/our-classes",
      basePath: "/our-classes",
    },
    {
      id: "academics",
      name: t("menu.academics"),
      href: "/admission",
      basePath: "/academics",
      matchPaths: [
        "/admission",
        "/offline-quran-lessons",
        "/online-quran-lessons",
        "/notice",
        "/notices",
        "/academics",
      ],
      dropdown: [
        { name: t("menu.admission"), href: "/admission" },
        { name: t("menu.offline_quran"), href: "/offline-quran-lessons" },
        { name: t("menu.online_quran"), href: "/online-quran-lessons" },
        { name: t("menu.notice_single"), href: "/notice" },
      ],
    },
    {
      id: "gallery",
      name: t("menu.gallery"),
      href: "/gallery",
      basePath: "/gallery",
    },
    {
      id: "contact",
      name: t("menu.contact_us"),
      href: "/contact-us",
      basePath: "/contact-us",
      matchPaths: ["/contact-us", "/contact"],
    },
  ];

  const isMenuActive = (item) => {
    if (Array.isArray(item.matchPaths)) {
      return item.matchPaths.some((p) => pathname?.startsWith(p));
    }
    if (item.basePath) {
      return pathname?.startsWith(item.basePath);
    }
    if (item.href && !item.href.includes("#")) {
      return pathname === item.href;
    }
    return false;
  };

  const renderNavItems = () =>
    menuItems.map((item) => {
      const active = isMenuActive(item);
      const isOpen = activeDropdown === item.id;

      return (
        <div
          key={item.id}
          className="relative group"
          onMouseEnter={() => item.dropdown && setActiveDropdown(item.id)}
          onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
        >
          {item.dropdown ? (
            <>
              <div className="flex items-center gap-0.5 select-none">
                <Link
                  href={item.href}
                  prefetch={true}
                  onClick={(e) => handleSubmenuClick(e, item.href)}
                  className={`as-nav-link inline-flex items-center gap-1 text-[14.5px] xl:text-[15.5px] py-2 whitespace-nowrap cursor-pointer ${active ? "is-active" : ""
                    }`}
                >
                  <span>{item.name}</span>
                  <LinkPendingHint />
                </Link>
                <button
                  type="button"
                  aria-label={`${item.name} menu`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(isOpen ? null : item.id);
                  }}
                  className="p-1 text-[#52607A] hover:text-[#1E5A8C] focus:outline-none cursor-pointer"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen
                      ? "rotate-180 text-[#9C7426]"
                      : "group-hover:rotate-180 group-hover:text-[#1E5A8C]"
                      }`}
                  />
                </button>
              </div>

              {/* Ivory & Gold Dropdown Popover */}
              <div
                className={`absolute ltr:left-0 rtl:right-0 top-full pt-3 w-[270px] z-[90] transition-all duration-200 ${isOpen
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible translate-y-1.5 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto"
                  }`}
              >
                <div className="bg-[#FBF7EE] text-[#13233B] rounded-b-2xl rounded-t-xl shadow-[0_24px_50px_-20px_rgba(8,27,51,0.35)] border border-[#C79A3E]/30 p-2 space-y-1 backdrop-blur-xl">
                  {item.dropdown.map((sub, i) => (
                    <Link
                      key={i}
                      href={sub.href}
                      prefetch={isOpen ? true : false}
                      onClick={(e) => handleSubmenuClick(e, sub.href)}
                      className="group/sub flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#13233B] hover:bg-[#0E2A4A] hover:text-white transition-all"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span>{sub.name}</span>
                        <LinkPendingHint />
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#9C7426] group-hover/sub:text-[#E6C97F] rtl:rotate-180 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <Link
              href={item.href}
              prefetch={true}
              onClick={(e) => handleSubmenuClick(e, item.href)}
              className={`as-nav-link inline-flex items-center gap-1.5 text-[14.5px] xl:text-[15.5px] py-2 whitespace-nowrap ${active ? "is-active" : ""
                }`}
            >
              <span>{item.name}</span>
              <LinkPendingHint />
            </Link>
          )}
        </div>
      );
    });

  return (
    <header
      ref={headerRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="sticky top-0 z-50 w-full print:hidden"
    >
      {/* 1. Slim Midnight Night-Sky Topbar (Desktop Only) */}
      <div className="as-topbar hidden lg:block w-full">
        <div className="as-container py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <span className="inline-flex items-center gap-2 text-white/80 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#E6C97F] shrink-0" />
              <span className="truncate max-w-[340px] xl:max-w-[440px]">
                {siteConfig.address.bn}
              </span>
            </span>
            <a
              href={
                siteConfig.contacts.emailHref ||
                `mailto:${siteConfig.contacts.email}`
              }
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#E6C97F] shrink-0" />
              <span>{siteConfig.contacts.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <span className="inline-flex items-center gap-2 text-white/80 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#E6C97F] shrink-0" />
              <span>{siteConfig.officeHours.bn}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-white/90 font-semibold whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#E6C97F] shrink-0" />
              <span>{siteConfig.contacts.primaryPhoneBn}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Sticky Translucent Ivory Header */}
      <div className={`as-header w-full ${isScrolled ? "is-scrolled" : ""}`}>
        <div
          className={`as-container flex items-center justify-between gap-3 lg:gap-5 transition-all duration-300 ${isScrolled ? "h-[70px]" : "h-[78px]"
            }`}
        >
          {/* Left: Brand Logo + Stacked Titles */}
          <Link
            href="/"
            onClick={(e) => handleSubmenuClick(e, "/")}
            className="flex items-center gap-3 flex-shrink-0 group cursor-pointer"
          >
            <div className="relative w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#C79A3E]/55 bg-white shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105">
              <Image
                src={siteConfig.assets.logo}
                alt={`${siteConfig.name.en} Logo`}
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="as-disp text-[17px] sm:text-[21px] font-bold text-[#0E2A4A] whitespace-nowrap">
                {siteConfig.name.bn}
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9C7426] mt-0.5 whitespace-nowrap">
                {siteConfig.name.branchBn}
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center justify-center gap-4 xl:gap-7 flex-1 px-2"
          >
            {renderNavItems()}
          </nav>

          {/* Right Actions: Admission Pen-Nib Pill CTA + Language + Auth */}
          <div className="flex items-center gap-2 flex-shrink-0">


            <div className="rounded-xl bg-[#0E2A4A] p-0.5 shadow-xs">
              <LanguageSwitcher />
            </div>

            {/* Desktop Auth Action */}
            <div className="hidden md:flex items-center">
              {isLoggedIn ? (
                <div className="flex items-center gap-1.5">
                  <Link
                    href={getDashboardPath()}
                    prefetch={false}
                    onMouseEnter={() => router.prefetch(getDashboardPath())}
                    title={t("menu.dashboard")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F4ECDB] hover:bg-[#C79A3E] text-[#0E2A4A] border border-[#C79A3E]/40 text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    <span className="hidden xl:inline">
                      {t("menu.dashboard")}
                    </span>
                    <LinkPendingHint />
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    title={t("menu.logout")}
                    aria-label={t("menu.logout")}
                    className="inline-flex items-center justify-center p-2 rounded-full text-[#9C7426] hover:bg-rose-600 hover:text-white border border-[#C79A3E]/30 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  title={t("menu.login")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F4ECDB] hover:bg-[#0E2A4A] text-[#0E2A4A] hover:text-white border border-[#C79A3E]/40 font-bold text-xs sm:text-sm transition-all cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden xl:inline">{t("menu.login")}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
