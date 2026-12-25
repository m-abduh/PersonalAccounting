"use client";

import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { AccountDistributionChart } from "@/components/Charts";
import { accounts, accountBalance, totalCashBank } from "@/components/data";
import { formatIDR } from "@/components/format";
import { AIAdvisor } from "@/components/AIAdvisor";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Button, StatusDot } from "@/components/ui";
import { IconBuildingBank, IconWallet, IconTrendingUp, IconCashBanknote } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";

export default function AccountsPage() {
  const { m } = useLocale();
  const total = totalCashBank();
  const balances = accounts.map((a) => ({ ...a, balance: accountBalance(a.name) }));
  const largest = balances.reduce((max, a) => (a.balance > max.balance ? a : max), balances[0]);
  const average = accounts.length ? Math.round(total / accounts.length) : 0;
  const largestShare = total > 0 ? Math.round((largest.balance / total) * 100) : 0;

  return (
    <AppShell active="/accounts" title={m.accounts.title} subtitle={m.accounts.subtitle}>
      <AIAdvisor
        summary={`${largest.name} holds ${largestShare}% of total balance. Concentration is practical, but keep a buffer in other accounts for daily needs.`}
        insights={[
          { label: "Largest share", value: `${largestShare}%`, tone: largestShare > 70 ? "warn" : "good" },
          { label: "Avg balance", value: formatIDR(average), tone: "neutral" },
          { label: "Active accounts", value: `${accounts.length}`, tone: "neutral" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.accounts.totalBalance} value={formatIDR(total)} note={m.accounts.allActiveAccounts} tone="positive" icon={IconWallet} />
        <StatCard label={m.accounts.activeAccounts} value={String(accounts.length)} note={m.accounts.bankCashEwallet} tone="neutral" icon={IconBuildingBank} />
        <StatCard label={m.accounts.largestBalance} value={formatIDR(largest.balance)} note={largest.name} tone="neutral" valueTone="teal" icon={IconTrendingUp} />
        <StatCard label={m.accounts.averageBalance} value={formatIDR(average)} note={m.accounts.perActiveAccount} tone="neutral" icon={IconCashBanknote} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader
            title={m.accounts.accountList}
            subtitle={m.accounts.allAccountsWorkspace}
            action={<Button variant="primary" className="w-full sm:w-auto">{m.accounts.addAccount}</Button>}
          />
          <TableWrap>
            <Table minWidth="min-w-[700px]">
              <TableHead>
                <tr>
                  <Th>{m.common.account}</Th><Th>{m.common.type}</Th><Th>{m.settings.defaultCurrency.split(" ")[0]}</Th><Th align="right">{m.accounts.openingBalance}</Th><Th align="right">{m.accounts.currentBalance}</Th><Th>{m.common.status}</Th>
                </tr>
              </TableHead>
              <TableBody>
                {accounts.map((a) => (
                  <tr key={a.name} className="hover:bg-slate-50/70">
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
                    <Td align="right" className="text-slate-600">{formatIDR(a.opening)}</Td>
                    <Td align="right" className="font-semibold text-slate-900">{formatIDR(accountBalance(a.name))}</Td>
                    <Td><StatusDot label={m.common.active} /></Td>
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
    </AppShell>
  );
}
