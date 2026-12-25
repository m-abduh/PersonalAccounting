"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, CardHeader, CardBody, CardFooter, Field, Input, Select, Textarea, Button, ButtonLink } from "@/components/ui";
import { IconArrowLeft, IconPaperclip, IconCheck } from "@tabler/icons-react";

type TxType = "expense" | "income" | "transfer";

const categories: Record<Exclude<TxType, "transfer">, string[]> = {
  expense: ["Food", "Transport", "Housing", "Utilities", "Entertainment", "Health", "Shopping", "Other"],
  income: ["Salary", "Freelance", "Bonus", "Investment", "Other Income"],
};

const accounts = ["BCA (Rp 12.000.000)", "Mandiri (Rp 5.000.000)", "Cash (Rp 2.000.000)", "GoPay (Rp 1.000.000)"];

export default function NewTransactionPage() {
  const [type, setType] = useState<TxType>("expense");
  const [saved, setSaved] = useState(false);
  const isTransfer = type === "transfer";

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
          <div className="flex items-center gap-2 font-medium"><IconCheck size={18} stroke={1.8} />Transaction saved (placeholder).</div>
          <p className="mt-1 text-emerald-700">No data was actually stored. This is a UI placeholder.</p>
          <div className="mt-3 flex gap-2">
            <Button variant="primary" className="bg-emerald-700 hover:bg-emerald-800" onClick={() => setSaved(false)}>Add another</Button>
            <ButtonLink href="/transactions" className="border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50">Back to list</ButtonLink>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Transaction details" subtitle="Fill in the details below. All fields are placeholders (no data saved)." />
          <CardBody className="space-y-6">
            <div>
              <label className="text-xs font-medium text-slate-600 md:text-sm">Transaction type</label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["expense", "income", "transfer"] as TxType[]).map((t) => {
                  const active = type === t;
                  const activeClass = t === "expense" ? "border-rose-200 bg-rose-50 text-rose-700 ring-rose-100" : t === "income" ? "border-emerald-200 bg-emerald-50 text-emerald-700 ring-emerald-100" : "border-slate-300 bg-slate-100 text-slate-800 ring-slate-200";
                  return (
                    <button key={t} type="button" onClick={() => setType(t)} className={`rounded-xl border px-4 py-3 text-xs font-medium capitalize transition md:text-sm ${active ? `${activeClass} ring-1 ring-inset` : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Amount" required>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 md:text-sm">Rp</span>
                  <Input type="text" placeholder="0" className="pl-10" />
                </div>
              </Field>
              <Field label="Date" required><Input type="date" defaultValue="2026-12-21" /></Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={isTransfer ? "From account" : "Account"} required>
                <Select defaultValue=""><option value="">Select account</option>{accounts.map((a) => <option key={a}>{a}</option>)}</Select>
              </Field>
              {isTransfer ? (
                <Field label="To account" required>
                  <Select defaultValue=""><option value="">Select destination account</option>{accounts.map((a) => <option key={a}>{a}</option>)}</Select>
                </Field>
              ) : (
                <Field label="Category" required>
                  <Select defaultValue=""><option value="">Select category</option>{categories[type].map((c) => <option key={c}>{c}</option>)}</Select>
                </Field>
              )}
            </div>

            <Field label="Description"><Input type="text" placeholder="e.g. Groceries at supermarket" /></Field>
            <Field label="Notes (optional)"><Textarea rows={3} placeholder="Add a note..." /></Field>

            <div>
              <span className="text-xs font-medium text-slate-600 md:text-sm">Attachment (optional)</span>
              <div className="mt-1.5 flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center">
                <div>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-400 ring-1 ring-slate-200"><IconPaperclip size={18} stroke={1.8} /></div>
                  <p className="mt-3 text-xs font-medium text-slate-700 md:text-sm">Upload receipt or file</p>
                  <p className="mt-1 text-xs text-slate-500 md:text-sm">PNG, JPG, or PDF. Placeholder only.</p>
                </div>
              </div>
            </div>
          </CardBody>

          <CardFooter className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <ButtonLink href="/transactions">Cancel</ButtonLink>
            <Button variant="primary" onClick={() => setSaved(true)}>Save transaction</Button>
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
              <div className="flex items-center justify-between"><span className="text-slate-500">Type</span><span className="font-medium capitalize text-slate-800">{type}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Status</span><span className="font-medium text-slate-800">Draft (placeholder)</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Currency</span><span className="font-medium text-slate-800">IDR</span></div>
            </div>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
