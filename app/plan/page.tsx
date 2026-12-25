"use client";

import Link from "next/link";
import { MarketingHeader } from "@/components/MarketingHeader";
import { useLocale } from "@/lib/i18n";
import { IconCheck } from "@tabler/icons-react";

export default function PlanPage() {
  const { m } = useLocale();
  const plans = [
    { name: m.marketing.plan3, price: "$18", period: m.marketing.per3Months, note: m.marketing.billed3Months, desc: m.marketing.plan3Desc, popular: false, monthly: "$6" },
    { name: m.marketing.plan6, price: "$30", period: m.marketing.per6Months, note: m.marketing.billed6Months, desc: m.marketing.plan6Desc, popular: false, monthly: "$5" },
    { name: m.marketing.planYear, price: "$60", period: m.marketing.perYear, note: m.marketing.billedYearly, desc: m.marketing.planYearDesc, popular: true, badge: m.marketing.savePercent, monthly: "$5" },
  ];
  const bullets = [m.marketing.feature1Title, m.marketing.feature2Title, m.marketing.feature3Title, m.marketing.allFeatures];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <MarketingHeader />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">{m.marketing.pricing}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{m.marketing.pricingTitle}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{m.marketing.pricingBody}</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${p.popular ? "border-teal-300 ring-1 ring-teal-200" : "border-slate-200"}`}>
              {p.popular ? (
                <span className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-teal-700 px-3 py-1 text-[11px] font-semibold text-white">{m.marketing.mostPopular}</span>
              ) : null}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                  <p className="mt-1 text-xs text-slate-500 md:text-sm">{p.note}</p>
                </div>
                {p.badge ? <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-100">{p.badge}</span> : null}
              </div>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight text-slate-900">{p.price}</span>
                <span className="text-sm text-slate-500">{p.period}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500 md:text-sm">≈ {p.monthly} {m.marketing.perMonth}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{p.desc}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                    <IconCheck size={16} stroke={1.8} className="mt-0.5 shrink-0 text-teal-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register" className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition ${p.popular ? "bg-teal-700 text-white hover:bg-teal-800" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
                {m.marketing.choosePlan}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-slate-500 md:text-sm">
          <Link href="/" className="text-teal-700 hover:text-teal-800">{m.marketing.backHome}</Link>
        </p>
      </main>
    </div>
  );
}
