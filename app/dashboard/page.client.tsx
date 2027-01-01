"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { IncomeExpenseChart, ExpenseDonutChart, type ChartRange } from "@/components/Charts";
import { useFinance } from "@/lib/finance";
import { formatCurrency, formatCurrencyShort } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, PageHeader } from "@/components/ui";
import { IconWallet, IconTrendingUp, IconTrendingDown, IconCash } from "@tabler/icons-react";
import { useLocale, format } from "@/lib/i18n";
import { LiabilityPaymentModal } from "@/components/FormModals";
import { billingApi } from "@/lib/billing/api";

declare global { interface Window { Paddle?: any; } }

export default function DashboardPageClient() {
  const { m, locale } = useLocale();
  const { user, recentTransactions, upcomingPayments, totalAssets, totalLiabilities, netWorth, totalCashBank, netIncome, totalIncome, totalExpense } = useFinance();
  const [range, setRange] = useState<ChartRange>("1m");
  const [paying, setPaying] = useState<any | null>(null);
  const router = useRouter();
  const search = useSearchParams();
  const openedCheckout = useRef(false);

  useEffect(() => {
    const checkoutPlan = search.get("checkoutPlan");
    if (!checkoutPlan || !user || openedCheckout.current) return;
    openedCheckout.current = true;
    (async () => {
      try {
        const plans = await billingApi.plans();
        const plan = plans.find((p) => p.slug === checkoutPlan || p.name === checkoutPlan);
        if (!plan || !plan.paddlePriceId || plan.price <= 0) return;
        const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
        if (!token) return;
        if (!window.Paddle) {
          await new Promise<void>((resolve) => {
            const existing = document.querySelector('script[data-paddle="true"]') as HTMLScriptElement | null;
            const init = () => {
              try {
                const env = process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox";
                if (env === "sandbox") window.Paddle?.Environment?.set("sandbox");
                window.Paddle?.Initialize?.({ token });
              } catch {}
              resolve();
            };
            if (existing) { if (window.Paddle) return init(); existing.addEventListener("load", init, { once: true }); return; }
            const s = document.createElement("script");
            s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
            s.async = true; s.dataset.paddle = "true"; s.onload = init; document.head.appendChild(s);
          });
        }
        if (!window.Paddle) return;
        window.Paddle.Checkout.open({
          items: [{ priceId: plan.paddlePriceId, quantity: 1 }],
          customer: user.email ? { email: user.email } : undefined,
          customData: { planSlug: plan.slug || plan.name, userId: user.id },
          settings: { displayMode: "overlay", theme: "light", successUrl: `${window.location.origin}/dashboard?checkout=success` },
        });
      } finally {
        router.replace("/dashboard");
      }
    })();
  }, [search, user, router]);
  const income = totalIncome();
  const expense = totalExpense();
  const net = netIncome();
  const savingsRate = income > 0 ? Math.round((net / income) * 100) : 0;
  const cashCoverage = totalLiabilities() > 0 ? (totalCashBank() / totalLiabilities()).toFixed(1) : "∞";
  const name = (user?.name || "there").split(/\s+/)[0];
  const upcomingTotal = upcomingPayments.reduce((s, p) => s + Number(p.amountNum || 0), 0);

  return (
    <AppShell active="/dashboard" title={m.dashboard.title} subtitle={m.dashboard.subtitle}>
      <PageHeader
        eyebrow={m.common.overview}
        title={format(m.common.goodMorning, { name })}
        action={
          <div className="flex items-center gap-2">
            <label className="text-xs md:text-sm font-medium text-slate-500">{m.common.period}</label>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-700 shadow-sm">
              <option>December 2026</option>
              <option>November 2026</option>
              <option>October 2026</option>
            </select>
          </div>
        }
      />

      <AIAdvisor
        context="dashboard"
        summary={locale === "id"
          ? `Arus kas bulan ini positif ${formatCurrency(net)}. Kamu menyisihkan ${savingsRate}% dari pemasukan — pertahankan sambil memantau kewajiban mendatang.`
          : `Cash flow this month is positive ${formatCurrency(net)}. You are keeping ${savingsRate}% of income — keep this pace while monitoring upcoming obligations.`}
        insights={[
          { label: locale === "id" ? "Rasio tabungan" : "Savings rate", value: `${savingsRate}%`, tone: savingsRate >= 20 ? "good" : "warn" },
          { label: locale === "id" ? "Cakupan kas" : "Cash cover", value: `${cashCoverage}x ${locale === "id" ? "liabilitas" : "liabilities"}`, tone: Number(cashCoverage) >= 1 ? "good" : "warn" },
          { label: m.dashboard.netThisMonth.replace(":", ""), value: `${net >= 0 ? "+" : ""}${formatCurrency(net)}`, tone: net >= 0 ? "good" : "warn" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.dashboard.netWorth} value={formatCurrency(netWorth())} note={m.dashboard.assetsMinusLiabilities} tone="neutral" icon={IconWallet} />
        <StatCard label={m.dashboard.totalAssets} value={formatCurrency(totalAssets())} note={m.dashboard.thisMonth} tone="positive" icon={IconTrendingUp} />
        <StatCard label={m.dashboard.totalLiabilities} value={formatCurrency(totalLiabilities())} note={format(m.dashboard.activeObligations, { count: 2 })} tone="negative" valueTone="negative" icon={IconTrendingDown} />
        <StatCard label={m.dashboard.availableCash} value={formatCurrency(totalCashBank())} note={m.dashboard.cashBankAccounts} tone="neutral" valueTone="teal" icon={IconCash} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 p-5 xl:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">{m.dashboard.incomeVsExpenses}</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">{range === "1m" ? (locale === "id" ? "1 bulan terakhir" : "Last 1 month") : range === "3m" ? (locale === "id" ? "3 bulan terakhir" : "Last 3 months") : range === "6m" ? (locale === "id" ? "6 bulan terakhir" : "Last 6 months") : (locale === "id" ? "1 tahun terakhir" : "Last 1 year")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 text-xs md:text-sm">
                {([
                  { key: "1m", label: locale === "id" ? "1B" : "1M" },
                  { key: "3m", label: locale === "id" ? "3B" : "3M" },
                  { key: "6m", label: locale === "id" ? "6B" : "6M" },
                  { key: "1y", label: locale === "id" ? "1T" : "1Y" },
                ] as const).map((opt) => (
                  <button key={opt.key} type="button" onClick={() => setRange(opt.key)} className={`rounded-md px-2.5 py-1 font-medium transition ${range === opt.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>{opt.label}</button>
                ))}
              </div>
              <div className="flex items-center gap-4 text-xs md:text-sm text-slate-500">
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-teal-600" />{m.dashboard.incomeLabel}</span>
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />{m.dashboard.expensesLabel}</span>
              </div>
            </div>
          </div>
          <div className="mt-6"><IncomeExpenseChart range={range} /></div>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs md:text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>{locale === "id" ? "Per hari (berdasarkan tanggal transaksi)" : "Daily (by transaction date)"}</span>
            <span>{m.dashboard.netThisMonth} <span className={`font-semibold ${net >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{net >= 0 ? "+" : ""}{formatCurrencyShort(net)}</span></span>
          </div>
        </Card>
        <ExpenseDonutChart range={range} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader
            title={m.dashboard.recentTransactions}
            subtitle={m.dashboard.latestPosted}
            action={<Link href="/transactions" className="text-xs md:text-sm font-medium text-teal-700 hover:text-teal-800">{m.common.viewAll}</Link>}
          />
          <TableWrap>
            <Table minWidth="min-w-[640px]">
              <TableHead>
                <tr>
                  <Th>{m.common.date}</Th><Th>{m.common.description}</Th><Th>{m.common.category}</Th><Th>{m.common.account}</Th><Th align="right">{m.common.amount}</Th>
                </tr>
              </TableHead>
              <TableBody>
                {recentTransactions.map((t, i) => (
                  <tr key={t.id || `${t.date}-${i}`} className="hover:bg-slate-50/70">
                    <Td className="whitespace-nowrap text-slate-600">{t.date}</Td>
                    <Td>
                      <p className="font-medium text-slate-900">{t.description}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-slate-400">{t.type}</p>
                    </Td>
                    <Td className="whitespace-nowrap text-slate-600">{t.category}</Td>
                    <Td className="whitespace-nowrap text-slate-600">{t.account}</Td>
                    <Td align="right" className={`font-semibold ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {t.amount >= 0 ? "+" : ""}{formatCurrency(t.amount).replace("- ", "-")}
                    </Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>

        <Card className="min-w-0 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">{m.dashboard.upcomingPayments}</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">{m.dashboard.scheduledObligations}</p>
            </div>
          </div>
          <div className="mt-5 space-y-4">
                        {upcomingPayments.length === 0 ? (
              <p className="text-xs md:text-sm text-slate-500">{locale === "id" ? "Tidak ada kewajiban jatuh tempo." : "No outstanding liabilities."}</p>
            ) : upcomingPayments.map((p) => {
              const days = (() => {
                if (!p.due) return null;
                const due = new Date(`${p.due}T00:00:00Z`);
                const now = new Date();
                const todayUtc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
                return Math.round((due.getTime() - todayUtc.getTime()) / 86400000);
              })();
              const daysLabel = days === null ? "" : days < 0
                ? (locale === "id" ? `Terlambat ${Math.abs(days)} hari` : `${Math.abs(days)} day(s) overdue`)
                : days === 0
                  ? (locale === "id" ? "Jatuh tempo hari ini" : "Due today")
                  : (locale === "id" ? `${days} hari lagi` : `In ${days} day(s)`);
              return (
              <div key={p.id} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-xs md:text-sm font-medium text-slate-900">{p.name}</p>
                  <p className="mt-1 text-xs md:text-sm text-slate-500">{m.dashboard.due} {p.due || "-"}</p>
                  {daysLabel ? <p className={`mt-1 text-xs md:text-sm font-medium ${days !== null && days < 0 ? "text-rose-600" : days !== null && days <= 7 ? "text-amber-600" : "text-slate-500"}`}>{daysLabel}</p> : null}
                </div>
                <div className="shrink-0 text-right">
                  <p className="whitespace-nowrap text-xs md:text-sm font-semibold text-slate-900">{p.amount}</p>
                  <button type="button" onClick={() => setPaying({ id: p.id, name: p.name, outstanding: p.amountNum, status: p.status })} className="mt-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">{locale === "id" ? "Bayar / Catat pembayaran" : "Pay / Record payment"}</button>
                </div>
              </div>
              );
            })}
          </div>
          <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs md:text-sm text-slate-500">{m.dashboard.totalUpcoming}</p>
            <p className="mt-1 text-xs md:text-sm font-semibold text-slate-900">{formatCurrency(upcomingTotal)}</p>
          </div>
        </Card>
      </section>
      <LiabilityPaymentModal open={!!paying} onClose={() => setPaying(null)} liability={paying} />
    </AppShell>
  );
}
