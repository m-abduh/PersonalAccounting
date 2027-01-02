"use client";

import { useEffect, useMemo, useState } from "react";
import { Modal, Button, Field, Input, Select, Textarea } from "@/components/ui";
import { api } from "@/lib/api";
import { useAppData } from "@/lib/finance";
import { formatCurrency } from "@/components/format";
import type { AccountRow } from "@/lib/data-context";

type BaseProps = { open: boolean; onClose: () => void; onSaved?: () => void };

function Footer({ onClose, saving, submitLabel, cancelLabel = "Cancel", submitDisabled }: { onClose: () => void; saving: boolean; submitLabel: string; cancelLabel?: string; submitDisabled?: boolean }) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <Button type="button" onClick={onClose} disabled={saving}>{cancelLabel}</Button>
      <Button type="submit" variant="primary" disabled={saving || !!submitDisabled}>{saving ? "Saving..." : submitLabel}</Button>
    </div>
  );
}

function ErrorText({ error }: { error: string | null }) {
  if (!error) return null;
  return <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>;
}

export function ConfirmDeleteModal({ open, onClose, onConfirm, title, description, saving }: { open: boolean; onClose: () => void; onConfirm: () => void; title: string; description?: string; saving?: boolean }) {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description} maxWidth="sm">
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" onClick={onClose} disabled={saving}>Cancel</Button>
        <Button type="button" variant="danger" onClick={onConfirm} disabled={saving}>{saving ? "Deleting..." : "Delete"}</Button>
      </div>
    </Modal>
  );
}

export function AccountFormModal({ open, onClose, onSaved, account }: BaseProps & { account?: AccountRow | null }) {
  const { refresh, data } = useAppData();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!account?.id;
  const coaAssets = (data?.chartAccounts ?? []).filter((c) => c.type === "ASSET" && c.isActive);
  const available = coaAssets.filter((c) => !c.isPaymentAccount || c.id === account?.id);
  const [form, setForm] = useState({ chartAccountId: "", currency: "IDR", openingBalance: "0" });

  useEffect(() => {
    if (open) {
      setError(null);
      const current = coaAssets.find((c) => c.id === account?.id);
      setForm({
        chartAccountId: account?.id ?? available[0]?.id ?? "",
        currency: account?.currency ?? current?.currency ?? "IDR",
        openingBalance: String(account?.openingBalance ?? current?.openingBalance ?? 0),
      });
    }
  }, [open, account, data?.chartAccounts]);

  const selected = coaAssets.find((c) => c.id === form.chartAccountId) || null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true); setError(null);
      if (isEdit && account) {
        await api.patch(`/accounts/${account.id}`, { currency: form.currency, openingBalance: Number(form.openingBalance || 0), status: "ACTIVE" });
      } else {
        if (!form.chartAccountId) throw new Error("Pilih akun COA dulu.");
        const picked = coaAssets.find((c) => c.id === form.chartAccountId);
        await api.patch(`/coa/${form.chartAccountId}`, { isPaymentAccount: true, accountKind: picked?.accountKind || "OTHER", currency: form.currency, openingBalance: Number(form.openingBalance || 0), isActive: true });
      }
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save account"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit payment account" : "Add payment account"} description={isEdit ? "Update akun pembayaran (sumber: COA)." : "Pilih akun dari COA (ASSET) untuk dijadikan payment account."} footer={null}>
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <Field label="Akun COA (ASSET)" required>
          {isEdit ? (
            <Input value={account?.name ?? selected?.name ?? "-"} disabled />
          ) : (
            <Select value={form.chartAccountId} onChange={(e) => {
              const id = e.target.value;
              const c = coaAssets.find((x) => x.id === id);
              setForm((f) => ({ ...f, chartAccountId: id, currency: c?.currency || f.currency || "IDR", openingBalance: String(c?.openingBalance ?? f.openingBalance ?? 0) }));
            }} required>
              <option value="">Pilih akun COA...</option>
              {available.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.name}{c.isPaymentAccount ? " (aktif)" : ""}</option>)}
            </Select>
          )}
        </Field>
        {!isEdit && available.length === 0 ? (
          <p className="text-xs text-amber-700">Belum ada COA ASSET yang bisa dipilih. Tambah dulu di menu Chart of Accounts (type ASSET).</p>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Currency" required><Input value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value.toUpperCase() })} placeholder="IDR" required /></Field>
          <Field label="Opening balance" required><Input type="number" min="0" step="any" value={form.openingBalance} onChange={(e) => setForm({ ...form, openingBalance: e.target.value })} /></Field>
        </div>
        <p className="text-xs text-slate-500">Sumber data: COA. Pilih akun COA ASSET, lalu aktifkan sebagai payment account.</p>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel={isEdit ? "Save changes" : "Add account"} submitDisabled={!isEdit && !form.chartAccountId} /></div>
      </form>
    </Modal>
  );
}

