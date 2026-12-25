"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { coaAccounts, journalEntries, ledgerRows, trialBalance } from "@/components/data";
import { formatIDR } from "@/components/format";
import { IconCalculator, IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";

const typeBadge: Record<string, string> = {
  Asset: "bg-sky-50 text-sky-700",
  Liability: "bg-amber-50 text-amber-700",
  Equity: "bg-violet-50 text-violet-700",
  Income: "bg-emerald-50 text-emerald-700",
  Expense: "bg-rose-50 text-rose-700",
};

type TabKey = "coa" | "journals" | "ledger" | "trial-balance";

const tabs: { key: TabKey; label: string; meta: string }[] = [
  { key: "coa", label: "Chart of Accounts", meta: "14 accounts" },
  { key: "journals", label: "Journal Entries", meta: "Recent" },
  { key: "ledger", label: "General Ledger", meta: "Per account" },
  { key: "trial-balance", label: "Trial Balance", meta: "Validation" },
];

export default function AccountingPage() {
  const [active, setActive] = useState<TabKey>("coa");
  const totalDebit = trialBalance.reduce((s, r) => s + r.debit, 0);
  const totalCredit = trialBalance.reduce((s, r) => s + r.credit, 0);

  return (
    <AppShell active="/accounting" title="Accounting" subtitle="Chart of accounts, journals, ledger, and trial balance">
      <section className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3">
        <StatCard label="Total debit" value={formatIDR(totalDebit)} note="Current period" tone="neutral" icon={IconCalculator} />
        <StatCard label="Total credit" value={formatIDR(totalCredit)} note="Current period" tone="neutral" icon={IconArrowUpRight} />
        <StatCard label="Balance status" value="Balanced" note="Debit = Credit" tone="positive" valueTone="positive" icon={IconCircleCheck} />
      </section>

      <div className="sticky top-0 z-10 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-sm backdrop-blur">
        <nav className="flex gap-1 overflow-x-auto" aria-label="Accounting sections">
          {tabs.map((tab) => {
            const isActive = active === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={`flex min-w-max items-center gap-2 rounded-xl px-4 py-2.5 text-xs md:text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span>{tab.label}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs md:text-sm font-semibold ${isActive ? "bg-teal-100 text-teal-700" : "bg-slate-100 text-slate-500"}`}>
                  {tab.meta}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {active === "coa" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Chart of Accounts</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Account structure used for double-entry bookkeeping</p>
            </div>
            <button className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-teal-800">+ Add account</button>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[680px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Code</th>
                  <th className="px-5 py-3 font-semibold">Account name</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Normal</th>
                  <th className="px-5 py-3 text-right font-semibold">Balance</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {coaAccounts.map((a) => (
                  <tr key={a.code} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs md:text-sm text-slate-500">{a.code}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-900">{a.name}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs md:text-sm font-medium ${typeBadge[a.type] || "bg-slate-100 text-slate-600"}`}>{a.type}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{a.normal}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-slate-900">{formatIDR(a.balance)}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs md:text-sm text-slate-500">
            <p>Showing {coaAccounts.length} accounts</p>
            <p>Grouped by account type</p>
          </div>
        </section>
      ) : null}

      {active === "journals" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold sm:text-lg text-slate-900">Journal entries</h2>
                <p className="mt-1 text-xs md:text-sm text-slate-500">Recent posted journal lines (placeholder)</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
                  <option>December 2026</option>
                  <option>November 2026</option>
                </select>
                <button className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50">+ Manual journal</button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[680px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Ref</th>
                  <th className="px-5 py-3 font-semibold">Account</th>
                  <th className="px-5 py-3 text-right font-semibold">Debit</th>
                  <th className="px-5 py-3 text-right font-semibold">Credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {journalEntries.map((j, i) => (
                  <tr key={`${j.id}-${i}`} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-mono text-xs md:text-sm text-slate-500">{j.id}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-slate-400">{j.date}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">{j.account}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-slate-400">{j.description}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{j.debit ? formatIDR(j.debit) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{j.credit ? formatIDR(j.credit) : <span className="text-slate-300">-</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {active === "ledger" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold sm:text-lg text-slate-900">General ledger</h2>
                <p className="mt-1 text-xs md:text-sm text-slate-500">Account movements and running balance</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
                  <option>Bank - BCA (1002)</option>
                  <option>Cash (1001)</option>
                  <option>Salary Income (4001)</option>
                </select>
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
                  <option>December 2026</option>
                  <option>November 2026</option>
                </select>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[680px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Description</th>
                  <th className="px-5 py-3 text-right font-semibold">Debit</th>
                  <th className="px-5 py-3 text-right font-semibold">Credit</th>
                  <th className="px-5 py-3 text-right font-semibold">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ledgerRows.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{r.date}</td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">{r.description}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-slate-400">{r.ref}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{r.debit ? formatIDR(r.debit) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{r.credit ? formatIDR(r.credit) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-slate-900">{formatIDR(r.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs md:text-sm text-slate-500">
            <p>Opening balance: {formatIDR(10000000)}</p>
            <p>Closing balance: {formatIDR(16500000)}</p>
          </div>
        </section>
      ) : null}

      {active === "trial-balance" ? (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Trial balance</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Balance validation for the selected period</p>
            </div>
            <span className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs md:text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-100">Balanced</span>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[680px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Account</th>
                  <th className="px-5 py-3 text-right font-semibold">Debit</th>
                  <th className="px-5 py-3 text-right font-semibold">Credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {trialBalance.map((r) => (
                  <tr key={r.account} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 text-slate-800">{r.account}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{r.debit ? formatIDR(r.debit) : <span className="text-slate-300">-</span>}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-700">{r.credit ? formatIDR(r.credit) : <span className="text-slate-300">-</span>}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-slate-200 bg-slate-50">
                <tr>
                  <td className="px-5 py-3.5 text-xs md:text-sm font-semibold text-slate-900">Total</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-slate-900">{formatIDR(totalDebit)}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs md:text-sm font-semibold text-slate-900">{formatIDR(totalCredit)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      ) : null}
    </AppShell>
  );
}




