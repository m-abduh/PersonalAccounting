"use client";

import Link from "next/link";
import { MarketingHeader } from "@/components/MarketingHeader";
import { useLocale } from "@/lib/i18n";

export default function CheckoutSuccessPage() {
  const { locale } = useLocale();
  const isId = locale === "id";

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <MarketingHeader />
      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-8 ring-emerald-50">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 md:text-sm">
          {isId ? "Pembayaran berhasil" : "Payment successful"}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {isId ? "Terima kasih, pembayaran Anda diterima" : "Thank you, your payment was received"}
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
          {isId
            ? "Langganan Anda sedang diproses. Jika Anda checkout saat masa trial masih aktif, paket berbayar akan otomatis mulai setelah trial berakhir."
            : "Your subscription is being processed. If you checked out while a trial is still active, your paid plan will start automatically after the trial ends."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800">
            {isId ? "Ke dashboard" : "Go to dashboard"}
          </Link>
          <Link href="/plan" className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            {isId ? "Lihat paket" : "View plans"}
          </Link>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          {isId ? "Status paket akan diperbarui setelah konfirmasi pembayaran diterima." : "Your plan status will update once payment confirmation is received."}
        </p>
      </main>
    </div>
  );
}
