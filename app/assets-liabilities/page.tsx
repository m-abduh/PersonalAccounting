"use client";

import { useState } from "react";

import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { NetWorthChart } from "@/components/Charts";
import { useFinance } from "@/lib/finance";
import { AIAdvisor } from "@/components/AIAdvisor";
import { formatCurrency } from "@/components/format";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Button } from "@/components/ui";
import { IconBuildingEstate, IconCreditCard, IconScale, IconPercentage } from "@tabler/icons-react";
import { AssetFormModal, LiabilityFormModal } from "@/components/FormModals";
import { useLocale, format } from "@/lib/i18n";

export default function AssetsLiabilitiesPage() {
  const { m } = useLocale();
  const [assetOpen, setAssetOpen] = useState(false);
  const [liabilityOpen, setLiabilityOpen] = useState(false);
  const { fixedAssets, liabilities, allAccountBalances, totalAssets, totalLiabilities, netWorth, liabilityBalance } = useFinance();
  const totalAssetsValue = totalAssets();
  const totalLiabilitiesValue = totalLiabilities();
  const netWorthValue = netWorth();
  const debtRatio = totalAssetsValue > 0 ? ((totalLiabilitiesValue / totalAssetsValue) * 100).toFixed(1) : "0.0";
  const nearest = [...liabilities].sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""))[0] || { name: "-", dueDate: null };

  const assetRows = [
    ...allAccountBalances().map((a) => ({ name: a.name, category: "Cash & Bank", value: a.balance, note: "" })),
    ...fixedAssets.map((a) => ({ name: a.name, category: a.category, value: a.value, note: a.note })),
  ];

  return (
    <AppShell active="/assets-liabilities" title={m.assets.title} subtitle={m.assets.subtitle}>
      <AIAdvisor context="assets-liabilities"
        summary={`Debt ratio ${debtRatio}%. Nearest liability: ${nearest.name} due ${nearest.dueDate || "-"}.`}
        insights={[
          { label: "Debt ratio", value: `${debtRatio}%`, tone: Number(debtRatio) < 40 ? "good" : "warn" },
          { label: "Next due", value: nearest.dueDate || "-", tone: "warn" },
          { label: "Net worth", value: formatCurrency(netWorthValue), tone: "good" },
        ]}
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label={m.assets.totalAssets} value={formatCurrency(totalAssetsValue)} note={m.assets.cashBankFixed} tone="positive" icon={IconBuildingEstate} />
        <StatCard label={m.assets.totalLiabilities} value={formatCurrency(totalLiabilitiesValue)} note={m.assets.activeObligations.replace("{count}", String(liabilities.length))} tone="negative" valueTone="negative" icon={IconCreditCard} />
        <StatCard label={m.assets.netWorth} value={formatCurrency(netWorthValue)} note={m.assets.assetsMinusLiabilities} tone="neutral" valueTone="teal" icon={IconScale} />
        <StatCard label={m.assets.debtRatio} value={`${debtRatio}%`} note={m.assets.liabilitiesToAssets} tone="neutral" icon={IconPercentage} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 p-5 xl:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.assets.netWorthTrend}</h2>
              <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.assets.netWorthTrendNote}</p>
            </div>
            <span className="inline-flex w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 md:text-sm">+Rp 7.5 jt</span>
          </div>
          <div className="mt-6"><NetWorthChart /></div>
        </Card>

        <Card className="min-w-0 p-5">
          <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.assets.wealthComposition}</h2>
          <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.assets.wealthCompositionNote}</p>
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
          <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500 md:text-sm">
            {m.assets.assetValuesNote}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader title={m.assets.assets} subtitle={m.assets.assetsAndValues} action={<Button className="w-full sm:w-auto" onClick={() => setAssetOpen(true)}>{m.assets.addAsset}</Button>} />
          <TableWrap>
            <Table minWidth="min-w-[520px]">
              <TableHead>
                <tr><Th>{m.assets.assets.slice(0,-1) || m.assets.assets}</Th><Th>{m.common.category}</Th><Th align="right">{m.assets.value}</Th></tr>
              </TableHead>
              <TableBody>
                {assetRows.map((a) => (
                  <tr key={a.name} className="hover:bg-slate-50/70">
                    <Td>
                      <p className="font-medium text-slate-900">{a.name}</p>
                      {a.note ? <p className="mt-0.5 text-xs text-slate-400 md:text-sm">{a.note}</p> : null}
                    </Td>
                    <Td className="text-slate-600">{a.category}</Td>
                    <Td align="right" className="font-medium text-slate-900">{formatCurrency(a.value)}</Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>

        <Card className="min-w-0">
          <CardHeader title={m.assets.liabilities} subtitle={m.assets.debtsOwed} action={<Button className="w-full sm:w-auto" onClick={() => setLiabilityOpen(true)}>{m.assets.addLiability}</Button>} />
          <TableWrap>
            <Table minWidth="min-w-[560px]">
              <TableHead>
                <tr><Th>{m.assets.liability}</Th><Th>{m.common.type}</Th><Th>{m.assets.nextDue}</Th><Th align="right">{m.assets.outstanding}</Th></tr>
              </TableHead>
              <TableBody>
                {liabilities.map((l) => (
                  <tr key={l.name} className="hover:bg-slate-50/70">
                    <Td>
                      <p className="font-medium text-slate-900">{l.name}</p>
                      <p className="mt-0.5 text-xs text-emerald-600 md:text-sm">{l.status}</p>
                    </Td>
                    <Td className="text-slate-600">{l.type}</Td>
                    <Td className="whitespace-nowrap text-slate-600">{l.dueDate || "-"}</Td>
                    <Td align="right" className="font-medium text-rose-600">{formatCurrency(liabilityBalance(l.name))}</Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>
      </section>
    </AppShell>
  );
}

