"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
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
        <Link
          href="/transactions"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          aria-label="Back to transactions"
        >
          <IconArrowLeft size={18} stroke={1.8} />
        </Link>
        <div className="text-xs md:text-sm text-slate-500">
          <Link href="/transactions" className="hover:text-slate-800">Transactions</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="font-medium text-slate-700">Add transaction</span>
        </div>
      </div>

      {saved ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-xs md:text-sm text-emerald-800">
          <div className="flex items-center gap-2 font-medium">
            <IconCheck size={18} stroke={1.8} />
            Transaction saved (placeholder).
          </div>
          <p className="mt-1 text-emerald-700">No data was actually stored. This is a UI placeholder.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => setSaved(false)} className="rounded-lg bg-emerald-700 px-3.5 py-2 text-xs md:text-sm font-medium text-white hover:bg-emerald-800">
              Add another
            </button>
            <Link href="/transactions" className="rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-xs md:text-sm font-medium text-emerald-800 hover:bg-emerald-50">
              Back to list
            </Link>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold sm:text-lg text-slate-900">Transaction details</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Fill in the details below. All fields are placeholders (no data saved).</p>
          </div>

          <div className="space-y-6 p-5">
            <div>
              <label className="text-xs md:text-sm font-medium text-slate-600">Transaction type</label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["expense", "income", "transfer"] as TxType[]).map((t) => {
                  const active = type === t;
                  const activeClass =
                    t === "expense"
                      ? "border-rose-200 bg-rose-50 text-rose-700 ring-rose-100"
                      : t === "income"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 ring-emerald-100"
                      : "border-slate-300 bg-slate-100 text-slate-800 ring-slate-200";
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`rounded-xl border px-4 py-3 text-xs md:text-sm font-medium capitalize transition ${
                        active ? `${activeClass} ring-1 ring-inset` : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs md:text-sm font-medium text-slate-600">Amount <span className="text-rose-500">*</span></span>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs md:text-sm text-slate-400">Rp</span>
                  <input type="text" placeholder="0" className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10" />
                </div>
              </label>
              <label className="block">
                <span className="text-xs md:text-sm font-medium text-slate-600">Date <span className="text-rose-500">*</span></span>
                <input type="date" defaultValue="2026-12-21" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs md:text-sm font-medium text-slate-600">{isTransfer ? "From account" : "Account"} <span className="text-rose-500">*</span></span>
                <select className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10">
                  <option value="">Select account</option>
                  {accounts.map((a) => <option key={a}>{a}</option>)}
                </select>
              </label>

              {isTransfer ? (
                <label className="block">
                  <span className="text-xs md:text-sm font-medium text-slate-600">To account <span className="text-rose-500">*</span></span>
                  <select className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10">
                    <option value="">Select destination account</option>
                    {accounts.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </label>
              ) : (
                <label className="block">
                  <span className="text-xs md:text-sm font-medium text-slate-600">Category <span className="text-rose-500">*</span></span>
                  <select className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10">
                    <option value="">Select category</option>
                    {categories[type].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
              )}
            </div>

            <label className="block">
              <span className="text-xs md:text-sm font-medium text-slate-600">Description</span>
              <input type="text" placeholder="e.g. Groceries at supermarket" className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10" />
            </label>

            <label className="block">
              <span className="text-xs md:text-sm font-medium text-slate-600">Notes (optional)</span>
              <textarea rows={3} placeholder="Add a note..." className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/10" />
            </label>

            <div>
              <span className="text-xs md:text-sm font-medium text-slate-600">Attachment (optional)</span>
              <div className="mt-1.5 flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center">
                <div>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-400 ring-1 ring-slate-200">
                    <IconPaperclip size={18} stroke={1.8} />
                  </div>
                  <p className="mt-3 text-xs md:text-sm font-medium text-slate-700">Upload receipt or file</p>
                  <p className="mt-1 text-xs md:text-sm text-slate-500">PNG, JPG, or PDF. Placeholder only.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-end">
            <Link href="/transactions" className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50">
              Cancel
            </Link>
            <button
              type="button"
              onClick={() => setSaved(true)}
              className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-2.5 text-xs md:text-sm font-medium text-white hover:bg-teal-800"
            >
              Save transaction
            </button>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-xs md:text-sm font-semibold text-slate-900">Tips</h3>
            <ul className="mt-3 space-y-3 text-xs md:text-sm text-slate-600">
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>Use <span className="font-medium text-slate-800">Transfer</span> for moving money between your own accounts.</span></li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>Pick the correct category so budgets and reports stay accurate.</span></li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>Amount should be the transaction value (positive number).</span></li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-xs md:text-sm font-semibold text-slate-900">Summary</h3>
            <div className="mt-3 space-y-2 text-xs md:text-sm">
              <div className="flex items-center justify-between"><span className="text-slate-500">Type</span><span className="font-medium capitalize text-slate-800">{type}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Status</span><span className="font-medium text-slate-800">Draft (placeholder)</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Currency</span><span className="font-medium text-slate-800">IDR</span></div>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}


