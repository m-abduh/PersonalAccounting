export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
};

export const localeFlags: Record<Locale, string> = {
  en: "US",
  id: "ID",
};

export const rtlLocales: Locale[] = [];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
