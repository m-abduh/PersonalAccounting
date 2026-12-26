export type CurrencyCode = "IDR" | "USD" | "EUR" | "SGD" | "MYR" | "JPY" | "GBP" | "AUD" | "SAR" | string;

type FormatConfig = {
  currency: CurrencyCode;
  locale: string;
};

const defaultConfig: FormatConfig = { currency: "IDR", locale: "id-ID" };

let current: FormatConfig = { ...defaultConfig };

const localeByCurrency: Record<string, string> = {
  IDR: "id-ID",
  USD: "en-US",
  EUR: "en-US",
  SGD: "en-US",
  MYR: "en-US",
  JPY: "en-US",
  GBP: "en-US",
  AUD: "en-US",
  SAR: "en-US",
};

const fractionByCurrency: Record<string, number> = {
  IDR: 0,
  JPY: 0,
};

const symbolByCurrency: Record<string, string> = {
  IDR: "Rp",
  USD: "$",
  EUR: "€",
  SGD: "$",
  MYR: "RM",
  JPY: "¥",
  GBP: "£",
  AUD: "$",
  SAR: "SAR",
  CAD: "$",
  NZD: "$",
  HKD: "$",
};

export function setCurrencyFormat(config: Partial<FormatConfig>) {
  const currency = (config.currency || current.currency || "IDR").toUpperCase();
  const locale = config.locale || localeByCurrency[currency] || current.locale || "en-US";
  current = { currency, locale };
}

export function getCurrencySymbol(currency?: string) {
  const c = (currency || current.currency || "IDR").toUpperCase();
  return symbolByCurrency[c] ?? c;
}

export function getCurrencyFormat() {
  return current;
}

function formatNumber(value: number, maximumFractionDigits?: number) {
  const digits = maximumFractionDigits ?? fractionByCurrency[current.currency] ?? 2;
  return Math.abs(value).toLocaleString(current.locale, {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  });
}

export function formatCurrency(value: number, options?: { maximumFractionDigits?: number }) {
  const symbol = symbolByCurrency[current.currency] ?? current.currency;
  const sign = value < 0 ? "-" : "";
  const num = formatNumber(value, options?.maximumFractionDigits);
  const sep = /^[A-Za-z]{2,}$/.test(symbol) ? " " : (symbol === "Rp" || symbol === "RM" ? " " : "");
  return `${sign}${symbol}${sep}${num}`;
}

export function formatIDR(value: number) {
  return formatCurrency(value);
}

export function formatCurrencyShort(value: number) {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  const symbol = symbolByCurrency[current.currency] ?? current.currency;
  const sep = /^[A-Za-z]{2,}$/.test(symbol) ? " " : (symbol === "Rp" || symbol === "RM" ? " " : "");
  const compact = (n: number) => {
    const digits = n >= 100 ? 0 : n >= 10 ? 1 : 1;
    return n.toLocaleString(current.locale, { maximumFractionDigits: digits, minimumFractionDigits: 0 });
  };
  const unit =
    abs >= 1_000_000_000 ? { n: abs / 1_000_000_000, s: "B" } :
    abs >= 1_000_000 ? { n: abs / 1_000_000, s: "M" } :
    abs >= 1_000 ? { n: abs / 1_000, s: "K" } :
    null;
  if (unit) return `${sign}${symbol}${sep}${compact(unit.n)}${unit.s}`;
  return formatCurrency(value);
}

export function formatIDRShort(value: number) {
  return formatCurrencyShort(value);
}

export function sum(items: { amount: number }[]) {
  return items.reduce((s, i) => s + i.amount, 0);
}
