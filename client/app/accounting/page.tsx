"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { coaAccounts, journalEntries, ledgerRows, trialBalance } from "@/components/data";
import { formatIDR } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, StatusDot, Button, TabNav } from "@/components/ui";
import { IconCalculator, IconArrowUpRight, IconCircleCheck, IconListTree, IconNotebook, IconBook2, IconScale, IconListNumbers } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";

type TabKey = "coa" | "journals" | "ledger" | "trial-balance";

const typeTone = { Asset: "info", Liability: "warning", Equity: "neutral", Income: "success", Expense: "danger" } as const;

export default function AccountingPage() {
  const { m, locale } = useLocale();
  const [active, setActive] = useState<TabKey>("coa");
  const tabs = [
    { key: "coa" as const, label: m.accounting.chartOfAccounts, meta: `${coaAccounts.length} ${locale === "id" ? "akun" : "accounts"}`, icon: <IconListTree size={16} stroke={1.8} /> },
    { key: "journals" as const, label: m.accounting.journalEntries, meta: m.accounting.recent, icon: <IconNotebook size={16} stroke={1.8} /> },
    { key: "ledger" as const, label: m.accounting.generalLedger, meta: m.accounting.perAccount, icon: <IconBook2 size={16} stroke={1.8} /> },
    { key: "trial-balance" as const, label: m.accounting.trialBalance, meta: m.accounting.validation, icon: <IconScale size={16} stroke={1.8} /> },
  ];
  const totalDebit = trialBalance.reduce((s, r) => s + r.debit, 0);
  const totalCredit = trialBalance.reduce((s, r) => s + r.credit, 0);
  const balanced = totalDebit === totalCredit;
  const diff = Math.abs(totalDebit - totalCredit);

  return (
    <AppShell active="/accounting" title={m.accounting.title} subtitle={m.accounting.subtitle}>
      <AIAdvisor
        summary={balanced
          ? `Buku seimbang (debit = kredit = ${formatIDR(totalDebit)}). ${coaAccounts.length} akun aktif dan ${journalEntries.length / 2} jurnal siap diaudit.`
          : `Buku tidak seimbang â€” selisih ${formatIDR(diff)}. Cek jurnal terakhir sebelum menutup periode.`}
        insights={[
          { label: m.accounting.statusLabel, value: balanced ? m.accounting.balanced : m.accounting.unbalanced, tone: balanced ? "good" : "warn" },
          { label: m.accounting.difference, value: formatIDR(diff), tone: diff === 0 ? "good" : "warn" },
          { label: m.accounting.journalLabel, value: `${journalEntries.length / 2} ${m.accounting.entries}`, tone: "neutral" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.accounting.totalDebit} value={formatIDR(totalDebit)} note={m.accounting.currentPeriod} tone="neutral" icon={IconCalculator} />
        <StatCard label={m.accounting.totalCredit} value={formatIDR(totalCredit)} note={m.accounting.currentPeriod} tone="neutral" icon={IconArrowUpRight} />
        <StatCard label={m.accounting.balanceStatus} value={balanced ? m.accounting.balanced : m.accounting.unbalanced} note={m.accounting.debitEqualsCredit} tone={balanced ? "positive" : "negative"} valueTone={balanced ? "positive" : "negative"} icon={IconCircleCheck} />
        <StatCard label={m.accounting.coaAccounts} value={String(coaAccounts.length)} note={m.accounting.activeLedgerAccounts} tone="neutral" icon={IconListNumbers} />
      </section>

      <TabNav tabs={tabs} active={active} onChange={setActive} ariaLabel="Accounting sections" />

      {active === "coa" ? (
        <Card>
          <CardHeader title={m.accounting.chartOfAccounts} subtitle={m.accounting.coaSubtitle} action={<Button variant="primary">{m.accounting.addAccount}</Button>} />
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.accounting.code}</Th><Th>{m.accounting.accountName}</Th><Th>{m.common.type}</Th><Th>{m.accounting.normal}</Th><Th align="right">{m.common.balance}</Th><Th>{m.common.status}</Th></tr></TableHead>
              <TableBody>
                {coaAccounts.map((a) => (
                  <tr key={a.code} className="hover:bg-slate-50/70">
                    <Td className="whitespace-nowrap font-mono text-xs text-slate-500 md:text-sm">{a.code}</Td>
                    <Td className="font-medium text-slate-900">{a.name}</Td>
                    <Td><Badge tone={typeTone[a.type as keyof typeof typeTone] ?? "neutral"}>{a.type}</Badge></Td>
                    <Td className="text-slate-600">{a.normal}</Td>
                    <Td align="right" className="font-medium text-slate-900">{formatIDR(a.balance)}</Td>
                    <Td><StatusDot label={a.status} /></Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-slate-500 md:text-sm">
            <p>{m.accounting.showingAccounts.replace("{count}", String(coaAccounts.length))}</p><p>{m.accounting.groupedByType}</p>
          </div>
        </Card>
      ) : null}

      {active === "journals" ? (
        <Card>
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.accounting.journalEntries}</h2>
                <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.accounting.recentPostedLines}</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600"><option>{m.accounting.december2026}</option><option>{m.accounting.november2026}</option></select>
                <Button>{m.accounting.manualJournal}</Button>
              </div>
            </div>
          </div>
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.accounting.ref}</Th><Th>{m.common.account}</Th><Th align="right">{m.accounting.debit}</Th><Th align="right">{m.accounting.credit}</Th></tr></TableHead>
              <TableBody>
                {journalEntries.map((j, i) => (
                  <tr key={`${j.id}-${i}`} className="hover:bg-slate-50/70">
                    <Td>
                      <p className="font-mono text-xs text-slate-500 md:text-sm">{j.id}</p>
                      <p className="mt-0.5 text-xs text-slate-400 md:text-sm">{j.date}</p>
                    </Td>
                    <Td>
                      <p className="font-medium text-slate-900">{j.account}</p>
                      <p className="mt-0.5 text-xs text-slate-400 md:text-sm">{j.description}</p>
                    </Td>
                    <Td align="right" className="text-slate-700">{j.debit ? formatIDR(j.debit) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-slate-700">{j.credit ? formatIDR(j.credit) : <span className="text-slate-300">-</span>}</Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>
      ) : null}

      {active === "ledger" ? (
        <Card>
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.accounting.generalLedger}</h2>
                <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.accounting.accountMovements}</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600"><option>{m.accounting.bankBca}</option><option>{m.accounting.cashAccount}</option><option>{m.accounting.salaryIncome}</option></select>
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600"><option>December 2026</option><option>November 2026</option></select>
              </div>
            </div>
          </div>
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.common.date}</Th><Th>{m.common.description}</Th><Th align="right">{m.accounting.debit}</Th><Th align="right">{m.accounting.credit}</Th><Th align="right">{m.common.balance}</Th></tr></TableHead>
              <TableBody>
                {ledgerRows.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50/70">
                    <Td className="whitespace-nowrap text-slate-600">{r.date}</Td>
                    <Td><p className="font-medium text-slate-900">{r.description}</p><p className="mt-0.5 text-xs text-slate-400 md:text-sm">{r.ref}</p></Td>
                    <Td align="right" className="text-slate-700">{r.debit ? formatIDR(r.debit) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-slate-700">{r.credit ? formatIDR(r.credit) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="font-medium text-slate-900">{formatIDR(r.balance)}</Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-slate-500 md:text-sm">
            <p>{m.accounting.openingBalance}: {formatIDR(10000000)}</p><p>{m.accounting.closingBalance}: {formatIDR(16500000)}</p>
          </div>
        </Card>
      ) : null}

      {active === "trial-balance" ? (
        <Card>
          <CardHeader
            title={m.accounting.trialBalance}
            subtitle={m.accounting.trialBalanceSubtitle}
            action={<span className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-100 md:text-sm">{m.accounting.balanced}</span>}
          />
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.common.account}</Th><Th align="right">{m.accounting.debit}</Th><Th align="right">{m.accounting.credit}</Th></tr></TableHead>
              <TableBody>
                {trialBalance.map((r) => (
                  <tr key={r.account} className="hover:bg-slate-50/70">
                    <Td className="text-slate-800">{r.account}</Td>
                    <Td align="right" className="text-slate-700">{r.debit ? formatIDR(r.debit) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-slate-700">{r.credit ? formatIDR(r.credit) : <span className="text-slate-300">-</span>}</Td>
                  </tr>
                ))}
              </TableBody>
              <tfoot className="border-t border-slate-200 bg-slate-50">
                <tr>
                  <Td className="text-xs font-semibold text-slate-900 md:text-sm">{m.common.total}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatIDR(totalDebit)}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatIDR(totalCredit)}</Td>
                </tr>
              </tfoot>
            </Table>
          </TableWrap>
        </Card>
      ) : null}
    </AppShell>
  );
}

