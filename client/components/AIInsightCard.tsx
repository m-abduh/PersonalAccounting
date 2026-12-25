import type { ReactNode } from "react";
import { Card } from "@/components/ui";

export function AIInsightCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <div className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xs font-bold text-teal-700 shadow-sm md:text-sm">
            AI
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h2>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">Analisis otomatis dari data transaksi Anda</p>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">{children}</div>
    </Card>
  );
}

export function AIFinding({ title, body, amount }: { title: string; body: string; amount?: string }) {
  return (
    <div className="flex gap-4 border-b border-slate-50 pb-4 pt-4 last:border-0 last:pb-0">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 md:text-sm">
        1
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-900 md:text-sm">{title}</p>
        <p className="mt-1 text-xs text-slate-500 md:text-sm">{body}</p>
        {amount ? <p className="mt-2 whitespace-nowrap text-base font-semibold text-emerald-700">{amount}</p> : null}
      </div>
    </div>
  );
}

