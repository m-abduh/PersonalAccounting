import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { transactions, totalIncome, totalExpense, netIncome } from "@/components/data";
import { formatIDR } from "@/components/format";
import { IconArrowDownLeft, IconArrowUpRight, IconArrowsExchange, IconPlus } from "@tabler/icons-react";

export default function TransactionsPage() {
  const income = totalIncome();
  const expense = totalExpense();
  const net = netIncome();

  return (
    <AppShell active="/transactions" title="Transactions" subtitle="Record and review income, expenses, and transfers">
      <section className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3">
        <StatCard label="Total income" value={formatIDR(income)} note="December 2026" tone="positive" valueTone="positive" icon={IconArrowDownLeft} />
        <StatCard label="Total expense" value={formatIDR(expense)} note="December 2026" tone="negative" valueTone="negative" icon={IconArrowUpRight} />
        <StatCard label="Net cash flow" value={formatIDR(net)} note="Positive cash flow" tone="positive" valueTone="teal" icon={IconArrowsExchange} />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-semibold sm:text-lg text-slate-900">Transaction history</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">All recorded transactions (placeholder)</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              readOnly
              value="Search description..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-400 sm:w-52"
            />
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
              <option>All types</option>
              <option>Income</option>
              <option>Expense</option>
              <option>Transfer</option>
            </select>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
              <option>December 2026</option>
              <option>November 2026</option>
            </select>
            <Link href="/transactions/new" className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-teal-800">
              <IconPlus size={16} stroke={1.8} />
              Add transaction
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[680px] text-left text-xs md:text-sm">
            <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Description</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Account</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 text-right font-semibold">Amount</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{t.date}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-900">{t.description}</p>
                    <p className="mt-0.5 text-xs md:text-sm text-slate-400">{t.id}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{t.category}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{t.account}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs md:text-sm font-medium ${
                      t.type === "Income" ? "bg-emerald-50 text-emerald-700" : t.type === "Expense" ? "bg-rose-50 text-rose-700" : "bg-slate-100 text-slate-700"
                    }`}>
                      {t.type}
                    </span>
                  </td>
                  <td className={`whitespace-nowrap px-5 py-3.5 text-right font-semibold ${
                    t.type === "Transfer"
                      ? "text-slate-700"
                      : t.amount > 0
                      ? "text-emerald-600"
                      : t.amount < 0
                      ? "text-rose-600"
                      : "text-slate-700"
                  }`}>
                    {t.type === "Transfer" ? formatIDR(Math.abs(t.amount)) : t.amount > 0 ? "+" : ""}{formatIDR(t.amount).replace("- ", "-")}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs md:text-sm text-slate-500">
          <p>Showing {transactions.length} transactions</p>
          <p>Posted entries are locked (placeholder)</p>
        </div>
      </section>
    </AppShell>
  );
}



