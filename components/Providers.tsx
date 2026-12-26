"use client";

import { LocaleProvider } from "@/lib/i18n";
import { DataProvider } from "@/lib/data-context";
import { CurrencySync } from "@/components/CurrencySync";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <DataProvider>
        <CurrencySync>{children}</CurrencySync>
      </DataProvider>
    </LocaleProvider>
  );
}
