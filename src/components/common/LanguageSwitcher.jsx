"use client";

import React, { useState, useEffect, useRef } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher({ variant = "dashboard" }) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: "bn", name: "বাংলা", short: "বাং" },
    { code: "en", name: "English", short: "EN" },
    { code: "ar", name: "العربية", short: "عربي" },
  ];

  const activeLang =
    languages.find((lang) => lang.code === language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageChange = (code) => {
    setLanguage(code);
    setIsOpen(false);
  };

  const isNavbar = variant === "navbar";

  const buttonClasses = isNavbar
    ? isOpen
      ? "rounded-full border-[#C79A3E] bg-[#F4ECDB] text-[#0E2A4A] dark:border-[#E6C97F]/60 dark:bg-white/15 dark:text-[#E6C97F]"
      : "rounded-full border-[#C79A3E]/35 bg-[#F4ECDB]/75 text-[#0E2A4A] hover:bg-[#F4ECDB] hover:border-[#C79A3E]/70 dark:border-white/15 dark:bg-white/10 dark:text-white/90 dark:hover:bg-white/15 dark:hover:border-[#E6C97F]/50"
    : isOpen
      ? "rounded-xl border-amber-300/60 bg-white/20 text-white"
      : "rounded-xl border-border-soft/30 bg-white/10 text-text-on-primary hover:bg-accent/80 hover:border-border-soft/60";

  const globeClasses = isNavbar
    ? "w-3.5 h-3.5 text-[#9C7426] dark:text-[#E6C97F] shrink-0"
    : "w-3.5 h-3.5 text-surface-tint shrink-0";

  const chevronClasses = isNavbar
    ? `w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
        isOpen
          ? "rotate-180 text-[#9C7426] dark:text-[#E6C97F]"
          : "text-[#52607A] dark:text-white/70"
      }`
    : `w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
        isOpen ? "rotate-180 text-white" : "text-white/75"
      }`;

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 border text-xs font-bold transition-colors duration-200 focus:outline-none cursor-pointer ${buttonClasses}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="ভাষা পরিবর্তন করুন / Change language"
      >
        <Globe className={globeClasses} />
        <span className="leading-none">{activeLang.short}</span>
        <ChevronDown className={chevronClasses} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute ltr:right-0 rtl:left-0 mt-2 w-40 origin-top-right rounded-2xl shadow-xl focus:outline-none z-[100] overflow-hidden border ${
            isNavbar
              ? "bg-[#FBF7EE] text-[#13233B] border-[#C79A3E]/30 dark:bg-[#0D1F3C] dark:text-slate-100 dark:border-white/15"
              : "bg-white text-slate-800 border-gray-100 dark:bg-surface-dark-elevated dark:text-slate-100 dark:border-border-soft/30"
          }`}
          role="menu"
        >
          <div className="p-1.5 space-y-0.5">
            {languages.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    isNavbar
                      ? isSelected
                        ? "bg-[#0E2A4A] text-white dark:bg-[#C79A3E] dark:text-[#081B33]"
                        : "text-[#13233B] hover:bg-[#F4ECDB] dark:text-slate-200 dark:hover:bg-white/10"
                      : isSelected
                        ? "bg-surface-tint text-primary font-bold"
                        : "text-slate-700 hover:bg-surface-tint hover:text-primary dark:text-slate-200 dark:hover:bg-white/10"
                  }`}
                  role="menuitem"
                >
                  <span>{lang.name}</span>
                  {isSelected && (
                    <Check
                      className={`w-3.5 h-3.5 ${
                        isNavbar ? "text-[#E6C97F] dark:text-[#081B33]" : "text-primary"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
