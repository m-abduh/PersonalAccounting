"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/data-context";

export function MarketingHeader() {
  const { m, locale, setLocale } = useLocale();
  const { user, loading } = useAppData();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-xs font-bold text-white shadow-sm">PA</div>
          <span className="text-base font-semibold text-slate-900">{m.app.name}</span>
        </Link>
        <nav className="hidden items-center gap-5 text-xs font-medium text-slate-600 lg:flex md:text-sm">
          <Link href="/#home" className="hover:text-slate-900">{m.marketing.home}</Link>
          <Link href="/#features" className="hover:text-slate-900">{m.marketing.features}</Link>
          <Link href="/#how-it-works" className="hover:text-slate-900">{m.landing.howLabel}</Link>
          <Link href="/#insights" className="hover:text-slate-900">{m.landing.insightsLabel}</Link>
          <Link href="/#security" className="hover:text-slate-900">{m.landing.securityLabel}</Link>
          <Link href="/#faq" className="hover:text-slate-900">{m.landing.faqLabel}</Link>
          <Link href="/plan" className="hover:text-slate-900">{m.marketing.pricing}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value as "en" | "id")}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-700 md:text-sm"
            aria-label={m.settings.language}
          >
            <option value="en">EN</option>
            <option value="id">ID</option>
          </select>
          {!loading && user ? (
            <Link href="/dashboard" className="inline-flex items-center rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-800 md:text-sm">{m.marketing.goToDashboard}</Link>
          ) : (
            <>
              <Link href="/login" className="hidden rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:inline-flex md:text-sm">{m.marketing.signIn}</Link>
              <Link href="/register" className="inline-flex items-center rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-800 md:text-sm">{m.marketing.getStarted}</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