function suggestCoaCode(type: string, existing: string[]) {
  const ranges: Record<string, number> = { ASSET: 1000, LIABILITY: 2000, EQUITY: 3000, INCOME: 4000, EXPENSE: 5000 };
  const base = ranges[type] ?? 1000;
  const used = new Set(
    existing
      .map((c) => Number(String(c).trim()))
      .filter((n) => Number.isInteger(n) && n >= base + 1 && n < base + 1000),
  );
  let n = base + 1;
  while (used.has(n)) n++;
  return String(n);
}

export function CoaFormModal({ open, onClose, onSaved, account, existingCodes = [] }: BaseProps & { account?: { id: string; code: string; name: string; type: string; normalBalance: string; isActive: boolean; accountKind?: string | null; currency?: string | null; openingBalance?: number | null; isPaymentAccount?: boolean | null } | null; existingCodes?: string[] }) {
  const { refresh } = useAppData();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!account?.id;
  const [form, setForm] = useState({ code: "", name: "", type: "ASSET", normalBalance: "DEBIT", isActive: true, isPaymentAccount: false, accountKind: "BANK", currency: "IDR", openingBalance: "0" });
  useEffect(() => {
    if (open) {
      setError(null);
      const type = account?.type ?? "ASSET";
      setForm({
        code: account?.code ?? suggestCoaCode(type, existingCodes),
        name: account?.name ?? "",
        type,
        normalBalance: account?.normalBalance ?? ((type === "ASSET" || type === "EXPENSE") ? "DEBIT" : "CREDIT"),
        isActive: account?.isActive ?? true,
        isPaymentAccount: !!account?.isPaymentAccount,
        accountKind: account?.accountKind ?? "BANK",
        currency: account?.currency ?? "IDR",
        openingBalance: String(account?.openingBalance ?? 0),
      });
    }
  }, [open, account, existingCodes.join(",")]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true); setError(null);
      const payload: any = { code: form.code.trim(), name: form.name.trim(), type: form.type, normalBalance: form.normalBalance, isActive: form.isActive };
      if (form.type === 'ASSET') {
        payload.isPaymentAccount = !!form.isPaymentAccount;
        payload.accountKind = form.isPaymentAccount ? form.accountKind : null;
        payload.currency = form.isPaymentAccount ? (form.currency || 'IDR') : 'IDR';
        payload.openingBalance = form.isPaymentAccount ? Number(form.openingBalance || 0) : 0;
      } else {
        payload.isPaymentAccount = false;
        payload.accountKind = null;
        payload.openingBalance = 0;
      }
      if (isEdit && account) await api.patch(`/coa/${account.id}`, payload);
      else await api.post("/coa", payload);
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save COA account"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit COA account" : "Add COA account"} description="Chart of Accounts master data (code, type, normal balance).">
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Account code" required><Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="e.g. 1001" required /></Field>
          <Field label="Account name" required><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Cash" required /></Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Account type" required>
            <Select value={form.type} onChange={(e) => {
              const type = e.target.value;
              const normalBalance = (type === "ASSET" || type === "EXPENSE") ? "DEBIT" : "CREDIT";
              setForm((prev) => ({
                ...prev,
                type,
                normalBalance,
                code: isEdit ? prev.code : suggestCoaCode(type, existingCodes),
              }));
            }}>
              <option value="ASSET">Asset (1xxx)</option>
              <option value="LIABILITY">Liability (2xxx)</option>
              <option value="EQUITY">Equity (3xxx)</option>
              <option value="INCOME">Income (4xxx)</option>
              <option value="EXPENSE">Expense (5xxx)</option>
            </Select>
          </Field>
          <Field label="Normal balance" required>
            <Select value={form.normalBalance} onChange={(e) => setForm({ ...form, normalBalance: e.target.value })}>
              <option value="DEBIT">Debit</option>
              <option value="CREDIT">Credit</option>
            </Select>
          </Field>
        </div>
        <p className="text-xs text-slate-500">Kode disarankan otomatis (nomor terkecil yang kosong di range tipe). Normal balance mengikuti tipe (Asset/Expense = Debit, Liability/Equity/Income = Credit) dan bisa disesuaikan.</p>
        <Field label="Status">
          <Select value={form.isActive ? "active" : "inactive"} onChange={(e) => setForm({ ...form, isActive: e.target.value === "active" })}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </Field>
        {form.type === 'ASSET' ? (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" checked={!!form.isPaymentAccount} onChange={(e) => setForm({ ...form, isPaymentAccount: e.target.checked })} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
              Payment account (cash/bank/e-wallet) for transactions
            </label>
            {form.isPaymentAccount ? (
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="Account kind"><Select value={form.accountKind} onChange={(e) => setForm({ ...form, accountKind: e.target.value })}><option value="BANK">Bank</option><option value="CASH">Cash</option><option value="E_WALLET">E-Wallet</option><option value="OTHER">Other</option></Select></Field>
                <Field label="Currency"><Input value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value.toUpperCase() })} /></Field>
                <Field label="Opening balance"><Input type="number" min="0" step="any" value={form.openingBalance} onChange={(e) => setForm({ ...form, openingBalance: e.target.value })} /></Field>
              </div>
            ) : <p className="text-xs text-slate-500">Non-payment asset (inventory/fixed asset). Not shown as a payment account.</p>}
          </div>
        ) : null}
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel={isEdit ? "Save changes" : "Add COA account"} /></div>
      </form>
    </Modal>
  );
}

