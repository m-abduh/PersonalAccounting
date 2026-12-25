export { LocaleProvider, useLocale } from "./context";
export { locales, localeNames, localeFlags, rtlLocales, defaultLocale, isLocale } from "./locales";
export type { Locale } from "./locales";
export { getMessages } from "./messages";
export type { Messages } from "./messages";

export function format(str: string, vars?: Record<string, string | number>) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
