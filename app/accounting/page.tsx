"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { useAppData, useFinance } from "@/lib/finance";
import { formatCurrency } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, Button, TabNav } from "@/components/ui";
import { IconCalculator, IconArrowUpRight, IconCircleCheck, IconListTree, IconNotebook, IconBook2, IconScale, IconListNumbers } from "@tabler/icons-react";
import { ManualJournalModal, ConfirmDeleteModal, TransactionFormModal, CoaFormModal } from "@/components/FormModals";
import { api } from "@/lib/api";
import type { TransactionRow } from "@/lib/data-context";
import { useLocale } from "@/lib/i18n";

type TabKey = "coa" | "journals" | "ledger" | "trial-balance";

const typeTone: Record<string, "info" | "warning" | "neutral" | "success" | "danger"> = {
  ASSET: "info", LIABILITY: "warning", EQUITY: "neutral", INCOME: "success", EXPENSE: "danger",
  Asset: "info", Liability: "warning", Equity: "neutral", Income: "success", Expense: "danger",
};

export default function AccountingPage() {
  const { m, locale } = useLocale();
  const { refresh } = useAppData();
  const { accounts, transactions, coaAccounts, journalEntries, ledgerRows, trialBalance, accountBalance } = useFinance();
  const [active, setActive] = useState<TabKey>("coa");
  const [ledgerAccount, setLedgerAccount] = useState("BCA");
  const [coaOpen, setCoaOpen] = useState(false);
  const [editingCoa, setEditingCoa] = useState<any | null>(null);
  const [deletingCoa, setDeletingCoa] = useState<any | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<TransactionRow | null>(null);
  const [deletingTx, setDeletingTx] = useState<TransactionRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function confirmDeleteCoa() {
    if (!deletingCoa?.id) return;
    try { setBusy(true); setErr(null); await api.del(`/coa/${deletingCoa.id}`); await refresh(); setDeletingCoa(null); }
    catch (e) { setErr(e instanceof Error ? e.message : "Failed to delete COA account"); }
    finally { setBusy(false); }
  }
  async function confirmDeleteTx() {
    if (!deletingTx) return;
    try { setBusy(true); setErr(null); await api.del(`/transactions/${deletingTx.id}`); await refresh(); setDeletingTx(null); }
    catch (e) { setErr(e instanceof Error ? e.message : "Failed to delete entry"); }
    finally { setBusy(false); }
  }

  const tabs = [
    { key: "coa" as const, label: m.accounting.chartOfAccounts, meta: `${coaAccounts.length} ${locale === "id" ? "akun" : "accounts"}`, icon: <IconListTree size={16} stroke={1.8} /> },
    { key: "journals" as const, label: m.accounting.journalEntries, meta: m.accounting.recent, icon: <IconNotebook size={16} stroke={1.8} /> },
    { key: "ledger" as const, label: m.accounting.generalLedger, meta: m.accounting.perAccount, icon: <IconBook2 size={16} stroke={1.8} /> },
    { key: "trial-balance" as const, label: m.accounting.trialBalance, meta: m.accounting.validation, icon: <IconScale size={16} stroke={1.8} /> },
  ];
  const totalDebit = trialBalance.reduce((s, r) => s + r.debit, 0);
  const totalCredit = trialBalance.reduce((s, r) => s + r.credit, 0);
  const diff = Math.abs(totalDebit - totalCredit);
  const balanced = diff < 0.01;

  return (
    <AppShell active="/accounting" title={m.accounting.title} subtitle={m.accounting.subtitle}>
      <AIAdvisor context="accounting"
        summary={balanced
          ? `Buku seimbang (debit = kredit = ${formatCurrency(totalDebit)}). ${coaAccounts.length} akun COA dan ${Math.floor(journalEntries.length / 2)} jurnal.`
          : `Buku tidak seimbang — selisih ${formatCurrency(diff)}. Cek jurnal terakhir.`}
        insights={[
          { label: m.accounting.statusLabel, value: balanced ? m.accounting.balanced : m.accounting.unbalanced, tone: balanced ? "good" : "warn" },
          { label: m.accounting.difference, value: formatCurrency(diff), tone: diff === 0 ? "good" : "warn" },
          { label: m.accounting.journalLabel, value: `${Math.floor(journalEntries.length / 2)} ${m.accounting.entries}`, tone: "neutral" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.accounting.totalDebit} value={formatCurrency(totalDebit)} note={m.accounting.currentPeriod} tone="neutral" icon={IconCalculator} />
        <StatCard label={m.accounting.totalCredit} value={formatCurrency(totalCredit)} note={m.accounting.currentPeriod} tone="neutral" icon={IconArrowUpRight} />
        <StatCard label={m.accounting.balanceStatus} value={balanced ? m.accounting.balanced : m.accounting.unbalanced} note={balanced ? m.accounting.debitEqualsCredit : `${m.accounting.difference}: ${formatCurrency(diff)}`} tone={balanced ? "positive" : "negative"} valueTone={balanced ? "positive" : "negative"} icon={IconCircleCheck} />
        <StatCard label={m.accounting.coaAccounts} value={String(coaAccounts.length)} note={m.accounting.activeLedgerAccounts} tone="neutral" icon={IconListNumbers} />
      </section>

      {err ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</div> : null}

      <TabNav tabs={tabs} active={active} onChange={setActive} ariaLabel="Accounting sections" />

      {active === "coa" ? (
        <Card>
          <CardHeader
            title={m.accounting.chartOfAccounts}
            subtitle={locale === "id" ? "Master akun COA (kode, tipe, saldo normal). Akun kas/bank dikelola di menu Accounts." : "COA master accounts (code, type, normal balance). Cash/bank accounts are managed in Accounts."}
            action={<Button variant="primary" onClick={() => { setEditingCoa(null); setCoaOpen(true); }}>{locale === "id" ? "+ Tambah akun COA" : "+ Add COA account"}</Button>}
          />
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.accounting.code}</Th><Th>{m.accounting.accountName}</Th><Th>{m.common.type}</Th><Th>{m.accounting.normal}</Th><Th align="right">{m.common.balance}</Th><Th align="right">{m.common.actions}</Th></tr></TableHead>
              <TableBody>
                {coaAccounts.map((a: any) => {
                  const canEdit = a.source === "coa";
                  return (
                  <tr key={a.id || a.code} className="hover:bg-slate-50/70">
                    <Td className="whitespace-nowrap font-mono text-xs text-slate-500 md:text-sm">{a.code}</Td>
                    <Td className="font-medium text-slate-900">{a.name}</Td>
                    <Td><Badge tone={typeTone[a.type] ?? "neutral"}>{a.type}</Badge></Td>
                    <Td className="text-slate-600">{a.normal || a.normalBalance}</Td>
                    <Td align="right" className="font-medium text-slate-900">{formatCurrency(a.balance)}</Td>
                    <Td align="right">
                      {canEdit ? (
                        <div className="inline-flex items-center gap-2">
                          <button type="button" onClick={() => { setEditingCoa(a); setCoaOpen(true); }} className="text-xs font-medium text-teal-700 hover:text-teal-800">{m.common.edit}</button>
                          <button type="button" onClick={() => setDeletingCoa(a)} className="text-xs font-medium text-rose-600 hover:text-rose-700">{m.common.delete}</button>
                        </div>
                      ) : <span className="text-xs text-slate-400">-</span>}
                    </Td>
                  </tr>
                  );
                })}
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
                <Button onClick={() => setJournalOpen(true)}>{m.accounting.manualJournal}</Button>
              </div>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {Array.from(new Set(journalEntries.map((j: any) => j.id))).map((id) => {
              const lines = journalEntries.filter((j: any) => j.id === id);
              const first = lines[0];
              const debitLine = lines.find((l: any) => l.debit > 0);
              const creditLine = lines.find((l: any) => l.credit > 0);
              const amount = debitLine?.debit ?? creditLine?.credit ?? 0;
              return (
                <div key={String(id)} className="px-5 py-3 hover:bg-slate-50/60">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-mono text-xs text-slate-400 md:text-sm">{first.id}</span>
                        <span className="text-xs text-slate-300">Â·</span>
                        <span className="text-xs text-slate-500 md:text-sm">{first.date}</span>
                        <span className="hidden text-xs text-slate-300 sm:inline">Â·</span>
                        <span className="min-w-0 truncate text-xs font-medium text-slate-900 md:text-sm">{first.description}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs md:text-sm">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-rose-50 px-2 py-0.5 ring-1 ring-inset ring-rose-100">
                          <span className="font-semibold text-rose-600">{m.accounting.credit}</span>
                          <span className="font-medium text-rose-800">{creditLine?.account ?? "-"}</span>
                          <span className="tabular-nums text-rose-700">{formatCurrency(creditLine?.credit ?? amount)}</span>
                        </span>
                        <span className="text-slate-400">→</span>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-0.5 ring-1 ring-inset ring-emerald-100">
                          <span className="font-semibold text-emerald-600">{m.accounting.debit}</span>
                          <span className="font-medium text-emerald-800">{debitLine?.account ?? "-"}</span>
                          <span className="tabular-nums text-emerald-700">{formatCurrency(debitLine?.debit ?? amount)}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" onClick={() => { const tx = transactions.find((t) => t.id === id) ?? null; setEditingTx(tx); }} className="text-xs font-medium text-teal-700 hover:text-teal-800">{m.common.edit}</button>
                        <button type="button" onClick={() => { const tx = transactions.find((t) => t.id === id) ?? null; setDeletingTx(tx); }} className="text-xs font-medium text-rose-600 hover:text-rose-700">{m.common.delete}</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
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
                <select value={ledgerAccount} onChange={(e) => setLedgerAccount(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600">
                  {accounts.length === 0 ? <option value="BCA">BCA</option> : accounts.map((a) => <option key={a.id} value={a.name}>{a.name} ({formatCurrency(a.balance)})</option>)}
                </select>
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-600"><option>{m.accounting.december2026}</option><option>{m.accounting.november2026}</option></select>
              </div>
            </div>
          </div>
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.common.date}</Th><Th>{m.common.description}</Th><Th align="right">{m.accounting.debit}</Th><Th align="right">{m.accounting.credit}</Th><Th align="right">{m.common.balance}</Th></tr></TableHead>
              <TableBody>
                {transactions.filter((t: any) => t.account === ledgerAccount || t.toAccount === ledgerAccount).map((t: any, i: number) => (
                  <tr key={t.id || i} className="hover:bg-slate-50/70">
                    <Td className="whitespace-nowrap text-slate-600">{t.date}</Td>
                    <Td><p className="font-medium text-slate-900">{t.description}</p><p className="mt-0.5 text-xs text-slate-400 md:text-sm">{t.ref || t.id}</p></Td>
                    <Td align="right" className="text-slate-700">{(t.account === ledgerAccount && t.amount > 0) || t.toAccount === ledgerAccount ? formatCurrency(Math.abs(t.amount)) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-slate-700">{t.account === ledgerAccount && t.amount < 0 ? formatCurrency(Math.abs(t.amount)) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="font-medium text-slate-900">{formatCurrency(accountBalance(ledgerAccount))}</Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-slate-500 md:text-sm">
            <p>{m.accounting.openingBalance}: -</p><p>{m.accounting.closingBalance}: {formatCurrency(accountBalance(ledgerAccount))}</p>
          </div>
        </Card>
      ) : null}

      {active === "trial-balance" ? (
        <Card>
          <CardHeader
            title={m.accounting.trialBalance}
            subtitle={m.accounting.trialBalanceSubtitle}
            action={<Badge tone={balanced ? "success" : "danger"}>{balanced ? m.accounting.balanced : m.accounting.unbalanced}</Badge>}
          />
          <TableWrap>
            <Table minWidth="min-w-[680px]">
              <TableHead><tr><Th>{m.common.account}</Th><Th align="right">{m.accounting.debit}</Th><Th align="right">{m.accounting.credit}</Th></tr></TableHead>
              <TableBody>
                {trialBalance.map((r: any) => (
                  <tr key={r.account} className="hover:bg-slate-50/70">
                    <Td className="text-slate-800">{r.account}</Td>
                    <Td align="right" className="text-slate-700">{r.debit ? formatCurrency(r.debit) : <span className="text-slate-300">-</span>}</Td>
                    <Td align="right" className="text-slate-700">{r.credit ? formatCurrency(r.credit) : <span className="text-slate-300">-</span>}</Td>
                  </tr>
                ))}
              </TableBody>
              <tfoot className="border-t border-slate-200 bg-slate-50">
                <tr>
                  <Td className="text-xs font-semibold text-slate-900 md:text-sm">{m.common.total}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatCurrency(totalDebit)}</Td>
                  <Td align="right" className="text-xs font-semibold text-slate-900 md:text-sm">{formatCurrency(totalCredit)}</Td>
                </tr>
              </tfoot>
            </Table>
          </TableWrap>
        </Card>
      ) : null}
      <CoaFormModal open={coaOpen} onClose={() => { setCoaOpen(false); setEditingCoa(null); }} account={editingCoa} existingCodes={coaAccounts.map((c: any) => String(c.code))} />
      <ManualJournalModal open={journalOpen} onClose={() => setJournalOpen(false)} />
      <TransactionFormModal open={!!editingTx} onClose={() => setEditingTx(null)} transaction={editingTx} />
      <ConfirmDeleteModal open={!!deletingCoa} onClose={() => setDeletingCoa(null)} onConfirm={confirmDeleteCoa} saving={busy} title="Delete COA account" description={deletingCoa ? `Delete "${deletingCoa.code} - ${deletingCoa.name}"?` : undefined} />
      <ConfirmDeleteModal open={!!deletingTx} onClose={() => setDeletingTx(null)} onConfirm={confirmDeleteTx} saving={busy} title="Delete journal entry" description={deletingTx ? `Delete "${deletingTx.description}"?` : undefined} />
    </AppShell>
  );
}
