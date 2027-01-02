"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { AccountDistributionChart } from "@/components/Charts";
import { useAppData, useFinance } from "@/lib/finance";
import { formatCurrency } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Button, StatusDot } from "@/components/ui";
import { IconBuildingBank, IconWallet, IconTrendingUp, IconCashBanknote } from "@tabler/icons-react";
import { AccountFormModal, ConfirmDeleteModal } from "@/components/FormModals";
import { api } from "@/lib/api";
import type { AccountRow } from "@/lib/data-context";
import { useLocale } from "@/lib/i18n";

export default function AccountsPage() {
  const { m } = useLocale();
  const { refresh } = useAppData();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AccountRow | null>(null);
  const [deleting, setDeleting] = useState<AccountRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { accounts, accountBalance, totalCashBank } = useFinance();
  const total = totalCashBank();
  const balances = accounts.map((a) => ({ ...a, balance: accountBalance(a.name) }));
  const largest = balances.reduce((max, a) => (a.balance > max.balance ? a : max), balances[0] || { name: "-", balance: 0, type: "", currency: "IDR", openingBalance: 0 });
  const average = accounts.length ? Math.round(total / accounts.length) : 0;
  const largestShare = total > 0 ? Math.round((largest.balance / total) * 100) : 0;

  async function confirmDelete() {
    if (!deleting) return;
    try { setBusy(true); setErr(null); await api.del(`/accounts/${deleting.id}`); await refresh(); setDeleting(null); }
    catch (e) { setErr(e instanceof Error ? e.message : "Failed to delete account"); }
    finally { setBusy(false); }
  }

  return (
    <AppShell active="/accounts" title={m.accounts.title} subtitle={m.accounts.subtitle}>
      <AIAdvisor context="accounts"
        summary={`${largest.name} holds ${largestShare}% of total balance. Concentration is practical, but keep a buffer in other accounts for daily needs.`}
        insights={[
          { label: "Largest share", value: `${largestShare}%`, tone: largestShare > 70 ? "warn" : "good" },
          { label: "Avg balance", value: formatCurrency(average), tone: "neutral" },
          { label: "Active accounts", value: `${accounts.length}`, tone: "neutral" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.accounts.totalBalance} value={formatCurrency(total)} note={m.accounts.allActiveAccounts} tone="positive" icon={IconWallet} />
        <StatCard label={m.accounts.activeAccounts} value={String(accounts.length)} note={m.accounts.bankCashEwallet} tone="neutral" icon={IconBuildingBank} />
        <StatCard label={m.accounts.largestBalance} value={formatCurrency(largest.balance)} note={largest.name} tone="neutral" valueTone="teal" icon={IconTrendingUp} />
        <StatCard label={m.accounts.averageBalance} value={formatCurrency(average)} note={m.accounts.perActiveAccount} tone="neutral" icon={IconCashBanknote} />
      </section>

      {err ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</div> : null}

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader
            title={m.accounts.accountList}
            subtitle="Sumber: COA (ASSET payment account). Tambah akun lewat COA, lalu aktifkan sebagai payment account."
            action={<Button variant="primary" className="w-full sm:w-auto" onClick={() => { setEditing(null); setOpen(true); }}>{m.accounts.addAccount}</Button>}
          />
          <TableWrap>
            <Table minWidth="min-w-[760px]">
              <TableHead>
                <tr>
                  <Th>{m.common.account}</Th><Th>{m.common.type}</Th><Th>{m.settings.defaultCurrency.split(" ")[0]}</Th><Th align="right">{m.accounts.openingBalance}</Th><Th align="right">{m.accounts.currentBalance}</Th><Th>{m.common.status}</Th><Th align="right">{m.common.actions ?? "Actions"}</Th>
                </tr>
              </TableHead>
              <TableBody>
                {accounts.map((a) => (
                  <tr key={a.id || a.name} className="hover:bg-slate-50/70">
                    <Td>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-xs md:text-sm font-semibold text-teal-700 ring-1 ring-inset ring-teal-100">
                          {a.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-medium text-slate-900">{a.name}</span>
                      </div>
                    </Td>
                    <Td className="text-slate-600">{a.type}</Td>
                    <Td className="text-slate-600">{a.currency}</Td>
                    <Td align="right" className="text-slate-600">{formatCurrency(a.openingBalance)}</Td>
                    <Td align="right" className="font-semibold text-slate-900">{formatCurrency(accountBalance(a.name))}</Td>
                    <Td><StatusDot label={m.common.active} /></Td>
                    <Td align="right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" onClick={() => { setEditing(a); setOpen(true); }} className="text-xs font-medium text-teal-700 hover:text-teal-800 md:text-sm">{m.common.edit ?? "Edit"}</button>
                        <button type="button" onClick={() => setDeleting(a)} className="text-xs font-medium text-rose-600 hover:text-rose-700 md:text-sm">{m.common.delete ?? "Delete"}</button>
                      </div>
                    </Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>

        <Card className="min-w-0 p-5">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">{m.accounts.balanceDistribution}</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">{m.accounts.shareOfTotal}</p>
          <AccountDistributionChart />
        </Card>
      </section>
      <AccountFormModal open={open} onClose={() => { setOpen(false); setEditing(null); }} account={editing} />
      <ConfirmDeleteModal open={!!deleting} onClose={() => setDeleting(null)} onConfirm={confirmDelete} saving={busy} title="Delete account" description={deleting ? `Delete "${deleting.name}"? Transactions linked to it may block deletion.` : undefined} />
    </AppShell>
  );
}
