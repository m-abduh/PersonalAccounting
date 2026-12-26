"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, CardHeader, CardBody, CardFooter, Field, Input, Select, Textarea, Button, ButtonLink } from "@/components/ui";
import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";
import { formatCurrency, getCurrencySymbol } from "@/components/format";

type TxType = "EXPENSE" | "INCOME" | "TRANSFER";

export default function NewTransactionPage() {
  const { data, user, refresh } = useAppData();
  const accounts = data?.accounts ?? [];
  const categories = data?.categories ?? [];
  const currency = (user?.baseCurrency || "IDR").toUpperCase();
  const currencySymbol = getCurrencySymbol(currency);
  const [type, setType] = useState<TxType>("EXPENSE");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    amount: "",
    date: "",
    accountId: "",
    toAccountId: "",
    categoryId: "",
    description: "",
    note: "",
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      date: prev.date || new Date().toISOString().slice(0, 10),
      accountId: prev.accountId || accounts[0]?.id || "",
    }));
  }, [accounts]);

  const filteredCategories = useMemo(() => categories.filter((c) => c.kind === type), [categories, type]);
  const isTransfer = type === "TRANSFER";

  function reset(keepDate = true) {
    setForm({
      amount: "",
      date: keepDate ? (form.date || new Date().toISOString().slice(0, 10)) : new Date().toISOString().slice(0, 10),
      accountId: accounts[0]?.id || "",
      toAccountId: "",
      categoryId: "",
      description: "",
      note: "",
    });
    setError(null);
    setSaved(false);
  }

  async function submit() {
    try {
      setSaving(true);
      setError(null);
      await api.post("/transactions", {
        accountId: form.accountId,
        toAccountId: isTransfer ? (form.toAccountId || null) : null,
        categoryId: !isTransfer ? (form.categoryId || null) : null,
        type,
        amount: Number(form.amount || 0),
        date: form.date,
        description: form.description,
        note: form.note || null,
        status: "POSTED",
      });
      await refresh();
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save transaction");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell active="/transactions" title="Add Transaction" subtitle="Record a new income, expense, or transfer">
      <div className="flex items-center gap-3">
        <Link href="/transactions" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50" aria-label="Back to transactions">
          <IconArrowLeft size={18} stroke={1.8} />
        </Link>
        <div className="text-xs text-slate-500 md:text-sm">
          <Link href="/transactions" className="hover:text-slate-800">Transactions</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="font-medium text-slate-700">Add transaction</span>
        </div>
      </div>

      {saved ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-xs text-emerald-800 md:text-sm">
          <div className="flex items-center gap-2 font-medium"><IconCheck size={18} stroke={1.8} />Transaction saved.</div>
          <p className="mt-1 text-emerald-700">The transaction was saved successfully.</p>
          <div className="mt-3 flex gap-2">
            <Button variant="primary" className="bg-emerald-700 hover:bg-emerald-800" onClick={() => reset()}>Add another</Button>
            <ButtonLink href="/transactions" className="border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50">Back to list</ButtonLink>
          </div>
        </div>
      ) : null}

      {error ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Transaction details" subtitle="Fill in the details below." />
          <CardBody className="space-y-6">
            <div>
              <label className="text-xs font-medium text-slate-600 md:text-sm">Transaction type</label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["EXPENSE", "INCOME", "TRANSFER"] as TxType[]).map((t) => {
                  const active = type === t;
                  const activeClass = t === "EXPENSE" ? "border-rose-200 bg-rose-50 text-rose-700 ring-rose-100" : t === "INCOME" ? "border-emerald-200 bg-emerald-50 text-emerald-700 ring-emerald-100" : "border-slate-300 bg-slate-100 text-slate-800 ring-slate-200";
                  return (
                    <button key={t} type="button" onClick={() => { setType(t); setForm((p) => ({ ...p, categoryId: "", toAccountId: "" })); }} className={`rounded-xl border px-4 py-3 text-xs font-medium capitalize transition md:text-sm ${active ? `${activeClass} ring-1 ring-inset` : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                      {t.toLowerCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Amount" required>
                <p className="mb-1.5 text-[11px] font-medium text-slate-500 md:text-xs">
                  {form.amount ? formatCurrency(Number(form.amount || 0)) : `${currencySymbol} 0`}
                </p>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 md:text-sm">{currencySymbol}</span>
                  <Input type="number" min="0" step="any" placeholder="0" className="pl-14" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
              </Field>
              <Field label="Date" required><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={isTransfer ? "From account" : "Account"} required>
                <Select value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })}>
                  <option value="">Select account</option>
                  {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                </Select>
              </Field>
              {isTransfer ? (
                <Field label="To account" required>
                  <Select value={form.toAccountId} onChange={(e) => setForm({ ...form, toAccountId: e.target.value })}>
                    <option value="">Select destination account</option>
                    {accounts.filter((a) => a.id !== form.accountId).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </Select>
                </Field>
              ) : (
                <Field label="Category">
                  <Select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                    <option value="">Select category</option>
                    {filteredCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </Select>
                </Field>
              )}
            </div>

            <Field label="Description" required><Input type="text" placeholder="e.g. Groceries at supermarket" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
            <Field label="Notes (optional)"><Textarea rows={3} placeholder="Add a note..." value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></Field>
          </CardBody>

          <CardFooter className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <ButtonLink href="/transactions">Cancel</ButtonLink>
            <Button variant="primary" onClick={submit} disabled={saving || !form.accountId || !form.amount || !form.date || !form.description || (isTransfer && !form.toAccountId)}>
              {saving ? "Saving..." : "Save transaction"}
            </Button>
          </CardFooter>
        </Card>

        <aside className="space-y-6">
          <Card className="p-5">
            <h3 className="text-xs font-semibold text-slate-900 md:text-sm">Tips</h3>
            <ul className="mt-3 space-y-3 text-xs text-slate-600 md:text-sm">
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>Use <span className="font-medium text-slate-800">Transfer</span> for moving money between your own accounts.</span></li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>Pick the correct category so budgets and reports stay accurate.</span></li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>Amount should be the transaction value (positive number).</span></li>
            </ul>
          </Card>
          <Card className="bg-slate-50 p-5">
            <h3 className="text-xs font-semibold text-slate-900 md:text-sm">Summary</h3>
            <div className="mt-3 space-y-2 text-xs md:text-sm">
              <div className="flex items-center justify-between"><span className="text-slate-500">Type</span><span className="font-medium capitalize text-slate-800">{type.toLowerCase()}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Status</span><span className="font-medium text-slate-800">{saved ? "Saved" : "Draft"}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Currency</span><span className="font-medium text-slate-800">{currency}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Amount</span><span className="font-medium text-slate-800">{form.amount ? formatCurrency(Number(form.amount || 0)) : "-"}</span></div>
            </div>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
