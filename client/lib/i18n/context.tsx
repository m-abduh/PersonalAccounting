"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultLocale, isLocale, localeNames, rtlLocales, type Locale } from "./locales";
import { getMessages, type Messages } from "./messages";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
  m: Messages;
  localeNames: typeof localeNames;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = "pa_locale";

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && isLocale(saved)) setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = rtlLocales.includes(locale) ? "rtl" : "ltr";
    localStorage.setItem(STORAGE_KEY, locale);
    document.cookie = `pa_locale=${locale};path=/;max-age=31536000;samesite=lax`;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => {
    const dir = rtlLocales.includes(locale) ? "rtl" : "ltr";
    return { locale, setLocale: setLocaleState, dir, m: getMessages(locale), localeNames };
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
