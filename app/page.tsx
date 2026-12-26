"use client";

import Link from "next/link";
import { MarketingHeader } from "@/components/MarketingHeader";
import { useLocale } from "@/lib/i18n";
import { IconChartPie2, IconReportAnalytics, IconSparkles, IconArrowRight, IconCheck } from "@tabler/icons-react";

export default function LandingPage() {
  const { m } = useLocale();
  const features = [
    { icon: IconChartPie2, title: m.marketing.feature1Title, body: m.marketing.feature1Body },
    { icon: IconReportAnalytics, title: m.marketing.feature2Title, body: m.marketing.feature2Body },
    { icon: IconSparkles, title: m.marketing.feature3Title, body: m.marketing.feature3Body },
  ];
  const plans = [
    { name: m.marketing.planTrial, price: "$0", period: m.marketing.per15Days, note: m.marketing.billedTrial, desc: m.marketing.planTrialDesc, popular: false, monthly: null as string | null, cta: m.marketing.startTrial },
    { name: m.marketing.plan1Month, price: "$8", period: m.marketing.per1Month, note: m.marketing.billedMonthly, desc: m.marketing.plan1MonthDesc, popular: false, monthly: "$8", cta: m.marketing.choosePlan },
    { name: m.marketing.plan3Months, price: "$21", period: m.marketing.per3Months, note: m.marketing.billed3Months, desc: m.marketing.plan3MonthsDesc, popular: false, monthly: "$7", cta: m.marketing.choosePlan },
    { name: m.marketing.plan6Months, price: "$36", period: m.marketing.per6Months, note: m.marketing.billed6Months, desc: m.marketing.plan6MonthsDesc, popular: true, badge: m.marketing.mostPopular, monthly: "$6", cta: m.marketing.choosePlan },
    { name: m.marketing.planYear, price: "$60", period: m.marketing.perYear, note: m.marketing.billedYearly, desc: m.marketing.planYearDesc, popular: false, badge: m.marketing.bestValue, monthly: "$5", cta: m.marketing.choosePlan },
  ];
  const bullets = [m.marketing.feature1Title, m.marketing.feature2Title, m.marketing.feature3Title, m.marketing.allFeatures];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <MarketingHeader />

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">{m.app.name}</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{m.marketing.heroTitle}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{m.marketing.heroBody}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-medium text-white hover:bg-teal-800 sm:w-auto">
              {m.marketing.getStarted} <IconArrowRight size={16} stroke={1.8} />
            </Link>
            <Link href="/plan" className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto">
              {m.marketing.pricing}
            </Link>
          </div>
        </div>

        <div id="features" className="mt-20 grid gap-6 md:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
                  <Icon size={20} stroke={1.8} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">{m.marketing.pricing}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{m.marketing.pricingTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{m.marketing.pricingBody}</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0 xl:grid-cols-5">
              {plans.map((p) => (
                <div key={p.name} className={`relative flex flex-col p-6 ${p.popular ? "bg-teal-50/40" : "bg-white"}`}>
                  <div className="flex min-h-[28px] items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                    {p.badge ? <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${p.popular ? "bg-teal-700 text-white ring-teal-700" : "bg-emerald-50 text-emerald-700 ring-emerald-100"}`}>{p.badge}</span> : null}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 md:text-sm">{p.note}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-3xl font-semibold tracking-tight text-slate-900">{p.price}</span>
                    <span className="text-sm text-slate-500">{p.period}</span>
                  </div>
                  {p.monthly ? <p className="mt-1 text-xs text-slate-500 md:text-sm">~ {p.monthly} {m.marketing.perMonth}</p> : <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.marketing.billedTrial}</p>}
                  <p className="mt-3 min-h-[40px] text-sm leading-6 text-slate-600">{p.desc}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                        <IconCheck size={16} stroke={1.8} className="mt-0.5 shrink-0 text-teal-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/register" className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition ${p.popular ? "bg-teal-700 text-white hover:bg-teal-800" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
                    {p.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 md:text-sm">
          <p>&copy; 2026 {m.app.name}</p>
          <div className="flex items-center gap-4">
            <Link href="/plan" className="hover:text-slate-800">{m.marketing.pricing}</Link>
            <Link href="/login" className="hover:text-slate-800">{m.marketing.signIn}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
