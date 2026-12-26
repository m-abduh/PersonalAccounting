"use client";

import { useEffect } from "react";
import { useAppData } from "@/lib/finance";
import { useLocale } from "@/lib/i18n";
import { setCurrencyFormat } from "@/components/format";

export function CurrencySync({ children }: { children: React.ReactNode }) {
  const { user } = useAppData();
  const { locale } = useLocale();
  const currency = (user?.baseCurrency || "IDR").toUpperCase();
  const displayLocale = currency === "IDR" ? "id-ID" : (locale === "id" ? "id-ID" : "en-US");

  // Sync during render so the current tree sees the selected currency.
  setCurrencyFormat({ currency, locale: displayLocale });

  useEffect(() => {
    setCurrencyFormat({ currency, locale: displayLocale });
  }, [currency, displayLocale]);

  return <>{children}</>;
}
