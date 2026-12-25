import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { IncomeExpenseChart, ExpenseDonutChart } from "@/components/Charts";
import { recentTransactions, upcomingPayments } from "@/components/data";
import { totalAssets, totalLiabilities, netWorth, totalCashBank, netIncome } from "@/components/data";
import { formatIDR } from "@/components/format";
import { AIInsightCard, AIFinding } from "@/components/AIInsightCard";
import { IconWallet, IconTrendingUp, IconTrendingDown, IconCash } from "@tabler/icons-react";

export default function DashboardPage() {
  return (
    <AppShell active="/" title="Dashboard" subtitle="Financial overview at a glance">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.14em] text-slate-400">Overview</p>
          <h2 className="mt-1 text-base font-semibold sm:text-lg tracking-tight text-slate-900">Good morning, Ibrahim</h2>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs md:text-sm font-medium text-slate-500">Period</label>
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-700 shadow-sm">
            <option>December 2026</option>
            <option>November 2026</option>
            <option>October 2026</option>
          </select>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total Net Worth" value={formatIDR(netWorth())} note="Assets minus liabilities" tone="neutral" icon={IconWallet} />
        <StatCard label="Total Assets" value={formatIDR(totalAssets())} note="+Rp 2.000.000 this month" tone="positive" icon={IconTrendingUp} />
        <StatCard label="Total Liabilities" value={formatIDR(totalLiabilities())} note="2 active obligations" tone="negative" valueTone="negative" icon={IconTrendingDown} />
        <StatCard label="Available Cash" value={formatIDR(totalCashBank())} note="Cash & bank accounts" tone="neutral" valueTone="teal" icon={IconCash} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Income vs Expenses</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Last 6 months (placeholder)</p>
            </div>
            <div className="flex items-center gap-4 text-xs md:text-sm text-slate-500">
              <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-teal-600" />Income</span>
              <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />Expenses</span>
            </div>
          </div>
          <div className="mt-6">
            <IncomeExpenseChart />
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs md:text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>Values shown in millions (Rp jt)</span>
            <span>Net this month: <span className="font-semibold text-emerald-600">{netIncome() >= 0 ? "+" : ""}Rp {Math.floor(netIncome() / 1000000)} jt</span></span>
          </div>
        </div>

        <ExpenseDonutChart />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <AIInsightCard title="Temuan bulan ini">
          <AIFinding title="Belum ada temuan" body="Transaksi masih kurang untuk dianalisis." />
        </AIInsightCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Recent transactions</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Latest posted activity</p>
            </div>
            <a href="/transactions" className="text-xs md:text-sm font-medium text-teal-700 hover:text-teal-800">View all</a>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[640px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Description</th>
                  <th className="px-5 py-3 font-semibold">Category</th>
                  <th className="px-5 py-3 font-semibold">Account</th>
                  <th className="px-5 py-3 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentTransactions.map((t, i) => (
                  <tr key={`${t.date}-${i}`} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{t.date}</td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">{t.description}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-slate-400">{t.type}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{t.category}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{t.account}</td>
                    <td className={`whitespace-nowrap px-5 py-3.5 text-right font-semibold ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {t.amount >= 0 ? "+" : ""}{formatIDR(t.amount).replace("- ", "-")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Upcoming payments</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Scheduled obligations</p>
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {upcomingPayments.map((p) => (
              <div key={p.name} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-xs md:text-sm font-medium text-slate-900">{p.name}</p>
                  <p className="mt-1 text-xs md:text-sm text-slate-500">Due {p.due}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="whitespace-nowrap text-xs md:text-sm font-semibold text-slate-900">{p.amount}</p>
                  <p className={`mt-1 text-xs md:text-sm font-medium ${p.status === "Due soon" ? "text-amber-600" : "text-slate-500"}`}>{p.status}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs md:text-sm text-slate-500">Total upcoming (placeholder)</p>
            <p className="mt-1 text-xs md:text-sm font-semibold text-slate-900">Rp 3.050.000</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}



