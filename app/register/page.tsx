"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MarketingHeader } from "@/components/MarketingHeader";
import { useLocale } from "@/lib/i18n";
import { api } from "@/lib/api";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z"/>
      <path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z"/>
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"/>
    </svg>
  );
}

export default function RegisterPage() {
  const { m } = useLocale();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function devLogin() {
    try {
      setLoading(true);
      setError(null);
      await api.post("/auth/dev-login", { email: "imuhammadabduh@gmail.com", name: "Ibrahim" });
      router.push("/dashboard");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <MarketingHeader />
      <main className="mx-auto flex max-w-6xl justify-center px-4 py-16 sm:px-6 sm:py-24">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-sm font-bold text-white shadow-sm">PA</div>
          </div>
          <h1 className="mt-5 text-center text-2xl font-semibold tracking-tight text-slate-900">{m.marketing.registerTitle}</h1>
          <p className="mt-2 text-center text-sm leading-6 text-slate-600">{m.marketing.registerBody}</p>

          <a
            href={api.loginUrl("google")}
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <GoogleIcon />
            <span>{m.marketing.continueGoogle}</span>
          </a>

          <button
            type="button"
            onClick={devLogin}
            disabled={loading}
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Dev login (local)"}
          </button>

          {error ? <p className="mt-3 text-center text-xs text-rose-600 md:text-sm">{error}</p> : null}
          <p className="mt-6 text-center text-xs text-slate-500 md:text-sm">{m.marketing.oauthNote}</p>

          <p className="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-600 md:text-sm">
            {m.marketing.haveAccount}{" "}
            <Link href="/login" className="font-medium text-teal-700 hover:text-teal-800">{m.marketing.signInLink}</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