export function BudgetFormModal({ open, onClose, onSaved }: BaseProps) {
  const { refresh, data } = useAppData();
  const expenseCoa = (data?.chartAccounts ?? []).filter((c) => c.type === "EXPENSE" && c.isActive);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", chartAccountId: "", periodValue: "1", periodUnit: "MONTH", amount: "" });
  useEffect(() => { if (open) { setError(null); setForm({ name: "", chartAccountId: expenseCoa[0]?.id ?? "", periodValue: "1", periodUnit: "MONTH", amount: "" }); } }, [open, expenseCoa.length]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true); setError(null);
      const chartAccountId = form.chartAccountId;
      if (!chartAccountId) throw new Error("COA expense account is required");
      const coa = expenseCoa.find((c) => c.id === chartAccountId);
      const name = form.name.trim() || coa?.name || "Budget";
      await api.post("/budgets", { name, chartAccountId, periodUnit: form.periodUnit, periodValue: Math.max(1, Number(form.periodValue || 1)), amount: Number(form.amount || 0), status: "ON_TRACK" });
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save budget"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title="Create budget" description="Set a budget name, pick a COA expense account to group spending, and choose a custom period.">
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <Field label="Budget name" required>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Uang makan mingguan, Ngopi, Belanja rumah" required />
        </Field>
        <Field label="COA (expense grouping)" required>
          <Select value={form.chartAccountId} onChange={(e) => setForm({ ...form, chartAccountId: e.target.value })} required>
            <option value="">Select COA expense account</option>
            {expenseCoa.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
          </Select>
          {expenseCoa.length === 0 ? <p className="mt-1 text-xs text-slate-500">No EXPENSE COA accounts yet. Add one in Accounting / COA first.</p> : null}
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Period length" required>
            <Input type="number" min="1" max="365" step="1" value={form.periodValue} onChange={(e) => setForm({ ...form, periodValue: e.target.value })} required />
          </Field>
          <Field label="Period unit" required>
            <Select value={form.periodUnit} onChange={(e) => setForm({ ...form, periodUnit: e.target.value })}>
              <option value="DAY">Day(s)</option>
              <option value="WEEK">Week(s)</option>
              <option value="MONTH">Month(s)</option>
              <option value="YEAR">Year(s)</option>
            </Select>
          </Field>
          <Field label="Budget amount" required><Input type="number" min="0" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" required /></Field>
        </div>
        <p className="text-xs text-slate-500">COA expense account is the source of truth for grouping/spent calculation. Budget name is free.</p>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel="Create budget" /></div>
      </form>
    </Modal>
  );
}

