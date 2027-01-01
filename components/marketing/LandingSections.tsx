"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  IconArrowRight,
  IconChartPie2,
  IconReportAnalytics,
  IconSparkles,
  IconWallet,
  IconArrowsExchange,
  IconShieldLock,
  IconLock,
  IconUserShield,
  IconDatabase,
  IconEyeOff,
  IconCircleCheck,
  IconTrendingUp,
  IconTrendingDown,
  IconBuildingBank,
} from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";
import { PublicPricing } from "./PublicPricing";
import { Container, Section, PrimaryButton, SecondaryButton } from "./ui";

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">{children}</p>;
}

export function HeroSection() {
  const { m } = useLocale();
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(20,184,166,0.10),_transparent_60%)]" />
      <Container className="relative pb-16 pt-16 sm:pb-20 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
            {m.landing.badge}
          </span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1]">
            {m.landing.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            {m.landing.heroBody}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton href="/register" className="w-full sm:w-auto">
              {m.landing.ctaPrimary} <IconArrowRight size={16} stroke={1.8} />
            </PrimaryButton>
            <SecondaryButton href="#pricing" className="w-full sm:w-auto">
              {m.landing.ctaSecondary}
            </SecondaryButton>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 md:text-sm">
            {[m.landing.trust1, m.landing.trust2, m.landing.trust3].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <IconCircleCheck size={15} stroke={1.8} className="text-teal-600" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <DashboardPreview />
        </div>
      </Container>
    </section>
  );
}

