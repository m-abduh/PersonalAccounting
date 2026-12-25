"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { incomeStatement, balanceSheet, cashFlow, equityChanges, financialNotes, reportList } from "@/components/data";
import { formatIDR } from "@/components/format";
import { AIInsightCard, AIFinding } from "@/components/AIInsightCard";
import { IconTrendingUp, IconScale, IconCashBanknote, IconBrain } from "@tabler/icons-react";

type ReportKey = "balance-sheet" | "income-statement" | "equity-changes" | "cash-flow" | "notes" | "ai-analysis";

function sum(items: { amount: number }[]) {
  return items.reduce((s, i) => s + i.amount, 0);
}

function Rows({ items, label }: { items: { name: string; amount: number }[]; label: string }) {
  const total = sum(items);
  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <div className="space-y-1">
        {items.map((r) => (
          <div key={r.name} className="flex items-center justify-between gap-4 py-2 text-xs md:text-sm">
            <span className="min-w-0 pr-2 text-slate-600">{r.name}</span>
            <span className="shrink-0 whitespace-nowrap font-medium text-slate-800">{formatIDR(r.amount)}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-4 border-t border-slate-100 pt-3 text-xs md:text-sm">
        <span className="min-w-0 font-semibold text-slate-900">Total {label}</span>
        <span className="shrink-0 whitespace-nowrap font-semibold text-slate-900">{formatIDR(total)}</span>
      </div>
    </div>
  );
}

export default function ReportsPage() {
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
    (acc, r) => ({
      opening: acc.opening + r.opening,
      netIncome: acc.netIncome + r.netIncome,
      contribution: acc.contribution + r.contribution,
      withdrawal: acc.withdrawal + r.withdrawal,
      closing: acc.closing + r.closing,
    }),
    { opening: 0, netIncome: 0, contribution: 0, withdrawal: 0, closing: 0 }
  );

  return (
    <AppShell active="/reports" title="Reports" subtitle="Financial statements and analysis">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.14em] text-slate-400">Reporting period</p>
          <p className="mt-1 text-xs md:text-sm text-slate-600">December 1 - December 21, 2026 (placeholder)</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-700 shadow-sm">
            <option>December 2026</option>
            <option>November 2026</option>
            <option>Q4 2026</option>
          </select>
          <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50">Export</button>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        <StatCard label="Net income" value={formatIDR(netIncome)} note="Income - Expenses" tone="positive" valueTone="positive" icon={IconTrendingUp} />
        <StatCard label="Net worth" value={formatIDR(totalAssets - totalLiabilities)} note="Assets - Liabilities" tone="neutral" valueTone="default" icon={IconScale} />
        <StatCard label="Net cash change" value={formatIDR(netCash)} note="Operating + Investing + Financing" tone="neutral" valueTone="teal" icon={IconCashBanknote} />
      </section>

      <div className="sticky top-0 z-10 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-sm backdrop-blur">
        <nav className="flex gap-1 overflow-x-auto" aria-label="Financial reports">
          {reportList.map((report) => {
            const isActive = active === report.key;
            return (
              <button
                key={report.key}
                type="button"
                onClick={() => setActive(report.key as ReportKey)}
                className={`min-w-max rounded-xl px-4 py-2.5 text-xs md:text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {report.key === "ai-analysis" ? (
                  <>
                    <IconBrain size={14} stroke={1.8} className="mr-1.5" />
                    {report.name}
                  </>
                ) : (
                  report.name
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {active === "balance-sheet" ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Laporan Posisi Keuangan</p>
              <h2 className="mt-1 text-base font-semibold sm:text-lg text-slate-900">Balance Sheet</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">As of December 21, 2026</p>
            </div>
            <span className="inline-flex w-fit rounded-lg bg-slate-100 px-2.5 py-1 text-xs md:text-sm font-medium text-slate-600">Position</span>
          </div>
          <div className="space-y-6">
            <Rows label="Assets" items={balanceSheet.assets} />
            <Rows label="Liabilities" items={balanceSheet.liabilities} />
            <Rows label="Equity" items={balanceSheet.equity} />
            <div className="rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200">
              <div className="flex items-center justify-between gap-4 text-xs md:text-sm">
                <span className="min-w-0 font-medium text-slate-700">Liabilities + Equity</span>
                <span className="shrink-0 whitespace-nowrap font-semibold text-slate-900">{formatIDR(totalLiabilities + totalEquity)}</span>
              </div>
              <p className="mt-1 text-xs md:text-sm font-medium text-emerald-600">Balanced: Assets = Liabilities + Equity</p>
            </div>
          </div>
        </section>
      ) : null}

      {active === "income-statement" ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Laporan Laba Rugi dan Penghasilan Komprehensif Lain</p>
              <h2 className="mt-1 text-base font-semibold sm:text-lg text-slate-900">Income Statement</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Profit &amp; loss for the period</p>
            </div>
            <span className="inline-flex w-fit rounded-lg bg-slate-100 px-2.5 py-1 text-xs md:text-sm font-medium text-slate-600">P&amp;L</span>
          </div>
          <div className="space-y-6">
            <Rows label="Income" items={incomeStatement.income} />
            <Rows label="Expenses" items={incomeStatement.expenses} />
            <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 ring-1 ring-inset ring-emerald-100">
              <span className="text-xs md:text-sm font-semibold text-emerald-900">Net income</span>
              <span className="text-xs md:text-sm font-bold text-emerald-700">{formatIDR(netIncome)}</span>
            </div>
          </div>
        </section>
      ) : null}

      {active === "equity-changes" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Laporan Perubahan Ekuitas</p>
            <h2 className="mt-1 text-base font-semibold sm:text-lg text-slate-900">Equity Changes</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Movements in equity for December 1 - December 21, 2026</p>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[760px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Component</th>
                  <th className="px-5 py-3 text-right font-semibold">Opening</th>
                  <th className="px-5 py-3 text-right font-semibold">Net Income</th>
                  <th className="px-5 py-3 text-right font-semibold">Contribution</th>
                  <th className="px-5 py-3 text-right font-semibold">Withdrawal</th>
                  <th className="px-5 py-3 text-right font-semibold">Closing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {equityChanges.rows.map((row) => (
                  <tr key={row.component} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-slate-900">{row.component}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{formatIDR(row.opening)}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-emerald-700">{row.netIncome ? formatIDR(row.netIncome) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{row.contribution ? formatIDR(row.contribution) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-rose-600">{row.withdrawal ? formatIDR(row.withdrawal) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-slate-900">{formatIDR(row.closing)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-slate-200 bg-slate-50">
                <tr>
                  <td className="px-5 py-3.5 text-xs md:text-sm font-semibold text-slate-900">Total Equity</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-slate-900">{formatIDR(eqTotals.opening)}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-emerald-700">{formatIDR(eqTotals.netIncome)}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-slate-900">{formatIDR(eqTotals.contribution)}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-rose-600">{formatIDR(eqTotals.withdrawal)}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-slate-900">{formatIDR(eqTotals.closing)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      ) : null}

      {active === "cash-flow" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Laporan Arus Kas</p>
            <h2 className="mt-1 text-base font-semibold sm:text-lg text-slate-900">Cash Flow</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Cash movement by activity (placeholder)</p>
          </div>
          <div className="grid gap-0 divide-y divide-slate-100 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {[
              { title: "Operating activities", items: cashFlow.operating, total: operating },
              { title: "Investing activities", items: cashFlow.investing, total: investing },
              { title: "Financing activities", items: cashFlow.financing, total: financing },
            ].map((block) => (
              <div key={block.title} className="p-5">
                <p className="mb-3 text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">{block.title}</p>
                <div className="space-y-2">
                  {block.items.map((r) => (
                    <div key={r.name} className="flex items-center justify-between gap-3 text-xs md:text-sm">
                      <span className="text-slate-600">{r.name}</span>
                      <span className={`whitespace-nowrap font-medium ${r.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{formatIDR(r.amount)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs md:text-sm">
                  <span className="font-semibold text-slate-900">Net</span>
                  <span className={`font-semibold ${block.total >= 0 ? "text-emerald-700" : "text-rose-600"}`}>{formatIDR(block.total)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm font-semibold text-slate-900">Net increase in cash</span>
              <span className="text-base font-bold text-teal-700">{formatIDR(netCash)}</span>
            </div>
          </div>
        </section>
      ) : null}

      {active === "notes" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Catatan atas Laporan Keuangan</p>
            <h2 className="mt-1 text-base font-semibold sm:text-lg text-slate-900">Financial Notes</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Assumptions and disclosures supporting the financial statements (placeholder)</p>
          </div>
          <div className="divide-y divide-slate-100">
            {financialNotes.map((note) => (
              <div key={note.no} className="px-5 py-4">
                <div className="flex gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-xs md:text-sm font-semibold text-teal-700 ring-1 ring-inset ring-teal-100">
                    {note.no}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm font-semibold text-slate-900">{note.title}</p>
                    <p className="mt-1.5 text-xs md:text-sm leading-relaxed text-slate-600">{note.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {active === "ai-analysis" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Analisis AI</p>
              <h2 className="mt-1 text-base font-semibold sm:text-lg text-slate-900">Laporan Keuangan AI</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Temuan dan rekomendasi dari analisis transaksi Anda</p>
            </div>
          </div>
          <div className="p-5 space-y-6">
            <AIInsightCard title="Skor kesehatan keuangan">
              <AIFinding title="Skor 72/100" body="Keuangan Anda cukup sehat namun ada ruang perbaikan pada pengeluaran konsumtif." />
            </AIInsightCard>
            <AIInsightCard title="Ringkasan bulan ini">
              <AIFinding title="Ringkasan transaksi" body="Pemasukan Rp 10.500.000, pengeluaran Rp 7.200.000, sisa Rp 3.300.000. Transfer pinjaman sebesar Rp 1.500.000 telah dilakukan." />
            </AIInsightCard>
            <AIInsightCard title="Temuan">
              <AIFinding
                title="Pengeluaran Entertainment melebihi anggaran"
                body="Melebihi anggaran sebesar Rp 50.000. Kurangi pengeluaran hiburan bulan depan hingga Rp 450.000. Bukti: TRX-0112 Movie & snacks (Rp 150.000, 10 Desember 2026)."
                amount="Rp 50.000"
              />
            </AIInsightCard>
            <AIInsightCard title="Perkiraan bulan depan">
              <AIFinding title="Estimasi sisa uang" body="Estimasi sisa uang akhir bulan: Rp 3.000.000, assuming tidak ada pengeluaran besar tambahan." />
            </AIInsightCard>
          </div>
        </section>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">Financial report set</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">Standard reports included in this workspace</p>
        </div>
        <div className="grid gap-px bg-slate-100 sm:grid-cols-2 xl:grid-cols-5">
          {reportList.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setActive(r.key as ReportKey)}
              className={`bg-white p-5 text-left transition hover:bg-slate-50 ${active === r.key ? "ring-1 ring-inset ring-teal-100 bg-teal-50/30" : ""}`}
            >
              <p className="text-xs md:text-sm font-semibold text-slate-900">{r.name}</p>
              <p className="mt-1 text-xs md:text-sm font-medium text-teal-700">{r.fullName}</p>
              <p className="mt-2 text-xs md:text-sm leading-relaxed text-slate-500">{r.description}</p>
            </button>
          ))}
        </div>
      </section>
    </AppShell>
  );
}