export function AssetFormModal({ open, onClose, onSaved, asset }: BaseProps & { asset?: { id: string; name: string; category: string; value?: number; currentValue?: number; note?: string | null; status?: string } | null }) {
  const { refresh, data } = useAppData();
  const accounts = data?.accounts ?? [];
  const chartAccounts = data?.chartAccounts ?? [];
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!asset?.id;
  const [form, setForm] = useState({ name: "", category: "", currentValue: "", note: "", funding: "CASH", accountId: "", date: "" });
  useEffect(() => {
    if (open) {
      setError(null);
      setForm({
        name: asset?.name ?? "",
        category: asset?.category ?? "",
        currentValue: asset ? String(Number(asset.currentValue ?? asset.value ?? 0)) : "",
        note: asset?.note ?? "",
        funding: "CASH",
        accountId: accounts[0]?.id ?? "",
        date: new Date().toISOString().slice(0, 10),
      });
    }
  }, [open, accounts.length, asset?.id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const amount = Number(form.currentValue || 0);
    if (!(amount > 0)) { setError("Value must be greater than 0"); return; }
    try {
      setSaving(true); setError(null);
      const payload = { name: form.name, category: form.category, currentValue: amount, note: form.note || null, status: "ACTIVE" as const };
      if (isEdit && asset) {
        await api.patch(`/assets/${asset.id}`, payload);
      } else {
        await api.post("/assets", payload);
        if (form.funding === "CASH") {
          if (!form.accountId) throw new Error("Select funding account");
          let purchaseCoa = (chartAccounts as any[]).find((c) => c.type === "EXPENSE" && String(c.name).toLowerCase() === "asset purchase");
          if (!purchaseCoa) {
            try { purchaseCoa = await api.post<any>("/coa", { code: "5998", name: "Asset Purchase", type: "EXPENSE", normalBalance: "DEBIT", isActive: true }); } catch { purchaseCoa = undefined; }
          }
          await api.post("/transactions", {
            accountId: form.accountId,
            toAccountId: null,
            chartAccountId: (purchaseCoa as any)?.id ?? null,
            type: "EXPENSE",
            amount,
            date: form.date,
            description: `Asset purchase - ${form.name}`,
            note: form.note || "Asset acquisition (cash/bank)",
            status: "POSTED",
          });
        }
      }

      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save asset"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit asset" : "Add asset"} description={isEdit ? "Update this asset." : "Record an asset. Cash/bank purchase posts a balanced journal transaction automatically."}>
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <Field label="Asset name" required><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Laptop" required /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category" required><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Electronics" required /></Field>
          <Field label="Current value" required><Input type="number" min="0" step="any" value={form.currentValue} onChange={(e) => setForm({ ...form, currentValue: e.target.value })} placeholder="0" required /></Field>
        </div>
        {!isEdit ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Funding source" required>
                <Select value={form.funding} onChange={(e) => setForm({ ...form, funding: e.target.value })}>
                  <option value="CASH">Paid from cash/bank (posts journal)</option>
                  <option value="OPENING">Opening balance / already owned</option>
                </Select>
              </Field>
              <Field label="Date" required><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></Field>
            </div>
            {form.funding === "CASH" ? (
              <Field label="Paid from account" required>
                <Select value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })} required>
                  <option value="">Select account</option>
                  {accounts.map((a: any) => <option key={a.id} value={a.id}>{a.name}</option>)}
                </Select>
              </Field>
            ) : (
              <p className="text-xs text-slate-500">Aset awal/sudah dimiliki: tidak mengurangi kas. Nilai aset tetap masuk posisi aset/net worth (saldo awal).</p>
            )}
          </>
        ) : (
          <p className="text-xs text-slate-500">Edit tidak mengubah jurnal transaksi yang sudah tercatat. Untuk koreksi nilai akibat pembelian/pembayaran, gunakan transaksi.</p>
        )}
        <Field label="Note"><Textarea rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional note" /></Field>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel={isEdit ? "Save changes" : "Add asset"} /></div>
      </form>
    </Modal>
  );
}

