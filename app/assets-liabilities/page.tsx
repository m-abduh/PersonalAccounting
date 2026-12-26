"use client";

import { useState } from "react";

import { AppShell } from "@/components/AppShell";
import { StatCard } from "@/components/StatCard";
import { NetWorthChart } from "@/components/Charts";
import { useAppData, useFinance } from "@/lib/finance";
import { AIAdvisor } from "@/components/AIAdvisor";
import { formatCurrency } from "@/components/format";
import { Card, CardHeader, TableWrap, Table, TableHead, TableBody, Th, Td, Button, ActionMenu } from "@/components/ui";
import { IconBuildingEstate, IconCreditCard, IconScale, IconPercentage } from "@tabler/icons-react";
import { AssetFormModal, LiabilityFormModal, LiabilityPaymentModal, ConfirmDeleteModal } from "@/components/FormModals";
import { api } from "@/lib/api";
import { useLocale } from "@/lib/i18n";

export default function AssetsLiabilitiesPage() {
  const { m, locale } = useLocale();
  const { refresh } = useAppData();
  const [assetOpen, setAssetOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<any | null>(null);
  const [deletingAsset, setDeletingAsset] = useState<any | null>(null);
  const [liabilityOpen, setLiabilityOpen] = useState(false);
  const [editingLiability, setEditingLiability] = useState<any | null>(null);
  const [payingLiability, setPayingLiability] = useState<any | null>(null);
  const [deletingLiability, setDeletingLiability] = useState<any | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { fixedAssets, liabilities, allAccountBalances, totalAssets, totalLiabilities, netWorth } = useFinance();
  const totalAssetsValue = totalAssets();
  const totalLiabilitiesValue = totalLiabilities();
  const netWorthValue = netWorth();
  const debtRatio = totalAssetsValue > 0 ? ((totalLiabilitiesValue / totalAssetsValue) * 100).toFixed(1) : "0.0";
  const nearest = [...liabilities].filter((l) => Number(l.balance || 0) > 0).sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999"))[0] || { name: "-", dueDate: null };

  const assetRows = [
    ...allAccountBalances().map((a) => ({ id: a.id, name: a.name, category: "Cash & Bank", value: a.balance, note: "", source: "account" as const })),
    ...fixedAssets.map((a) => ({ id: a.id, name: a.name, category: a.category, value: a.value, currentValue: a.currentValue ?? a.value, note: a.note, status: a.status, source: "asset" as const })),
  ];

  async function confirmDeleteLiability() {
    if (!deletingLiability) return;
    try { setBusy(true); setErr(null); await api.del(`/liabilities/${deletingLiability.id}`); await refresh(); setDeletingLiability(null); }
    catch (e) { setErr(e instanceof Error ? e.message : "Failed to delete liability"); }
    finally { setBusy(false); }
  }

  async function confirmDeleteAsset() {
    if (!deletingAsset) return;
    try { setBusy(true); setErr(null); await api.del(`/assets/${deletingAsset.id}`); await refresh(); setDeletingAsset(null); }
    catch (e) { setErr(e instanceof Error ? e.message : "Failed to delete asset"); }
    finally { setBusy(false); }
  }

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
        <StatCard label={m.assets.totalLiabilities} value={formatCurrency(totalLiabilitiesValue)} note={m.assets.activeObligations.replace("{count}", String(liabilities.filter((l) => Number(l.balance || 0) > 0).length))} tone="negative" valueTone="negative" icon={IconCreditCard} />
        <StatCard label={m.assets.netWorth} value={formatCurrency(netWorthValue)} note={m.assets.assetsMinusLiabilities} tone="neutral" valueTone="teal" icon={IconScale} />
        <StatCard label={m.assets.debtRatio} value={`${debtRatio}%`} note={m.assets.liabilitiesToAssets} tone="neutral" icon={IconPercentage} />
      </section>

      {err ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{err}</div> : null}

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
          <CardHeader title={m.assets.assets} subtitle={m.assets.assetsAndValues} action={<Button className="w-full sm:w-auto" onClick={() => { setEditingAsset(null); setAssetOpen(true); }}>{m.assets.addAsset}</Button>} />
          <TableWrap>
            <Table minWidth="min-w-[640px]">
              <TableHead>
                <tr><Th>{m.assets.assets.slice(0,-1) || m.assets.assets}</Th><Th>{m.common.category}</Th><Th align="right">{m.assets.value}</Th><Th align="right">{m.common.actions ?? "Actions"}</Th></tr>
              </TableHead>
              <TableBody>
                {assetRows.map((a: any) => (
                  <tr key={`${a.source}-${a.id || a.name}`} className="hover:bg-slate-50/70">
                    <Td>
                      <p className="font-medium text-slate-900">{a.name}</p>
                      {a.note ? <p className="mt-0.5 text-xs text-slate-400 md:text-sm">{a.note}</p> : null}
                    </Td>
                    <Td className="text-slate-600">{a.category}</Td>
                    <Td align="right" className="font-medium text-slate-900">{formatCurrency(Number(a.value || 0))}</Td>
                    <Td align="right">
                      {a.source === "asset" ? (
                        <ActionMenu
                          label={locale === "id" ? "Aksi aset" : "Asset actions"}
                          items={[
                            { label: m.common.edit ?? "Edit", onClick: () => { setEditingAsset(a); setAssetOpen(true); } },
                            { label: m.common.delete ?? "Delete", onClick: () => setDeletingAsset(a), tone: "danger" },
                          ]}
                        />
                      ) : <span className="text-xs text-slate-400">-</span>}
                    </Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>

        <Card className="min-w-0">
          <CardHeader title={m.assets.liabilities} subtitle={locale === "id" ? "Catat utang/kewajiban. Saat bayar: catat pembayaran (uang keluar) lalu sisa berkurang." : "Track debts. To pay: record a payment (money out) and outstanding decreases."} action={<Button className="w-full sm:w-auto" onClick={() => { setEditingLiability(null); setLiabilityOpen(true); }}>{m.assets.addLiability}</Button>} />
          <TableWrap>
            <Table minWidth="min-w-[700px]">
              <TableHead>
                <tr><Th>{m.assets.liability}</Th><Th>{m.common.type}</Th><Th>{m.assets.nextDue}</Th><Th align="right">{m.assets.outstanding}</Th><Th align="right">{m.common.actions ?? "Actions"}</Th></tr>
              </TableHead>
              <TableBody>
                {liabilities.map((l: any) => (
                  <tr key={l.id || l.name} className="hover:bg-slate-50/70">
                    <Td>
                      <p className="font-medium text-slate-900">{l.name}</p>
                      <p className={`mt-0.5 text-xs md:text-sm ${Number(l.balance || 0) <= 0 || l.status === "PAID" ? "text-slate-500" : "text-emerald-600"}`}>{Number(l.balance || 0) <= 0 || l.status === "PAID" ? (locale === "id" ? "Lunas" : "Paid") : l.status}</p>
                    </Td>
                    <Td className="text-slate-600">{l.type}</Td>
                    <Td className="whitespace-nowrap text-slate-600">{l.dueDate || "-"}</Td>
                    <Td align="right" className="font-medium text-rose-600">{formatCurrency(Number(l.balance || 0))}</Td>
                    <Td align="right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPayingLiability(l)}
                          disabled={Number(l.balance || 0) <= 0}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {locale === "id" ? "Bayar" : "Pay"}
                        </button>
                        <ActionMenu
                          label={locale === "id" ? "Aksi kewajiban" : "Liability actions"}
                          items={[
                            { label: m.common.edit ?? "Edit", onClick: () => { setEditingLiability(l); setLiabilityOpen(true); } },
                            { label: m.common.delete ?? "Delete", onClick: () => setDeletingLiability(l), tone: "danger" },
                          ]}
                        />
                      </div>
                    </Td>
                  </tr>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </Card>
      </section>
      <AssetFormModal open={assetOpen} onClose={() => { setAssetOpen(false); setEditingAsset(null); }} asset={editingAsset} />
      <LiabilityFormModal open={liabilityOpen} onClose={() => { setLiabilityOpen(false); setEditingLiability(null); }} liability={editingLiability} />
      <LiabilityPaymentModal open={!!payingLiability} onClose={() => setPayingLiability(null)} liability={payingLiability} />
      <ConfirmDeleteModal open={!!deletingLiability} onClose={() => setDeletingLiability(null)} onConfirm={confirmDeleteLiability} saving={busy} title={locale === "id" ? "Hapus kewajiban" : "Delete liability"} description={deletingLiability ? (locale === "id" ? `Hapus "${deletingLiability.name}"?` : `Delete "${deletingLiability.name}"?`) : undefined} />
      <ConfirmDeleteModal open={!!deletingAsset} onClose={() => setDeletingAsset(null)} onConfirm={confirmDeleteAsset} saving={busy} title={locale === "id" ? "Hapus aset" : "Delete asset"} description={deletingAsset ? (locale === "id" ? `Hapus "${deletingAsset.name}"? Ini tidak mengubah jurnal transaksi yang sudah ada.` : `Delete "${deletingAsset.name}"? This does not change existing transaction journals.`) : undefined} />
    </AppShell>
  );
}
