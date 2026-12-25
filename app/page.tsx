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
    { name: m.marketing.plan3, price: "$18", period: m.marketing.per3Months, note: m.marketing.billed3Months, desc: m.marketing.plan3Desc, popular: false },
    { name: m.marketing.plan6, price: "$30", period: m.marketing.per6Months, note: m.marketing.billed6Months, desc: m.marketing.plan6Desc, popular: false },
    { name: m.marketing.planYear, price: "$60", period: m.marketing.perYear, note: m.marketing.billedYearly, desc: m.marketing.planYearDesc, popular: true, badge: m.marketing.savePercent },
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
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`relative rounded-2xl border bg-white p-6 shadow-sm ${p.popular ? "border-teal-300 ring-1 ring-teal-200" : "border-slate-200"}`}>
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
                <p className="mt-3 text-sm leading-6 text-slate-600">{p.desc}</p>
                <ul className="mt-5 space-y-2.5">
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
          <p className="mt-6 text-center text-xs text-slate-500 md:text-sm">{m.marketing.allFeatures}</p>
        </div>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 md:text-sm">
          <p>© 2026 {m.app.name}</p>
          <div className="flex items-center gap-4">
            <Link href="/plan" className="hover:text-slate-800">{m.marketing.pricing}</Link>
            <Link href="/login" className="hover:text-slate-800">{m.marketing.signIn}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
