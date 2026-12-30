"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, Phone } from "lucide-react";
import siteConfig from "@/config/siteConfig";

export default function MaktabScrollUtilities() {
  const progressBarRef = useRef(null);
  const showTopRef = useRef(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
        const currentY = window.scrollY || doc.scrollTop || 0;
        const nextProgress = Math.min(1, Math.max(0, currentY / maxScroll));

        // Update progress bar directly on DOM node to avoid per-frame React re-renders
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${nextProgress})`;
        }

        const shouldShowTop = currentY > 360;
        if (shouldShowTop !== showTopRef.current) {
          showTopRef.current = shouldShowTop;
          setShowTop(shouldShowTop);
        }
        ticking = false;
      });
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const rawPhone = siteConfig.contacts.primaryPhone || "";
  const digits = rawPhone.replace(/[^\d+]/g, "");
  const hasCallablePhone = digits.length >= 8;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="print:hidden">
      {/* Top Scroll Progress Bar (desktop only to keep mobile touch scrolling light) */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="as-progress hidden md:block"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Back to Top Button (Left side so it never overlaps WhatsApp/Chatbot on right) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="উপরে যান"
        title="উপরে যান"
        className={`fixed left-4 sm:left-6 bottom-36 md:bottom-24 z-[85] w-11 h-11 rounded-full grid place-items-center bg-[#0E2A4A] text-[#E6C97F] border border-[#E6C97F]/35 shadow-[0_14px_30px_-10px_rgba(8,27,51,0.65)] hover:bg-[#C79A3E] hover:text-[#081B33] transition-all duration-300 cursor-pointer ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Floating Call Action Pill */}
      {hasCallablePhone ? (
        <a
          href={`tel:${digits}`}
          aria-label="কল করুন"
          className="as-callfloat group fixed left-4 sm:left-6 bottom-20 md:bottom-6 z-[86] h-13 min-w-13 px-4 rounded-full inline-flex items-center gap-2.5 bg-[#C79A3E] text-[#081B33] shadow-[0_16px_34px_-12px_rgba(199,154,62,0.85)] font-bold text-sm hover:-translate-y-0.5 transition-transform"
        >
          <Phone className="w-5 h-5 shrink-0" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[180px] transition-all duration-500">
            {siteConfig.contacts.primaryPhoneBn}
          </span>
        </a>
      ) : (
        <Link
          href="/contact-us"
          aria-label="যোগাযোগ করুন"
          className="as-callfloat group fixed left-4 sm:left-6 bottom-20 md:bottom-6 z-[86] h-13 min-w-13 px-4 rounded-full inline-flex items-center gap-2.5 bg-[#C79A3E] text-[#081B33] shadow-[0_16px_34px_-12px_rgba(199,154,62,0.85)] font-bold text-sm hover:-translate-y-0.5 transition-transform"
        >
          <Phone className="w-5 h-5 shrink-0" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[140px] transition-all duration-500">
            যোগাযোগ করুন
          </span>
        </Link>
      )}
    </div>
  );
}
