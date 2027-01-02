"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { useFinance } from "@/lib/finance";
import { formatCurrency } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, Button, ProgressBar, progressTone } from "@/components/ui";
import { IconTargetArrow, IconReceipt2, IconPigMoney, IconCategory } from "@tabler/icons-react";
import { BudgetFormModal, CoaFormModal } from "@/components/FormModals";
import { useLocale, format } from "@/lib/i18n";

function periodLabel(unit?: string, value?: number, fallback?: string) {
  const v = Math.max(1, Number(value || 1));
  const u = (unit || "MONTH").toUpperCase();
  const name = u === "DAY" ? (v > 1 ? "days" : "day") : u === "WEEK" ? (v > 1 ? "weeks" : "week") : u === "YEAR" ? (v > 1 ? "years" : "year") : (v > 1 ? "months" : "month");
  if (!unit && fallback) return fallback;
  return `${v} ${name}`;
}

export default function BudgetsPage() {
  const { m } = useLocale();
  const [open, setOpen] = useState(false);
  const [openCoa, setOpenCoa] = useState(false);
  const { budgets } = useFinance();
  const rows = budgets.map((b: any) => {
    const budget = Number(b.budget ?? b.amount ?? 0);
    const spent = Number(b.spent ?? 0);
    const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
    return { ...b, budget, spent, pct, periodLabel: periodLabel(b.periodUnit, b.periodValue, b.period) };
  });
  const totalBudget = rows.reduce((s, b) => s + b.budget, 0);
  // spent is calculated per category+period; dedupe to avoid double-count when multiple budget names share a category
  const spentSeen = new Set<string>();
  const totalSpent = rows.reduce((s, b) => {
    const k = `${b.categoryId || b.category}|${b.periodUnit || ''}|${b.periodValue || ''}|${b.periodLabel}`;
    if (spentSeen.has(k)) return s;
    spentSeen.add(k);
    return s + b.spent;
  }, 0);
  const remaining = totalBudget - totalSpent;
  const pct = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
  const riskiest: any = [...rows].sort((a, b) => b.pct - a.pct)[0] || { name: "-", category: "-", pct: 0 };
  const overCount = rows.filter((b) => b.pct >= 85).length;

  return (
    <AppShell active="/budgets" title={m.budgets.title} subtitle={m.budgets.subtitle}>
      <AIAdvisor context="budgets"
        summary={`${riskiest.category} is the tightest category (${riskiest.pct}% used). ${overCount} categories are near/over limit — reallocate remaining budget before period end.`}
        insights={[
          { label: "Tightest", value: `${riskiest.name || riskiest.category} ${riskiest.pct}%`, tone: riskiest.pct >= 100 ? "warn" : "neutral" },
          { label: "Remaining", value: formatCurrency(remaining), tone: remaining > 0 ? "good" : "warn" },
          { label: "At risk", value: `${overCount}/${rows.length}`, tone: overCount > 0 ? "warn" : "good" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.budgets.totalBudget} value={formatCurrency(totalBudget)} note={m.budgets.activeBudgetCategories} tone="neutral" icon={IconTargetArrow} />
        <StatCard label={m.budgets.totalSpent} value={formatCurrency(totalSpent)} note={`${pct}%`} tone="negative" icon={IconReceipt2} />
        <StatCard label={m.budgets.remaining} value={formatCurrency(remaining)} note={m.budgets.availableToSpend} tone="positive" valueTone="positive" icon={IconPigMoney} />
        <StatCard label={m.budgets.categories} value={String(budgets.length)} note={m.budgets.activeBudgetCategories} tone="neutral" icon={IconCategory} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader
            title={m.budgets.categoryBudgets}
            subtitle={m.budgets.budgetVsActual}
            action={<Button variant="primary" className="w-full sm:w-auto" onClick={() => setOpen(true)}>{m.budgets.createBudget}</Button>}
          />
          <TableWrap>
            <Table minWidth="min-w-[760px]">
              <TableHead>
                <tr>
                  <Th>Budget</Th><Th>COA (Grouping)</Th><Th>{m.common.period}</Th><Th align="right">{m.budgets.budget}</Th><Th align="right">{m.budgets.spent}</Th><Th align="right">{m.budgets.remaining}</Th><Th>{m.budgets.progress}</Th><Th>{m.common.status}</Th>
                </tr>
              </TableHead>
              <TableBody>
                {rows.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-center text-sm text-slate-500">No budgets yet. Create one to track spending by period.</td></tr>
                ) : rows.map((b) => {
                  const usedPct = b.pct;
                  const rem = b.budget - b.spent;
                  const tone = progressTone(usedPct);
                  const badge = usedPct >= 100 ? "danger" : usedPct >= 85 ? "warning" : "success";
                  const status = usedPct >= 100 ? "Over limit" : usedPct >= 85 ? "Near limit" : "On track";
                  return (
                    <tr key={b.id || b.name} className="hover:bg-slate-50/70">
                      <Td className="font-medium text-slate-900">{b.name || b.chartAccount || b.category}</Td>
                      <Td className="text-slate-600">{b.chartAccount || b.category}</Td>
                      <Td className="text-slate-600">{b.periodLabel}</Td>
                      <Td align="right" className="text-slate-700">{formatCurrency(b.budget)}</Td>
                      <Td align="right" className="font-medium text-slate-900">{formatCurrency(b.spent)}</Td>
                      <Td align="right" className="text-slate-700">{formatCurrency(rem)}</Td>
                      <Td>
                        <div className="flex items-center gap-3">
                          <div className="w-28"><ProgressBar value={usedPct} tone={tone} /></div>
                          <span className="text-xs text-slate-500 md:text-sm">{usedPct}%</span>
                        </div>
                      </Td>
                      <Td><Badge tone={badge}>{status}</Badge></Td>
                    </tr>
                  );
                })}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>

        <Card className="min-w-0 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.budgets.budgetOverview}</h2>
              <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.budgets.overallUsage}</p>
            </div>
<Button variant="secondary" className="shrink-0 px-3 py-2 text-sm" onClick={() => setOpenCoa(true)}>+ Add COA</Button>
          </div>
          <div className="mt-6">
            <div className="flex items-end justify-between gap-4">
              <p className="text-base font-semibold tracking-tight text-slate-900">{pct}%</p>
              <p className="text-xs text-slate-500 md:text-sm">{m.budgets.used}</p>
            </div>
            <div className="mt-4"><ProgressBar value={pct} tone="teal" className="h-3" /></div>
            <div className="mt-4 space-y-3 text-xs md:text-sm">
              <div className="flex items-center justify-between gap-4"><span className="min-w-0 text-slate-500">{m.budgets.budget}</span><span className="shrink-0 whitespace-nowrap font-medium text-slate-900">{formatCurrency(totalBudget)}</span></div>
              <div className="flex items-center justify-between gap-4"><span className="min-w-0 text-slate-500">{m.budgets.spent}</span><span className="shrink-0 whitespace-nowrap font-medium text-slate-900">{formatCurrency(totalSpent)}</span></div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3"><span className="min-w-0 text-slate-500">{m.budgets.remaining}</span><span className="shrink-0 whitespace-nowrap font-semibold text-emerald-600">{formatCurrency(remaining)}</span></div>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 ring-1 ring-inset ring-amber-100">
            <p className="text-xs font-medium text-amber-800 md:text-sm">{m.budgets.attention}</p>
            <p className="mt-1 text-xs leading-relaxed text-amber-700 md:text-sm">{format(m.budgets.tightestCategory, { category: riskiest.name || riskiest.category, pct: riskiest.pct })}</p>
          </div>
        </Card>
      </section>
      <BudgetFormModal open={open} onClose={() => setOpen(false)} />
      <CoaFormModal open={openCoa} onClose={() => setOpenCoa(false)} />
    </AppShell>
  );
}
