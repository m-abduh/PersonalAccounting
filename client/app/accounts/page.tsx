import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { AccountDistributionChart } from "@/components/Charts";
import { accounts, accountBalance, totalCashBank } from "@/components/data";
import { formatIDR } from "@/components/format";
import { IconBuildingBank, IconWallet, IconTrendingUp, IconCurrencyDollar } from "@tabler/icons-react";

export default function AccountsPage() {
  const total = totalCashBank();
  const balances = accounts.map((a) => accountBalance(a.name));
  const largest = Math.max(...balances);
  const largestName = accounts[balances.indexOf(largest)]?.name;

  return (
    <AppShell active="/accounts" title="Accounts" subtitle="Manage your cash, bank, and e-wallet accounts">
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total balance" value={formatIDR(total)} note="All active accounts" tone="positive" icon={IconWallet} />
        <StatCard label="Active accounts" value={String(accounts.length)} note="Bank, cash, e-wallet" tone="neutral" icon={IconBuildingBank} />
        <StatCard label="Largest balance" value={formatIDR(largest)} note={largestName} tone="neutral" valueTone="teal" icon={IconTrendingUp} />
        <StatCard label="Default currency" value="IDR" note="Indonesian Rupiah" tone="neutral" icon={IconCurrencyDollar} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Account list</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">All financial accounts in this workspace</p>
            </div>
            <button className="inline-flex w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-teal-800 sm:w-auto">
              + Add account
            </button>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[700px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Account</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Currency</th>
                  <th className="px-5 py-3 text-right font-semibold">Opening balance</th>
                  <th className="px-5 py-3 text-right font-semibold">Current balance</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {accounts.map((a) => (
                  <tr key={a.name} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-xs md:text-sm font-semibold text-teal-700 ring-1 ring-inset ring-teal-100">
                          {a.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-medium text-slate-900">{a.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{a.type}</td>
                    <td className="px-5 py-3.5 text-slate-600">{a.currency}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right text-slate-600">{formatIDR(a.opening)}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold text-slate-900">{formatIDR(accountBalance(a.name))}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">Balance distribution</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">Share of total cash &amp; bank balance</p>
          <AccountDistributionChart />
        </div>
      </section>
    </AppShell>
  );
}


