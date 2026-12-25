import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { budgets, spentByCategory } from "@/components/data";
import { formatIDR } from "@/components/format";
import { AIInsightCard, AIFinding } from "@/components/AIInsightCard";
import { IconTargetArrow, IconReceipt2, IconPigMoney, IconCategory } from "@tabler/icons-react";

export default function BudgetsPage() {
  const totalBudget = budgets.reduce((s, b) => s + b.budget, 0);
  const totalSpent = budgets.reduce((s, b) => s + spentByCategory(b.category), 0);
  const remaining = totalBudget - totalSpent;
  const pct = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  return (
    <AppShell active="/budgets" title="Budgets" subtitle="Plan spending limits and track budget vs actual">
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total budget" value={formatIDR(totalBudget)} note="December 2026" tone="neutral" icon={IconTargetArrow} />
        <StatCard label="Total spent" value={formatIDR(totalSpent)} note={`${pct}% of total budget`} tone="negative" icon={IconReceipt2} />
        <StatCard label="Remaining" value={formatIDR(remaining)} note="Available to spend" tone="positive" valueTone="positive" icon={IconPigMoney} />
        <StatCard label="Categories" value={String(budgets.length)} note="Active budget categories" tone="neutral" icon={IconCategory} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Category budgets</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Budget vs actual for the selected period</p>
            </div>
            <button className="inline-flex w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-teal-800 sm:w-auto">
              + Create budget
            </button>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[760px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Category</th>
                  <th className="px-5 py-3 font-semibold">Period</th>
                  <th className="px-5 py-3 text-right font-semibold">Budget</th>
                  <th className="px-5 py-3 text-right font-semibold">Spent</th>
                  <th className="px-5 py-3 text-right font-semibold">Remaining</th>
                  <th className="px-5 py-3 font-semibold">Progress</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {budgets.map((b) => {
                  const usedPct = Math.round((spentByCategory(b.category) / b.budget) * 100);
                  const rem = b.budget - spentByCategory(b.category);
                  const bar = usedPct >= 100 ? "bg-rose-500" : usedPct >= 85 ? "bg-amber-500" : "bg-teal-600";
                  const badge =
                    b.status === "At limit" ? "bg-rose-50 text-rose-700" : b.status === "Near limit" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700";
                  return (
                    <tr key={b.category} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-medium text-slate-900">{b.category}</td>
                      <td className="px-5 py-3.5 text-slate-600">{b.period}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{formatIDR(b.budget)}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-slate-900">{formatIDR(spentByCategory(b.category))}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{formatIDR(rem)}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-28 rounded-full bg-slate-100">
                            <div className={`h-2 rounded-full ${bar}`} style={{ width: `${Math.min(100, usedPct)}%` }} />
                          </div>
                          <span className="text-xs md:text-sm text-slate-500">{usedPct}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs md:text-sm font-medium ${badge}`}>{b.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">Budget overview</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">Overall usage this period</p>
          <div className="mt-6">
            <div className="flex items-end justify-between gap-4">
              <p className="text-base font-semibold tracking-tight text-slate-900">{pct}%</p>
              <p className="text-xs md:text-sm text-slate-500">used</p>
            </div>
            <div className="mt-4 h-3 w-full rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-teal-600" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-4 space-y-3 text-xs md:text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="min-w-0 text-slate-500">Budget</span>
                <span className="shrink-0 whitespace-nowrap font-medium text-slate-900">{formatIDR(totalBudget)}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="min-w-0 text-slate-500">Spent</span>
                <span className="shrink-0 whitespace-nowrap font-medium text-slate-900">{formatIDR(totalSpent)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3">
                <span className="min-w-0 text-slate-500">Remaining</span>
                <span className="shrink-0 whitespace-nowrap font-semibold text-emerald-600">{formatIDR(remaining)}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 ring-1 ring-inset ring-amber-100">
            <p className="text-xs md:text-sm font-medium text-amber-800">Attention</p>
            <p className="mt-1 text-xs md:text-sm leading-relaxed text-amber-700">Entertainment is at limit. Utilities is near the limit.</p>
          </div>
        </div>
      </section>

      <AIInsightCard title="Peringatan kategori">
        <AIFinding title="Entertainment mencapai batas" body="Pengeluaran hiburan telah mencapai anggaran bulanan. Pertimbangkan mengurangi pengeluaran non-esensial bulan ini." />
      </AIInsightCard>
    </AppShell>
  );
}


