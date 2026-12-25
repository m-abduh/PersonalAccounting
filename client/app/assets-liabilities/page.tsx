import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { NetWorthChart } from "@/components/Charts";
import { fixedAssets, liabilities, accountDistribution, totalAssets, totalLiabilities, netWorth, totalCashBank, allAccountBalances, liabilityBalance } from "@/components/data";
import { AIInsightCard, AIFinding } from "@/components/AIInsightCard";
import { formatIDR } from "@/components/format";
import { IconBuildingEstate, IconCreditCard, IconScale } from "@tabler/icons-react";

export default function AssetsLiabilitiesPage() {
  const totalAssetsValue = totalAssets();
  const totalLiabilitiesValue = totalLiabilities();
  const netWorthValue = netWorth();

  return (
    <AppShell active="/assets-liabilities" title="Assets & Liabilities" subtitle="Track what you own, what you owe, and your net worth">
      <section className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3">
        <StatCard label="Total assets" value={formatIDR(totalAssetsValue)} note="Includes property & vehicle estimates" tone="positive" icon={IconBuildingEstate} />
        <StatCard label="Total liabilities" value={formatIDR(totalLiabilitiesValue)} note="2 active obligations" tone="negative" valueTone="negative" icon={IconCreditCard} />
        <StatCard label="Net worth" value={formatIDR(netWorthValue)} note="Assets - Liabilities" tone="neutral" valueTone="teal" icon={IconScale} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Net worth trend</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Last 6 months (placeholder, in millions)</p>
            </div>
            <span className="inline-flex w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-xs md:text-sm font-medium text-emerald-700">+Rp 7.5 jt</span>
          </div>
          <div className="mt-6">
            <NetWorthChart />
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">Wealth composition</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">How your assets are distributed</p>
          <div className="mt-6 space-y-4">
            {[
              { label: "Property", value: 60, color: "#0f766e" },
              { label: "Vehicle", value: 15, color: "#14b8a6" },
              { label: "Cash & Bank", value: 20, color: "#5eead4" },
              { label: "Other / E-Wallet", value: 5, color: "#cbd5e1" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between gap-4 text-xs md:text-sm">
                  <span className="min-w-0 text-slate-600">{item.label}</span>
                  <span className="shrink-0 font-medium text-slate-800">{item.value}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-xs md:text-sm leading-relaxed text-slate-500">
            Asset values are manual estimates (placeholder). No market data feed.
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Assets</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Registered assets and estimates</p>
            </div>
            <button className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto">+ Add asset</button>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[520px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Asset</th>
                  <th className="px-5 py-3 font-semibold">Category</th>
                  <th className="px-5 py-3 text-right font-semibold">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
              ...allAccountBalances().map((a) => ({ name: a.name, category: "Cash & Bank", value: a.balance, note: "" })),
              ...fixedAssets.map((a) => ({ name: a.name, category: a.category, value: a.value, note: a.note })),
            ].map((a) => (
                  <tr key={a.name} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">{a.name}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-slate-400">{a.note}</p>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{a.category}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-slate-900">{formatIDR(a.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">Liabilities</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Outstanding debts and obligations</p>
            </div>
            <button className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto">+ Add liability</button>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[560px] text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-xs md:text-sm uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Liability</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Next due</th>
                  <th className="px-5 py-3 text-right font-semibold">Outstanding</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {liabilities.map((l) => (
                  <tr key={l.name} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">{l.name}</p>
                      <p className="mt-0.5 text-xs md:text-sm text-emerald-600">{l.status}</p>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{l.type}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{l.due}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-rose-600">{formatIDR(liabilityBalance(l.name))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <AIInsightCard title="Saran pelunasan utang">
        <AIFinding title="Prioritaskan Personal Loan" body="Angsuran berikutnya jatuh tempo 25 Desember 2026. Lunaskan pinjaman bunga tinggi terlebih dahulu." />
      </AIInsightCard>
    </AppShell>
  );
}