function DashboardPreview() {
  const { m } = useLocale();
  const stats = [
    { label: m.landing.previewNetWorth, value: "$24,500", tone: "text-slate-900", icon: IconWallet, iconTone: "bg-teal-50 text-teal-700 ring-teal-100" },
    { label: m.landing.previewIncome, value: "$4,200", tone: "text-emerald-700", icon: IconTrendingUp, iconTone: "bg-emerald-50 text-emerald-700 ring-emerald-100" },
    { label: m.landing.previewExpense, value: "$2,840", tone: "text-rose-600", icon: IconTrendingDown, iconTone: "bg-rose-50 text-rose-600 ring-rose-100" },
    { label: m.landing.previewSavings, value: "32%", tone: "text-teal-700", icon: IconChartPie2, iconTone: "bg-slate-100 text-slate-700 ring-slate-200" },
  ];
  const txns = [
    { name: m.landing.previewTxn1, note: m.landing.previewTxn1Note, amount: "+$3,500", positive: true },
    { name: m.landing.previewTxn2, note: m.landing.previewTxn2Note, amount: "-$240", positive: false },
    { name: m.landing.previewTxn3, note: m.landing.previewTxn3Note, amount: "-$500", positive: false },
  ];
  const bars = [35, 52, 40, 68, 55, 72, 60];

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-2 shadow-lg shadow-slate-200/50 sm:p-3">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <IconBuildingBank size={14} stroke={1.8} className="text-teal-700" />
            {m.app.name}
          </div>
          <div className="w-12" />
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500">{s.label}</p>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-inset ${s.iconTone}`}>
                      <Icon size={15} stroke={1.8} />
                    </div>
                  </div>
                  <p className={`mt-3 text-xl font-semibold tracking-tight ${s.tone}`}>{s.value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-5">
            <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{m.dashboard.incomeVsExpenses}</p>
                  <p className="mt-1 text-xs text-slate-500">{m.landing.previewLabel}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-100">
                  {m.landing.previewSavings} 32%
                </span>
              </div>
              <div className="mt-6 flex h-40 items-end gap-2 sm:gap-3">
                {bars.map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-32 w-full items-end justify-center gap-1">
                      <div className="w-full max-w-[14px] rounded-t-md bg-teal-600/80" style={{ height: `${h}%` }} />
                      <div className="w-full max-w-[14px] rounded-t-md bg-slate-200" style={{ height: `${Math.max(20, h - 18)}%` }} />
                    </div>
                    <span className="text-[10px] text-slate-400">{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][i]}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-teal-600/80" />{m.common.income}</span>
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-slate-200" />{m.common.expense}</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-900">{m.landing.previewRecent}</p>
                <span className="text-xs text-teal-700">{m.common.viewAll}</span>
              </div>
              <div className="mt-4 space-y-3">
                {txns.map((t) => (
                  <div key={t.name} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{t.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{t.note}</p>
                    </div>
                    <p className={`shrink-0 text-sm font-semibold ${t.positive ? "text-emerald-700" : "text-slate-700"}`}>{t.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const { m } = useLocale();
  const items = [
    { icon: IconWallet, title: m.landing.f1Title, body: m.landing.f1Body },
    { icon: IconArrowsExchange, title: m.landing.f2Title, body: m.landing.f2Body },
    { icon: IconChartPie2, title: m.landing.f3Title, body: m.landing.f3Body },
    { icon: IconBuildingBank, title: m.landing.f4Title, body: m.landing.f4Body },
    { icon: IconReportAnalytics, title: m.landing.f5Title, body: m.landing.f5Body },
    { icon: IconSparkles, title: m.landing.f6Title, body: m.landing.f6Body },
  ];
  return (
    <Section id="features" eyebrow={m.landing.featuresLabel} title={m.landing.featuresTitle} body={m.landing.featuresBody}>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
                <Icon size={20} stroke={1.8} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{f.body}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function HowItWorksSection() {
  const { m } = useLocale();
  const steps = [
    { num: "01", title: m.landing.step1Title, body: m.landing.step1Body },
    { num: "02", title: m.landing.step2Title, body: m.landing.step2Body },
    { num: "03", title: m.landing.step3Title, body: m.landing.step3Body },
  ];
  return (
    <Section id="how-it-works" eyebrow={m.landing.howLabel} title={m.landing.howTitle} body={m.landing.howBody} tone="muted">
      <div className="grid gap-6 lg:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.num} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-sm font-semibold text-white">{s.num}</div>
              {i < steps.length - 1 ? <div className="hidden h-px flex-1 bg-slate-200 lg:block" /> : null}
            </div>
            <h3 className="mt-5 text-base font-semibold text-slate-900">{s.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{s.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function InsightsSection() {
  const { m } = useLocale();
  const points = [
    { icon: IconChartPie2, title: m.landing.insight1Title, body: m.landing.insight1Body },
    { icon: IconTrendingUp, title: m.landing.insight2Title, body: m.landing.insight2Body },
    { icon: IconSparkles, title: m.landing.insight3Title, body: m.landing.insight3Body },
  ];
  return (
    <Section id="insights" eyebrow={m.landing.insightsLabel} title={m.landing.insightsTitle} body={m.landing.insightsBody} tone="white">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          {points.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-inset ring-slate-200">
                  <Icon size={18} stroke={1.8} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 md:text-base">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{p.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50/70 via-white to-white p-6 shadow-sm sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-teal-700 ring-1 ring-inset ring-teal-100">
            <IconSparkles size={14} stroke={1.8} />
            {m.landing.insightCardEyebrow}
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">{m.landing.insightCardTitle}</h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            <InsightCardBody />
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { label: m.reports.netMargin, value: "32%", tone: "text-emerald-700" },
              { label: m.landing.previewExpense, value: "$2,840", tone: "text-slate-900" },
              { label: m.landing.previewNetWorth, value: "$24,500", tone: "text-teal-700" },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{kpi.label}</p>
                <p className={`mt-1.5 text-lg font-semibold ${kpi.tone}`}>{kpi.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function InsightCardBody() {
  const { locale } = useLocale();
  if (locale === "id") {
    return (
      <>
        Arus kas Anda <strong className="font-semibold text-emerald-600">positif</strong> dan rasio tabungan masih aman. <strong className="font-semibold text-teal-700">Makan &amp; minum</strong> adalah pengeluaran terbesar bulan ini - pertimbangkan batas anggaran yang lebih ketat agar tetap terjaga.
      </>
    );
  }
  return (
    <>
      Your cash flow is <strong className="font-semibold text-emerald-600">positive</strong> and your savings rate is on track. <strong className="font-semibold text-teal-700">Food &amp; dining</strong> is your top expense this month - consider setting a tighter budget to keep momentum.
    </>
  );
}

export function SecuritySection() {
  const { m } = useLocale();
  const items = [
    { icon: IconUserShield, title: m.landing.sec1Title, body: m.landing.sec1Body },
    { icon: IconLock, title: m.landing.sec2Title, body: m.landing.sec2Body },
    { icon: IconDatabase, title: m.landing.sec3Title, body: m.landing.sec3Body },
    { icon: IconEyeOff, title: m.landing.sec4Title, body: m.landing.sec4Body },
  ];
  return (
    <Section id="security" eyebrow={m.landing.securityLabel} title={m.landing.securityTitle} body={m.landing.securityBody} tone="muted">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Icon size={19} stroke={1.8} />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900 md:text-base">{it.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{it.body}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function PricingSection() {
  const { m } = useLocale();
  return (
    <section id="pricing" className="border-y border-slate-200 bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{m.marketing.pricing}</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{m.marketing.pricingTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{m.marketing.pricingBody}</p>
        </div>
        <PublicPricing />
      </Container>
    </section>
  );
}

export function PromotionsSection() {
  const { m } = useLocale();
  const [promos, setPromos] = useState<{ id: string; name: string; description?: string | null; discount: string; startsAt?: string; endsAt?: string }[]>([]);
  useEffect(() => {
    import("@/lib/billing/api").then((mod) => mod.billingApi.promotions().then(setPromos).catch(() => setPromos([])));
  }, []);
  if (!promos.length) return null;
  return (
    <section id="promos" className="border-b border-slate-200 bg-white py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Eyebrow>{m.marketing.promoCampaigns ?? "Promo campaigns"}</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{m.marketing.promoTitle ?? "Current offers"}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {promos.map((p) => (
              <div key={p.id} className="rounded-2xl border border-teal-100 bg-teal-50/40 p-5 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                <p className="mt-1 text-xs text-teal-700">{p.discount}</p>
                <p className="mt-2 text-xs leading-5 text-slate-600">{p.description}</p>
                {(p.startsAt || p.endsAt) ? <p className="mt-2 text-xs text-slate-500">{p.startsAt || "-"} - {p.endsAt || "-"}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  const { m } = useLocale();
  const faqs = [
    { q: m.landing.faq1Q, a: m.landing.faq1A },
    { q: m.landing.faq2Q, a: m.landing.faq2A },
    { q: m.landing.faq3Q, a: m.landing.faq3A },
    { q: m.landing.faq4Q, a: m.landing.faq4A },
  ];
  return (
    <Section id="faq" eyebrow={m.landing.faqLabel} title={m.landing.faqTitle} body={m.landing.faqBody}>
      <div className="mx-auto max-w-3xl space-y-4">
        {faqs.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 md:text-base [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 pr-10 text-sm leading-6 text-slate-600">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function FinalCtaSection() {
  const { m } = useLocale();
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-teal-200 bg-teal-700 px-6 py-12 text-center shadow-sm sm:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.18),_transparent_60%)]" />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-100 md:text-sm">{m.app.name}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{m.landing.finalCtaTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-teal-50 sm:text-base">{m.landing.finalCtaBody}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/register" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-teal-800 transition hover:bg-teal-50 sm:w-auto">
                {m.landing.ctaPrimary} <IconArrowRight size={16} stroke={1.8} />
              </Link>
              <Link href="/plan" className="inline-flex w-full items-center justify-center rounded-lg border border-teal-400/60 bg-transparent px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-600 sm:w-auto">
                {m.landing.ctaSecondary}
              </Link>
            </div>
            <p className="mt-4 text-xs text-teal-100/90">{m.landing.finalCtaNote}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function LandingFooter() {
  const { m } = useLocale();
  const cols = [
    {
      title: m.landing.footerProduct,
      links: [
        { label: m.landing.footerFeatures, href: "/#features" },
        { label: m.landing.footerPricing, href: "/plan" },
        { label: m.landing.faqLabel, href: "/#faq" },
      ],
    },
    {
      title: m.landing.footerCompany,
      links: [
        { label: m.landing.footerLogin, href: "/login" },
        { label: m.landing.footerRegister, href: "/register" },
      ],
    },
    {
      title: m.landing.footerLegal,
      links: [
        { label: m.landing.footerPrivacy, href: "#" },
        { label: m.landing.footerTerms, href: "#" },
        { label: m.landing.footerContact, href: "#" },
      ],
    },
  ];
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-xs font-bold text-white shadow-sm">PA</div>
              <span className="text-base font-semibold text-slate-900">{m.app.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">{m.landing.footerTagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-slate-900">{col.title}</p>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-sm text-slate-600 transition hover:text-slate-900">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center md:text-sm">
          <p>&copy; 2026 {m.app.name}. {m.landing.rights}</p>
          <div className="flex items-center gap-4">
            <Link href="/plan" className="hover:text-slate-800">{m.marketing.pricing}</Link>
            <Link href="/login" className="hover:text-slate-800">{m.marketing.signIn}</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}