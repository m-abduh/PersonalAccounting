"use client";

import Link from "next/link";
import type React from "react";
import { IconCheck } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";

export type PricingPlan = {
  id?: string;
  slug?: string;
  name: string;
  price: string;
  period: string;
  note: string;
  desc: string;
  popular: boolean;
  badge?: string;
  monthly: string | null;
  cta: string;
  paddlePriceId?: string | null;
  features?: string[];
};

export function usePricingPlans(): { plans: PricingPlan[]; bullets: string[] } {
  const { m } = useLocale();
  const plans: PricingPlan[] = [
    { name: m.marketing.planTrial, price: "$0", period: m.marketing.per15Days, note: m.marketing.billedTrial, desc: m.marketing.planTrialDesc, popular: false, monthly: null, cta: m.marketing.startTrial },
    { name: m.marketing.plan1Month, price: "$8", period: m.marketing.per1Month, note: m.marketing.billedMonthly, desc: m.marketing.plan1MonthDesc, popular: false, monthly: "$8", cta: m.marketing.choosePlan },
    { name: m.marketing.plan3Months, price: "$21", period: m.marketing.per3Months, note: m.marketing.billed3Months, desc: m.marketing.plan3MonthsDesc, popular: false, monthly: "$7", cta: m.marketing.choosePlan },
    { name: m.marketing.plan6Months, price: "$36", period: m.marketing.per6Months, note: m.marketing.billed6Months, desc: m.marketing.plan6MonthsDesc, popular: true, badge: m.marketing.mostPopular, monthly: "$6", cta: m.marketing.choosePlan },
    { name: m.marketing.planYear, price: "$60", period: m.marketing.perYear, note: m.marketing.billedYearly, desc: m.marketing.planYearDesc, popular: false, badge: m.marketing.bestValue, monthly: "$5", cta: m.marketing.choosePlan },
  ];
  const bullets = [m.marketing.feature1Title, m.marketing.feature2Title, m.marketing.feature3Title, m.marketing.allFeatures];
  return { plans, bullets };
}

type PricingCardsProps = {
  className?: string;
  ctaHref?: string;
  ctaDisabled?: boolean;
  plans?: PricingPlan[];
  bullets?: string[];
  bulletsByPlan?: Record<string, string[]>;
  renderPlanAction?: (plan: PricingPlan, index: number) => React.ReactNode;
  onSelectPlan?: (plan: PricingPlan) => void;
  busyPlan?: string | null;
};

export function PricingCards({ className = "", ctaHref = "/register", ctaDisabled = false, plans: plansProp, bullets: bulletsProp, bulletsByPlan, renderPlanAction, onSelectPlan, busyPlan }: PricingCardsProps) {
  const { m } = useLocale();
  const defaults = usePricingPlans();
  const plans = plansProp ?? defaults.plans;
  const bullets = bulletsProp ?? defaults.bullets;
  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`.trim()}>
      <div className="grid divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0 xl:grid-cols-5">
        {plans.map((p, idx) => (
          <div key={p.name} className={`relative flex flex-col p-6 ${p.popular ? "bg-teal-50/40" : "bg-white"}`}>
            <div className="flex min-h-[28px] items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-2">
                <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                {p.badge ? <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${p.popular ? "bg-teal-700 text-white ring-teal-700" : "bg-emerald-50 text-emerald-700 ring-emerald-100"}`}>{p.badge}</span> : null}
              </div>
              {renderPlanAction ? renderPlanAction(p, idx) : null}
            </div>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">{p.note}</p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-3xl font-semibold tracking-tight text-slate-900">{p.price}</span>
              <span className="text-sm text-slate-500">{p.period}</span>
            </div>
            {p.monthly ? <p className="mt-1 text-xs text-slate-500 md:text-sm">~ {p.monthly} {m.marketing.perMonth}</p> : <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.marketing.billedTrial}</p>}
            <p className="mt-3 min-h-[40px] text-sm leading-6 text-slate-600">{p.desc}</p>
            <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
              {(p.features?.length ? p.features : (bulletsByPlan?.[p.name] ?? bullets)).map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                  <IconCheck size={16} stroke={1.8} className="mt-0.5 shrink-0 text-teal-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            {onSelectPlan ? (
              <button type="button" disabled={busyPlan === (p.id ?? p.name)} onClick={() => onSelectPlan(p)} className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${p.popular ? "bg-teal-700 text-white hover:bg-teal-800" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
                {busyPlan === (p.id ?? p.name) ? "..." : p.cta}
              </button>
            ) : ctaDisabled ? (
              <button type="button" disabled className={`mt-6 inline-flex w-full cursor-not-allowed items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium opacity-60 ${p.popular ? "bg-teal-700 text-white" : "border border-slate-200 bg-white text-slate-700"}`}>
                {p.cta}
              </button>
            ) : (
              <Link href={ctaHref} className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition ${p.popular ? "bg-teal-700 text-white hover:bg-teal-800" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
                {p.cta}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