export function LiabilityFormModal({ open, onClose, onSaved, liability }: BaseProps & { liability?: { id: string; name: string; type: string; outstanding: number; dueDate?: string | null; status: string } | null }) {
  const { refresh } = useAppData();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!liability?.id;
  const [form, setForm] = useState({ name: "", type: "LOAN", outstanding: "", dueDate: "", status: "ACTIVE" });
  useEffect(() => {
    if (open) {
      setError(null);
      setForm({
        name: liability?.name ?? "",
        type: liability?.type ?? "LOAN",
        outstanding: liability?.outstanding != null ? String(liability.outstanding) : "",
        dueDate: liability?.dueDate ? String(liability.dueDate).slice(0, 10) : "",
        status: liability?.status ?? "ACTIVE",
      });
    }
  }, [open, liability]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true); setError(null);
      const payload = { name: form.name, type: form.type, outstanding: Number(form.outstanding || 0), dueDate: form.dueDate || null, status: form.status };
      if (isEdit && liability) await api.patch(`/liabilities/${liability.id}`, payload);
      else await api.post("/liabilities", payload);
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save liability"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit liability" : "Add liability"} description={isEdit ? "Update this debt/obligation." : "Record a debt or outstanding obligation."}>
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <Field label="Name" required><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Credit Card" required /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Type" required>
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="LOAN">Loan</option><option value="REVOLVING">Revolving</option><option value="OTHER">Other</option>
            </Select>
          </Field>
          <Field label="Outstanding amount" required><Input type="number" min="0" step="any" value={form.outstanding} onChange={(e) => setForm({ ...form, outstanding: e.target.value })} placeholder="0" required /></Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Due date"><Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></Field>
          <Field label="Status">
            <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="ACTIVE">Active</option><option value="PAID">Paid</option>
            </Select>
          </Field>
        </div>
        <p className="text-xs text-slate-500">Outstanding adalah sisa kewajiban saat ini. Saat bayar, catat transaksi lalu kurangi outstanding (atau gunakan Record payment).</p>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel={isEdit ? "Save changes" : "Add liability"} /></div>
      </form>
    </Modal>
  );
}

