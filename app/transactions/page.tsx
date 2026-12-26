"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { useFinance } from "@/lib/finance";
import { formatCurrency } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, StatusDot, ButtonLink } from "@/components/ui";
import { IconArrowDownLeft, IconArrowUpRight, IconArrowsExchange, IconPlus, IconReceipt } from "@tabler/icons-react";

import { useLocale, format } from "@/lib/i18n";

const typeTone = { INCOME: "success", EXPENSE: "danger", TRANSFER: "neutral" } as const;

function typeLabel(t: string, m: any) {
  if (t === "INCOME") return m.common.income;
  if (t === "EXPENSE") return m.common.expense;
  return m.common.transfer;
}

export default function TransactionsPage() {
  const { m } = useLocale();
  const { transactions, totalIncome, totalExpense, netIncome } = useFinance();
  const income = totalIncome();
  const expense = totalExpense();
  const net = netIncome();
  const expenseCount = transactions.filter((t) => t.type === "EXPENSE").length;
  const avgExpense = expenseCount ? Math.round(expense / expenseCount) : 0;
  const largest = [...transactions].filter((t) => t.type === "EXPENSE").sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))[0];

  return (
    <AppShell active="/transactions" title={m.transactions.title} subtitle={m.transactions.subtitle}>
      <AIAdvisor context="transactions"
        summary={largest ? `Largest expense: ${largest.description} (${formatCurrency(Math.abs(largest.amount))}). Average ${formatCurrency(avgExpense)} per expense transaction — review big items first to cut costs.` : "No expense transactions yet."}
        insights={[
          { label: "Avg expense", value: formatCurrency(avgExpense), tone: "neutral" },
          { label: "Largest", value: largest ? formatCurrency(Math.abs(largest.amount)) : "-", tone: "warn" },
          { label: "Entries", value: `${transactions.length}`, tone: "neutral" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.transactions.totalIncome} value={formatCurrency(income)} note="December 2026" tone="positive" valueTone="positive" icon={IconArrowDownLeft} />
        <StatCard label={m.transactions.totalExpense} value={formatCurrency(expense)} note="December 2026" tone="negative" valueTone="negative" icon={IconArrowUpRight} />
        <StatCard label={m.transactions.netCashFlow} value={formatCurrency(net)} note={m.transactions.incomeMinusExpense} tone="positive" valueTone="teal" icon={IconArrowsExchange} />
        <StatCard label={m.transactions.transactionCount} value={String(transactions.length)} note={m.transactions.postedEntries} tone="neutral" icon={IconReceipt} />
      </section>

      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.transactions.history}</h2>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.transactions.allRecorded}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input readOnly value={m.transactions.searchDescription} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-400 sm:w-52" />
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
              <option>{m.transactions.allTypes}</option><option>{m.common.income}</option><option>{m.common.expense}</option><option>{m.common.transfer}</option>
            </select>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
              <option>December 2026</option><option>November 2026</option>
            </select>
            <ButtonLink href="/transactions/new" variant="primary" icon={<IconPlus size={16} stroke={1.8} />}>{m.common.addTransaction}</ButtonLink>
          </div>
        </div>

        <TableWrap>
          <Table minWidth="min-w-[680px]">
            <TableHead>
              <tr>
                <Th>{m.common.date}</Th><Th>{m.common.description}</Th><Th>{m.common.category}</Th><Th>{m.common.account}</Th><Th>{m.common.type}</Th><Th align="right">{m.common.amount}</Th><Th>{m.common.status}</Th>
              </tr>
            </TableHead>
            <TableBody>
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70">
                  <Td className="whitespace-nowrap text-slate-600">{t.date}</Td>
                  <Td>
                    <p className="font-medium text-slate-900">{t.description}</p>
                    <p className="mt-0.5 text-xs text-slate-400 md:text-sm">{t.id}</p>
                  </Td>
                  <Td className="whitespace-nowrap text-slate-600">{t.category}</Td>
                  <Td className="whitespace-nowrap text-slate-600">{t.account}</Td>
                  <Td><Badge tone={typeTone[t.type as keyof typeof typeTone] ?? "neutral"}>{typeLabel(t.type, m)}</Badge></Td>
                  <Td align="right" className={`font-semibold ${t.type === "TRANSFER" ? "text-slate-700" : t.amount > 0 ? "text-emerald-600" : t.amount < 0 ? "text-rose-600" : "text-slate-700"}`}>
                    {t.type === "TRANSFER" ? formatCurrency(Math.abs(t.amount)) : t.amount > 0 ? "+" : ""}{formatCurrency(t.amount).replace("- ", "-")}
                  </Td>
                  <Td><StatusDot label={t.status === "Posted" ? m.common.posted : t.status} /></Td>
                </tr>
              ))}
            </TableBody>
          </Table>
        </TableWrap>
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-slate-500 md:text-sm">
          <p>{format(m.transactions.showing, { count: transactions.length })}</p>
          <p>{m.transactions.postedLocked}</p>
        </div>
      </Card>
    </AppShell>
  );
}
