"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import bn from "../locales/bn.json";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import { interpolateSiteTokens } from "@/config/siteConfig";

const localeStore = { bn, en, ar };
const resolvedValueCache = new Map();

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const DIGIT_NORMALIZE_MAP = {
  "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
  "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

const LanguageContext = createContext();

function resolveTranslationValue(val) {
  if (typeof val === "string") {
    return interpolateSiteTokens(val);
  }
  if (Array.isArray(val)) {
    return val.map((item) => resolveTranslationValue(item));
  }
  if (val && typeof val === "object") {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = resolveTranslationValue(v);
    }
    return out;
  }
  return val;
}

function lookupRawTranslation(dict, keys) {
  let val = dict;
  for (const k of keys) {
    if (val && typeof val === "object" && k in val) {
      val = val[k];
    } else {
      return undefined;
    }
  }
  return val;
}

export function formatDigitsForLanguage(value, lang = "bn") {
  if (value === null || value === undefined) return "";
  const western = String(value).replace(
    /[০-৯٠-٩]/g,
    (ch) => DIGIT_NORMALIZE_MAP[ch] || ch,
  );
  if (lang === "bn") {
    return western.replace(/\d/g, (d) => BN_DIGITS[Number(d)] || d);
  }
  if (lang === "ar") {
    return western.replace(/\d/g, (d) => AR_DIGITS[Number(d)] || d);
  }
  return western;
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState("bn");

  // Load saved language preference after hydration (avoids SSR mismatch)
  useEffect(() => {
    let storedLang = null;
    try {
      storedLang = window.localStorage.getItem("lang");
    } catch {
      storedLang = null;
    }
    if (storedLang && storedLang !== "bn" && ["en", "ar"].includes(storedLang)) {
      const timer = setTimeout(() => {
        setLanguageState(storedLang);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const setLanguage = useCallback((lang) => {
    if (["en", "bn", "ar"].includes(lang)) {
      try {
        window.localStorage.setItem("lang", lang);
      } catch {
        // Ignore storage errors in restricted environments
      }
      setLanguageState(lang);
    }
  }, []);

  const dir = language === "ar" ? "rtl" : "ltr";
  const dateLocale =
    language === "en" ? "en-US" : language === "ar" ? "ar-EG" : "bn-BD";

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("dir", dir);
    root.setAttribute("lang", language);
  }, [language, dir]);

  const t = useCallback(
    (key, params = null) => {
      if (!key) return "";
      const activeDict = localeStore[language] || localeStore.bn;
      const cacheKey = `${language}:${key}`;

      let resolved = resolvedValueCache.get(cacheKey);
      if (resolved === undefined) {
        const keys = key.split(".");
        let raw = lookupRawTranslation(activeDict, keys);
        if (raw === undefined && activeDict !== localeStore.bn) {
          raw = lookupRawTranslation(localeStore.bn, keys);
        }
        resolved = raw !== undefined ? resolveTranslationValue(raw) : key;
        resolvedValueCache.set(cacheKey, resolved);
      }

      if (!params || typeof resolved !== "string") return resolved;
      return resolved.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, p) =>
        params[p] !== undefined && params[p] !== null
          ? String(params[p])
          : `{${p}}`,
      );
    },
    [language],
  );

  const formatNumber = useCallback(
    (value) => formatDigitsForLanguage(value, language),
    [language],
  );

  const contextValue = useMemo(
    () => ({ language, setLanguage, dir, dateLocale, t, formatNumber }),
    [language, setLanguage, dir, dateLocale, t, formatNumber],
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