export function LiabilityPaymentModal({ open, onClose, onSaved, liability }: BaseProps & { liability?: { id: string; name: string; outstanding: number; status: string } | null }) {
  const { refresh, data } = useAppData();
  const accounts = data?.accounts ?? [];
  const chartAccounts = data?.chartAccounts ?? [];
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ accountId: "", amount: "", date: "", description: "", chartAccountId: "" });
  useEffect(() => {
    if (open) {
      const repay = chartAccounts.find((c) => c.type === "EXPENSE" && c.name.toLowerCase() === "loan repayment");
      setError(null);
      setForm({
        accountId: accounts[0]?.id ?? "",
        amount: liability?.outstanding ? String(liability.outstanding) : "",
        date: new Date().toISOString().slice(0, 10),
        description: liability?.name ? `Payment - ${liability.name}` : "Liability payment",
        chartAccountId: repay?.id ?? "",
      });
    }
  }, [open, liability?.id, accounts.length, chartAccounts.length]);

  const selectedAccount = accounts.find((a: any) => a.id === form.accountId);
  const amount = Number(form.amount || 0);
  const maxPayable = Math.max(0, Number(liability?.outstanding || 0));
  const accountBalance = Number((selectedAccount as any)?.balance ?? 0);
  const exceedsBalance = !!selectedAccount && amount > accountBalance;
  const exceedsOutstanding = amount > maxPayable;
  const invalidAmount = !(amount > 0) || exceedsBalance || exceedsOutstanding;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!liability) return;
    if (!(amount > 0)) { setError("Amount must be greater than 0"); return; }
    if (exceedsOutstanding) { setError("Amount cannot exceed outstanding liability"); return; }
    if (exceedsBalance) { setError("Amount exceeds selected account balance"); return; }
    try {
      setSaving(true); setError(null);
      await api.post("/transactions", {
        accountId: form.accountId,
        toAccountId: null,
        chartAccountId: form.chartAccountId || null,
        type: "EXPENSE",
        amount,
        date: form.date,
        description: form.description || `Payment - ${liability.name}`,
        note: `Liability payment: ${liability.name}`,
        status: "POSTED",
      });
      const nextOutstanding = Math.max(0, Number(liability.outstanding || 0) - amount);
      await api.patch(`/liabilities/${liability.id}`, {
        outstanding: nextOutstanding,
        status: nextOutstanding <= 0 ? "PAID" : "ACTIVE",
      });
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to record payment"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title="Record payment" description={liability ? `Pay "${liability.name}" from a cash/bank account. This records an expense transaction and reduces outstanding.` : undefined}>
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <Field label="Pay from account" required>
          <Select value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })} required>
            <option value="">Select account</option>
            {accounts.map((a: any) => <option key={a.id} value={a.id}>{a.name} ({formatCurrency(Number(a.balance ?? 0))})</option>)}
          </Select>
          {selectedAccount ? <p className="text-xs text-slate-500">Available balance: {formatCurrency(accountBalance)}</p> : null}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Amount" required>
            <Input
              type="number"
              min="0"
              max={maxPayable}
              step="any"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className={(exceedsBalance || exceedsOutstanding) ? "border-rose-300 text-rose-700 focus:border-rose-400 focus:ring-rose-100" : ""}
              required
            />
            <div className="space-y-1">
              <p className="text-xs text-slate-500">Max payable: {formatCurrency(maxPayable)}</p>
              {exceedsOutstanding ? <p className="text-xs font-medium text-rose-600">Amount exceeds outstanding liability.</p> : null}
              {exceedsBalance ? <p className="text-xs font-medium text-rose-600">Insufficient account balance ({formatCurrency(accountBalance)} available).</p> : null}
            </div>
          </Field>
          <Field label="Date" required><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></Field>
        </div>
        <Field label="COA (expense)">
          <Select value={form.chartAccountId} onChange={(e) => setForm({ ...form, chartAccountId: e.target.value })}>
            <option value="">No COA</option>
            {chartAccounts.filter((c) => c.type === "EXPENSE" && c.isActive).map((c) => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
          </Select>
        </Field>
        <Field label="Description" required><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></Field>
        <p className="text-xs text-slate-500">Mekanisme: uang keluar dari akun (expense) + sisa kewajiban (outstanding) berkurang. Tidak ada double-count sebagai pengeluaran baru di luar transaksi ini.</p>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel="Record payment" submitDisabled={saving || invalidAmount || !form.accountId || !form.date || !form.description} /></div>
      </form>
    </Modal>
  );
}

