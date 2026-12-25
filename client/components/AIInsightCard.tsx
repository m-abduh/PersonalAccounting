"use client";

import { IconAlertCircle } from "@tabler/icons-react";

export function AIInsightCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xs md:text-sm font-bold text-teal-700 shadow-sm">
            AI
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold sm:text-lg text-slate-900">{title}</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Analisis otomatis dari data transaksi Anda</p>
          </div>
        </div>
      </div>
      <div className="p-5 space-y-4">
        {children}
      </div>
    </section>
  );
}

export function AIFinding({ title, body, amount }: { title: string; body: string; amount?: string }) {
  return (
    <div className="flex gap-4 pt-4 pb-4 last:pb-0 border-b border-slate-50 last:border-0">
      <div className="h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs md:text-sm font-bold text-slate-600">
        1
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs md:text-sm font-medium text-slate-900">{title}</p>
        <p className="mt-1 text-xs md:text-sm text-slate-500">{body}</p>
        {amount && (
          <p className="mt-2 whitespace-nowrap text-base font-semibold text-emerald-700">{amount}</p>
        )}
      </div>
    </div>
  );
}
