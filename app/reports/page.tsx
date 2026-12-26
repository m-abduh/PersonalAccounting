"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { useFinance } from "@/lib/finance";
import { formatCurrency } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { api } from "@/lib/api";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, TabNav } from "@/components/ui";
import { IconTrendingUp, IconScale, IconCashBanknote, IconBrain, IconReportMoney, IconChartPie, IconArrowsExchange, IconFileDescription } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";

type AiResult = { summary: string; insights: { label: string; value: string; tone?: "good" | "warn" | "neutral" }[]; source?: string; configured?: boolean };

type ReportKey = "balance-sheet" | "income-statement" | "equity-changes" | "cash-flow" | "notes" | "ai-analysis";

function sum(items: { amount: number }[]) {
  return items.reduce((s, i) => s + i.amount, 0);
}

function Rows({ items, label, totalLabel }: { items: { name: string; amount: number }[]; label: string; totalLabel: string }) {
  const total = sum(items);
  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{label}</p>
      <div className="space-y-1">
        {items.map((r) => (
          <div key={r.name} className="flex items-center justify-between gap-4 py-2 text-xs md:text-sm">
            <span className="min-w-0 pr-2 text-slate-600">{r.name}</span>
            <span className="shrink-0 whitespace-nowrap font-medium text-slate-800">{formatCurrency(r.amount)}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-4 border-t border-slate-100 pt-3 text-xs md:text-sm">
        <span className="min-w-0 font-semibold text-slate-900">{totalLabel} {label}</span>
        <span className="shrink-0 whitespace-nowrap font-semibold text-slate-900">{formatCurrency(total)}</span>
      </div>
    </div>
  );
}

function ReportHeading({ kicker, title, subtitle, badge }: { kicker: string; title: string; subtitle: string; badge: string }) {
  return (
    <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{kicker}</p>
        <h2 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg">{title}</h2>
        <p className="mt-1 text-xs text-slate-500 md:text-sm">{subtitle}</p>
      </div>
      <span className="inline-flex w-fit rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 md:text-sm">{badge}</span>
    </div>
  );
}

export default function ReportsPage() {
  const { m, locale } = useLocale();
  const { incomeStatement, balanceSheet, cashFlow, equityChanges, financialNotes, dataVersion, user } = useFinance();
  const [active, setActive] = useState<ReportKey>("balance-sheet");
  const totalIncome = sum(incomeStatement.income);
  const totalExpenses = sum(incomeStatement.expenses);
  const netIncome = totalIncome - totalExpenses;
  const totalAssets = sum(balanceSheet.assets);
  const totalLiabilities = sum(balanceSheet.liabilities);
  const totalEquity = sum(balanceSheet.equity);
  const operating = sum(cashFlow.operating);
  const investing = sum(cashFlow.investing);
  const financing = sum(cashFlow.financing);
  const netCash = operating + investing + financing;

  const eqTotals = equityChanges.rows.reduce(
    (acc, r) => ({ opening: acc.opening + r.opening, netIncome: acc.netIncome + r.netIncome, contribution: acc.contribution + r.contribution, withdrawal: acc.withdrawal + r.withdrawal, closing: acc.closing + r.closing }),
    { opening: 0, netIncome: 0, contribution: 0, withdrawal: 0, closing: 0 }
  );

  const reportIcon: Record<string, React.ReactNode> = {
    "balance-sheet": <IconScale size={16} stroke={1.8} />,
    "income-statement": <IconReportMoney size={16} stroke={1.8} />,
    "equity-changes": <IconChartPie size={16} stroke={1.8} />,
    "cash-flow": <IconArrowsExchange size={16} stroke={1.8} />,
    "notes": <IconFileDescription size={16} stroke={1.8} />,
    "ai-analysis": <IconBrain size={16} stroke={1.8} />,
  };

  const tabs = [
    { key: "balance-sheet" as const, label: m.reports.balanceSheet, icon: reportIcon["balance-sheet"] },
    { key: "income-statement" as const, label: m.reports.incomeStatement, icon: reportIcon["income-statement"] },
    { key: "equity-changes" as const, label: m.reports.equityChangesTab, icon: reportIcon["equity-changes"] },
    { key: "cash-flow" as const, label: m.reports.cashFlowTab, icon: reportIcon["cash-flow"] },
    { key: "notes" as const, label: m.reports.notesTab, icon: reportIcon["notes"] },
    { key: "ai-analysis" as const, label: m.reports.aiAnalysisTab, icon: reportIcon["ai-analysis"] },
  ];

  const topExpense = [...(incomeStatement.expenses ?? [])].sort((a, b) => b.amount - a.amount)[0] ?? { name: "-", amount: 0 };
  const savingsRate = totalIncome > 0 ? Math.round((netIncome / totalIncome) * 100) : 0;

  const [ai, setAi] = useState<AiResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (active !== "ai-analysis") return;
    if (typeof window !== "undefined" && localStorage.getItem("pa_ai_enabled") === "false") {
      setAi({ summary: locale === "id" ? "Analisis AI dinonaktifkan di Pengaturan." : "AI analysis is disabled in Settings.", insights: [], source: "disabled" });
      return;
    }
    let cancelled = false;
    setAiLoading(true);
    api.post<AiResult>("/ai/analyze", { context: "reports" })
      .then((res) => { if (!cancelled) setAi(res); })
      .catch(() => { /* fallback rendered below */ })
      .finally(() => { if (!cancelled) setAiLoading(false); });
    return () => { cancelled = true; };
  }, [active, locale, dataVersion, user?.baseCurrency, user?.locale]);




  return (
    <AppShell active="/reports" title={m.reports.title} subtitle={m.reports.subtitle}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400 md:text-sm">{m.reports.periodLabel}</p>
          <p className="mt-1 text-xs text-slate-600 md:text-sm">{m.reports.asOfDate}</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-700 shadow-sm">
            <option>{m.reports.december2026}</option><option>{m.reports.november2026}</option><option>{m.reports.q42026}</option>
          </select>
          <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 md:text-sm">{m.reports.export}</button>
        </div>
      </div>

      <AIAdvisor context="reports"
        summary={locale === "id" ? `Margin laba bersih ${savingsRate}% (${formatCurrency(netIncome)}). Beban terbesar: ${topExpense.name} ${formatCurrency(topExpense.amount)} — area paling efektif untuk optimasi.` : `Net margin ${savingsRate}% (${formatCurrency(netIncome)}). Top expense: ${topExpense.name} ${formatCurrency(topExpense.amount)} — best area to optimize.`}
        insights={[
          { label: m.reports.netMargin, value: `${savingsRate}%`, tone: savingsRate >= 20 ? "good" : "warn" },
          { label: m.reports.topExpense, value: topExpense.name, tone: "warn" },
          { label: m.reports.cashChange, value: `${netCash >= 0 ? "+" : ""}${formatCurrency(netCash)}`, tone: netCash >= 0 ? "good" : "warn" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.reports.netIncome} value={formatCurrency(netIncome)} note={m.reports.incomeMinusExpenses} tone="positive" valueTone="positive" icon={IconTrendingUp} />
        <StatCard label={m.reports.netWorth} value={formatCurrency(totalAssets - totalLiabilities)} note={m.reports.assetsMinusLiabilities} tone="neutral" icon={IconScale} />
        <StatCard label={m.reports.netCashChange} value={formatCurrency(netCash)} note={m.reports.cashChangeNote} tone="neutral" valueTone="teal" icon={IconCashBanknote} />
        <StatCard label={m.reports.totalEquity} value={formatCurrency(totalEquity)} note={m.reports.equityNote} tone="neutral" icon={IconChartPie} />
      </section>

      <TabNav tabs={tabs} active={active} onChange={setActive} ariaLabel="Financial reports" />

      {active === "balance-sheet" ? (
        <Card className="p-5">
          <ReportHeading kicker={m.reports.kickerBalanceSheet} title={m.reports.balanceSheet} subtitle={m.reports.asOfDate} badge={m.reports.position} />
          <div className="space-y-6">
            <Rows label={m.reports.assetsLabel} items={balanceSheet.assets} totalLabel={m.common.total} />
            <Rows label={m.reports.liabilitiesLabel} items={balanceSheet.liabilities} totalLabel={m.common.total} />
            <Rows label={m.reports.equityLabel} items={balanceSheet.equity} totalLabel={m.common.total} />
            <div className="rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200">
              <div className="flex items-center justify-between gap-4 text-xs md:text-sm">
                <span className="min-w-0 font-medium text-slate-700">{m.reports.liabilitiesPlusEquity}</span>
                <span className="shrink-0 whitespace-nowrap font-semibold text-slate-900">{formatCurrency(totalLiabilities + totalEquity)}</span>
              </div>
              <p className="mt-1 text-xs font-medium text-emerald-600 md:text-sm">{m.reports.balancedEquation}</p>
            </div>
          </div>
        </Card>
      ) : null}

      {active === "income-statement" ? (
        <Card className="p-5">
          <ReportHeading kicker={m.reports.kickerIncomeStatement} title={m.reports.incomeStatement} subtitle={m.reports.profitLossPeriod} badge={m.reports.pl} />
          <div className="space-y-6">
            <Rows label={m.reports.incomeLabel} items={incomeStatement.income} totalLabel={m.common.total} />
            <Rows label={m.reports.expensesLabel} items={incomeStatement.expenses} totalLabel={m.common.total} />
            <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 ring-1 ring-inset ring-emerald-100">
              <span className="text-xs font-semibold text-emerald-900 md:text-sm">{m.reports.netIncome}</span>
              <span className="text-xs font-bold text-emerald-700 md:text-sm">{formatCurrency(netIncome)}</span>
            </div>
          </div>
        </Card>
      ) : null}

      {active === "equity-changes" ? (
        <Card>
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{m.reports.kickerEquityChanges}</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg">{m.reports.equityChangesTitle}</h2>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.reports.movementsSubtitle}</p>
          </div>
          <TableWrap>
            <Table minWidth="min-w-[760px]">
              <TableHead>
                <tr>
                  <Th>{m.reports.component}</Th><Th align="right">{m.reports.opening}</Th><Th align="right">{m.reports.netIncome}</Th><Th align="right">{m.reports.contribution}</Th><Th align="right">{m.reports.withdrawal}</Th><Th align="right">{m.reports.closing}</Th>
                </tr>
              </TableHead>
              <TableBody>
                {equityChanges.rows.map((row) => (
                  <tr key={row.component} className="hover:bg-slate-50/70">
                    <Td className="font-medium text-slate-900">{row.component}</Td>
                    <Td align="right" className="text-slate-700">{formatCurrency(row.opening)}</Td>
                    <Td align="right" className="text-emerald-700">{row.netIncome ? formatCurrency(row.netIncome) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-slate-700">{row.contribution ? formatCurrency(row.contribution) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-rose-600">{row.withdrawal ? formatCurrency(row.withdrawal) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="font-semibold text-slate-900">{formatCurrency(row.closing)}</Td>
                  </tr>
                ))}
              </TableBody>
              <tfoot className="border-t border-slate-200 bg-slate-50">
                <tr>
                  <Td className="text-xs font-semibold text-slate-900 md:text-sm">{m.reports.totalEquity}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatCurrency(eqTotals.opening)}</Td>
                  <Td align="right" className="text-xs font-semibold text-emerald-700 md:text-sm">{formatCurrency(eqTotals.netIncome)}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatCurrency(eqTotals.contribution)}</Td>
                  <Td align="right" className="text-xs font-semibold text-rose-600 md:text-sm">{formatCurrency(eqTotals.withdrawal)}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatCurrency(eqTotals.closing)}</Td>
                </tr>
              </tfoot>
            </Table>
          </TableWrap>
        </Card>
      ) : null}

      {active === "cash-flow" ? (
        <Card>
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{m.reports.kickerCashFlow}</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg">{m.reports.cashFlowTitle}</h2>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.reports.cashFlowSubtitle}</p>
          </div>
          <div className="grid gap-0 divide-y divide-slate-100 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {[
              { title: locale === "id" ? "Aktivitas operasi" : "Operating activities", items: cashFlow.operating, total: operating },
              { title: locale === "id" ? "Aktivitas investasi" : "Investing activities", items: cashFlow.investing, total: investing },
              { title: locale === "id" ? "Aktivitas pendanaan" : "Financing activities", items: cashFlow.financing, total: financing },
            ].map((block) => (
              <div key={block.title} className="p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{block.title}</p>
                <div className="space-y-2">
                  {block.items.map((r) => (
                    <div key={r.name} className="flex items-center justify-between gap-3 text-xs md:text-sm">
                      <span className="text-slate-600">{r.name}</span>
                      <span className={`whitespace-nowrap font-medium ${r.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{formatCurrency(r.amount)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs md:text-sm">
                  <span className="font-semibold text-slate-900">{m.reports.net}</span>
                  <span className={`font-semibold ${block.total >= 0 ? "text-emerald-700" : "text-rose-600"}`}>{formatCurrency(block.total)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-900 md:text-sm">{m.reports.netIncreaseInCash}</span>
              <span className="text-base font-bold text-teal-700">{formatCurrency(netCash)}</span>
            </div>
          </div>
        </Card>
      ) : null}

      {active === "notes" ? (
        <Card>
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{m.reports.kickerNotes}</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg">{m.reports.financialNotesTitle}</h2>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.reports.financialNotesSubtitle}</p>
          </div>
          <div className="divide-y divide-slate-100">
            {financialNotes.map((note) => (
              <div key={note.no} className="px-5 py-4">
                <div className="flex gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-100 md:text-sm">{note.no}</div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 md:text-sm">{note.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 md:text-sm">{note.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {active === "ai-analysis" ? (
        <Card>
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-sm">{m.reports.aiAnalysis}</p>
                <h2 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg">{m.reports.financialHealthAnalysis}</h2>
                <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.reports.aiSubtitle}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600 md:text-xs">
                {aiLoading ? "..." : ai?.source === "groq" ? "Groq" : ai?.source === "fallback" ? (locale === "id" ? "Otomatis" : "Auto") : ""}
              </span>
            </div>
          </div>
          <div className="space-y-4 p-5">
            <div className="rounded-xl border border-teal-100 bg-teal-50/40 px-4 py-3">
              <p className="text-xs font-semibold text-teal-800 md:text-sm">{m.reports.recommendationLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 md:text-sm">
                {ai?.summary || (aiLoading ? (locale === "id" ? "Menganalisis data keuangan..." : "Analyzing your finances...") :
                  (locale === "id"
                    ? `Pertahankan margin ${savingsRate}% dengan menjaga ${topExpense.name} sebagai fokus kontrol utama. Dengan net cash ${formatCurrency(netCash)} dan posisi ekuitas ${formatCurrency(totalEquity)}, kondisi laporan masih sehat untuk periode ini.`
                    : `Maintain the ${savingsRate}% margin by keeping ${topExpense.name} as the main control focus. With net cash ${formatCurrency(netCash)} and equity ${formatCurrency(totalEquity)}, this period remains in good shape.`))}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {(ai?.insights?.length ? ai.insights : [
                { label: m.reports.netMargin, value: `${savingsRate}%`, tone: (savingsRate >= 20 ? "good" : "warn") as "good" | "warn" },
                { label: m.reports.topExpense, value: topExpense.name, tone: "warn" as "warn" },
                { label: m.reports.cashChange, value: `${netCash >= 0 ? "+" : ""}${formatCurrency(netCash)}`, tone: (netCash >= 0 ? "good" : "warn") as "good" | "warn" },
              ]).map((item, i) => (
                <div key={`${item.label}-${i}`} className="rounded-xl bg-slate-50 p-4 ring-1 ring-inset ring-slate-100">
                  <p className="text-xs font-medium text-slate-500 md:text-sm">{item.label}</p>
                  <p className={`mt-2 text-base font-semibold ${item.tone === "good" ? "text-emerald-700" : item.tone === "warn" ? "text-amber-700" : "text-slate-900"}`}>{item.value}</p>
                  <p className="mt-1 text-xs text-slate-500 md:text-sm">{item.label === m.reports.netMargin ? m.reports.netMarginNote : item.label === m.reports.topExpense ? formatCurrency(topExpense.amount) : m.reports.cashPositionNote2}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : null}

    </AppShell>
  );
}