export function TransactionFormModal({ open, onClose, onSaved, transaction }: BaseProps & { transaction?: any }) {
  const { refresh, data } = useAppData();
  const accounts = data?.accounts ?? [];
  const chartAccounts = data?.chartAccounts ?? [];
  const budgets = data?.budgets ?? [];
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!transaction?.id;
  const [form, setForm] = useState({ type: "EXPENSE", amount: "", date: "", accountId: "", toAccountId: "", chartAccountId: "", budgetId: "", description: "", note: "" });
  useEffect(() => {
    if (open) {
      setError(null);
      const txChartId = transaction?.chartAccountId ?? transaction?.categoryId ?? "";
      const matchedBudget = budgets.find((b: any) => (b.chartAccountId || b.categoryId) === txChartId);
      setForm({
        type: transaction?.type ?? "EXPENSE",
        amount: String(Math.abs(Number(transaction?.amount ?? 0)) || ""),
        date: transaction?.date ? String(transaction.date).slice(0,10) : new Date().toISOString().slice(0,10),
        accountId: transaction?.accountId ?? accounts[0]?.id ?? "",
        toAccountId: transaction?.toAccountId ?? "",
        chartAccountId: txChartId,
        budgetId: matchedBudget?.id ?? "",
        description: transaction?.description ?? "",
        note: transaction?.note ?? "",
      });
    }
  }, [open, accounts.length, transaction, budgets.length]);

  const filteredCoa = useMemo(() => chartAccounts.filter((c) => c.isActive && (form.type === "INCOME" ? c.type === "INCOME" : c.type === "EXPENSE")), [chartAccounts, form.type]);
  const expenseBudgets = useMemo(() => budgets.filter((b: any) => b.chartAccountId || b.categoryId), [budgets]);
  const isTransfer = form.type === "TRANSFER";
  const useBudget = form.type === "EXPENSE";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true); setError(null);
      const payload = {
        accountId: form.accountId,
        toAccountId: isTransfer ? form.toAccountId : null,
        chartAccountId: !isTransfer ? (form.chartAccountId || null) : null,
        type: form.type,
        amount: Number(form.amount || 0),
        date: form.date,
        description: form.description,
        note: form.note || null,
        status: "POSTED",
      };
      if (isEdit) await api.patch(`/transactions/${transaction.id}`, payload);
      else await api.post("/transactions", payload);
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save transaction"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit transaction" : "Add transaction"} description={isEdit ? "Update transaction details." : "Record income, expense, or transfer."} maxWidth="lg">
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <div>
          <label className="text-xs font-medium text-slate-600 md:text-sm">Transaction type</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["EXPENSE","INCOME","TRANSFER"] as const).map((t) => {
              const active = form.type === t;
              const activeClass = t === "EXPENSE" ? "border-rose-200 bg-rose-50 text-rose-700 ring-rose-100" : t === "INCOME" ? "border-emerald-200 bg-emerald-50 text-emerald-700 ring-emerald-100" : "border-slate-300 bg-slate-100 text-slate-800 ring-slate-200";
              return (
                <button key={t} type="button" onClick={() => setForm({ ...form, type: t, chartAccountId: "", budgetId: "" })} className={`rounded-xl border px-4 py-2.5 text-xs font-medium transition md:text-sm ${active ? `${activeClass} ring-1 ring-inset` : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                  {t === "EXPENSE" ? "Expense" : t === "INCOME" ? "Income" : "Transfer"}
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Amount" required><Input type="number" min="0" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" required /></Field>
          <Field label="Date" required><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={isTransfer ? "From account" : "Account"} required>
            <Select value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })} required>
              <option value="">Select account</option>
              {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </Select>
          </Field>
          {isTransfer ? (
            <Field label="To account" required>
              <Select value={form.toAccountId} onChange={(e) => setForm({ ...form, toAccountId: e.target.value })} required>
                <option value="">Select destination</option>
                {accounts.filter((a) => a.id !== form.accountId).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </Select>
            </Field>
          ) : useBudget ? (
            <Field label="Budget">
              <Select value={form.budgetId} onChange={(e) => {
                const id = e.target.value;
                const b: any = budgets.find((x: any) => x.id === id);
                setForm({ ...form, budgetId: id, chartAccountId: b?.chartAccountId || b?.categoryId || "" });
              }}>
                <option value="">Select budget</option>
                {expenseBudgets.map((b: any) => <option key={b.id} value={b.id}>{b.name || b.chartAccount || b.category}{b.chartAccount || b.category ? ` (${b.chartAccount || b.category})` : ""}</option>)}
              </Select>
              {expenseBudgets.length === 0 ? <p className="mt-1 text-xs text-slate-500">Belum ada budget. Buat budget dulu di menu Budgets.</p> : null}
            </Field>
          ) : (
            <Field label="COA (income)">
              <Select value={form.chartAccountId} onChange={(e) => setForm({ ...form, chartAccountId: e.target.value, budgetId: "" })}>
                <option value="">Select COA account</option>
                {filteredCoa.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
              </Select>
            </Field>
          )}
        </div>
        <Field label="Description" required><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="e.g. Groceries" required /></Field>
        <Field label="Notes"><Textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional note" /></Field>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel={isEdit ? "Save changes" : "Save transaction"} /></div>
      </form>
    </Modal>
  );
}

export function ManualJournalModal({ open, onClose, onSaved }: BaseProps) {
  // Manual journal maps to a real transaction so it persists in backend.
  const { refresh, data } = useAppData();
  const accounts = data?.accounts ?? [];
  const chartAccounts = data?.chartAccounts ?? [];
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ type: "EXPENSE", amount: "", date: "", accountId: "", chartAccountId: "", description: "", note: "" });
  useEffect(() => { if (open) { setError(null); setForm({ type: "EXPENSE", amount: "", date: new Date().toISOString().slice(0,10), accountId: accounts[0]?.id ?? "", chartAccountId: "", description: "", note: "" }); } }, [open, accounts.length]);
  const filteredCoa = useMemo(() => chartAccounts.filter((c) => c.isActive && (form.type === "INCOME" ? c.type === "INCOME" : c.type === "EXPENSE")), [chartAccounts, form.type]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSaving(true); setError(null);
      await api.post("/transactions", {
        accountId: form.accountId,
        chartAccountId: form.chartAccountId || null,
        type: form.type,
        amount: Number(form.amount || 0),
        date: form.date,
        description: form.description,
        note: form.note || null,
        status: "POSTED",
      });
      await refresh(); onSaved?.(); onClose();
    } catch (err) { setError(err instanceof Error ? err.message : "Failed to save journal entry"); }
    finally { setSaving(false); }
  }

  return (
    <Modal open={open} onClose={onClose} title="Manual journal" description="Post a manual entry (saved as a transaction)." maxWidth="lg">
      <form onSubmit={submit} className="space-y-4">
        <ErrorText error={error} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Type" required>
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, chartAccountId: "" })}>
              <option value="EXPENSE">Expense (Debit expense / Credit account)</option>
              <option value="INCOME">Income (Debit account / Credit income)</option>
            </Select>
          </Field>
          <Field label="Date" required><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Account" required>
            <Select value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })} required>
              <option value="">Select account</option>
              {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </Select>
          </Field>
          <Field label="COA (category)">
            <Select value={form.chartAccountId} onChange={(e) => setForm({ ...form, chartAccountId: e.target.value })}>
              <option value="">Select COA account</option>
              {filteredCoa.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
            </Select>
          </Field>
        </div>
        <Field label="Amount" required><Input type="number" min="0" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" required /></Field>
        <Field label="Description" required><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Journal description" required /></Field>
        <Field label="Notes"><Textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional note" /></Field>
        <div className="pt-2"><Footer onClose={onClose} saving={saving} submitLabel="Post journal" /></div>
      </form>
    </Modal>
  );
}
