"use client";

import Link from "next/link";
import { MarketingHeader } from "@/components/MarketingHeader";
import { PricingCards } from "@/components/marketing";
import { useLocale } from "@/lib/i18n";

export default function PlanPage() {
  const { m } = useLocale();
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <MarketingHeader />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">{m.marketing.pricing}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{m.marketing.pricingTitle}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{m.marketing.pricingBody}</p>
        </div>
        <PricingCards className="mt-12" />
        <p className="mt-8 text-center text-xs text-slate-500 md:text-sm">
          <Link href="/" className="text-teal-700 hover:text-teal-800">{m.marketing.backHome}</Link>
        </p>
      </main>
    </div>
  );
}
