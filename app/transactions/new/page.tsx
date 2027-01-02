"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Card, CardHeader, CardBody, CardFooter, Field, Input, Select, Textarea, Button, ButtonLink } from "@/components/ui";
import { IconArrowLeft, IconCheck, IconMicrophone, IconPlayerStop } from "@tabler/icons-react";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";
import { formatCurrency, getCurrencySymbol } from "@/components/format";
import { useLocale } from "@/lib/i18n";

type TxType = "EXPENSE" | "INCOME" | "TRANSFER";
type ParseResult = {
  amount: number | null;
  date: string | null;
  accountId: string | null;
  toAccountId: string | null;
  chartAccountId: string | null;
  categoryId?: string | null;
  description: string | null;
  note: string | null;
  confidence: number;
  source: "groq" | "fallback";
};

export default function NewTransactionPage() {
  const { data, user, refresh } = useAppData();
  const { locale } = useLocale();
  const accounts = data?.accounts ?? [];
  const chartAccounts = data?.chartAccounts ?? [];
  const budgets = data?.budgets ?? [];
  const currency = (user?.baseCurrency || "IDR").toUpperCase();
  const currencySymbol = getCurrencySymbol(currency);
  const [type, setType] = useState<TxType | "">("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    amount: "",
    date: "",
    accountId: "",
    toAccountId: "",
    chartAccountId: "",
    budgetId: "",
    description: "",
    note: "",
  });

  const [listening, setListening] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [parsing, setParsing] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const finalTextRef = useRef("");
  const latestTextRef = useRef("");

  const firstAccountId = accounts[0]?.id || "";

  useEffect(() => {
    setForm((prev) => {
      const nextDate = prev.date || new Date().toISOString().slice(0, 10);
      const nextAccountId = prev.accountId || firstAccountId;
      if (nextDate === prev.date && nextAccountId === prev.accountId) return prev;
      return { ...prev, date: nextDate, accountId: nextAccountId };
    });
  }, [firstAccountId]);

  useEffect(() => {
    return () => {
      try { recognitionRef.current?.stop?.(); } catch {}
    };
  }, []);

  const filteredCoa = useMemo(() => chartAccounts.filter((c) => c.isActive && (type === "INCOME" ? c.type === "INCOME" : c.type === "EXPENSE")), [chartAccounts, type]);
  const expenseBudgets = useMemo(() => (budgets as any[]).filter((b: any) => b.chartAccountId || b.categoryId), [budgets]);
  const isTransfer = type === "TRANSFER";
  const [canUseVoice, setCanUseVoice] = useState<boolean | null>(null);

  useEffect(() => {
    setCanUseVoice("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  }, []);

  function reset(keepDate = true) {
    setForm({
      amount: "",
      date: keepDate ? (form.date || new Date().toISOString().slice(0, 10)) : new Date().toISOString().slice(0, 10),
      accountId: accounts[0]?.id || "",
      toAccountId: "",
      chartAccountId: "",
      budgetId: "",
      description: "",
      note: "",
    });
    setError(null);
    setSaved(false);
    setVoiceError(null);
  }

  function applyParsed(parsed: ParseResult) {
    const accountIds = new Set(accounts.map((a) => a.id));
    const coaIds = new Set(chartAccounts.filter((c) => c.isActive && (type === "INCOME" ? c.type === "INCOME" : c.type === "EXPENSE")).map((c) => c.id));
    setForm((prev) => {
      const next = { ...prev };
      if (typeof parsed.amount === "number" && Number.isFinite(parsed.amount) && parsed.amount > 0) next.amount = String(Math.round(parsed.amount * 100) / 100);
      if (typeof parsed.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.date)) next.date = parsed.date;
      if (parsed.accountId && accountIds.has(parsed.accountId)) next.accountId = parsed.accountId;
      if (type === "TRANSFER") {
        if (parsed.toAccountId && accountIds.has(parsed.toAccountId) && parsed.toAccountId !== (parsed.accountId || next.accountId)) next.toAccountId = parsed.toAccountId;
        next.chartAccountId = "";
      } else {
        const coaId = parsed.chartAccountId || parsed.categoryId;
        if (coaId && coaIds.has(coaId)) {
          next.chartAccountId = coaId;
          const b = (budgets as any[]).find((x: any) => (x.chartAccountId || x.categoryId) === coaId);
          next.budgetId = b?.id || "";
        }
        next.toAccountId = "";
      }
      if (typeof parsed.description === "string" && parsed.description.trim()) next.description = parsed.description.trim().slice(0, 120);
      if (typeof parsed.note === "string") next.note = parsed.note.trim().slice(0, 200);
      return next;
    });
  }

  async function parseVoiceText(text: string) {
    const clean = text.trim();
    if (!clean || !type) return;
    try {
      setParsing(true);
      setVoiceError(null);
      const res = await api.post<ParseResult>("/ai/parse-transaction", { text: clean, type, locale });
      applyParsed(res);
    } catch (err) {
      setVoiceError(err instanceof Error ? err.message : "Failed to parse voice input");
    } finally {
      setParsing(false);
    }
  }

  function startVoice() {
    if (!type) {
      setVoiceError(locale === "id" ? "Pilih tipe transaksi dulu sebelum pakai voice." : "Select a transaction type first.");
      return;
    }
    if (canUseVoice === false) {
      setVoiceError(locale === "id" ? "Browser ini tidak mendukung voice input." : "This browser does not support voice input.");
      return;
    }
    setVoiceError(null);
    setSaved(false);
    finalTextRef.current = "";
    latestTextRef.current = "";
    setVoiceText("");
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new SR();
    recognitionRef.current = rec;
    rec.lang = locale === "id" ? "id-ID" : "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event: any) => {
      let interim = "";
      let finalText = "";
      for (let i = 0; i < event.results.length; i++) {
        const t = event.results[i][0]?.transcript || "";
        if (event.results[i].isFinal) finalText += t;
        else interim += t;
      }
      const combined = (finalText || interim).trim();
      if (finalText.trim()) finalTextRef.current = finalText.trim();
      if (combined) latestTextRef.current = combined;
      setVoiceText(combined);
    };
    rec.onerror = (e: any) => {
      if (e?.error === "no-speech") setVoiceError(locale === "id" ? "Tidak ada suara terdeteksi." : "No speech detected.");
      else if (e?.error === "not-allowed") setVoiceError(locale === "id" ? "Izin mikrofon ditolak." : "Microphone permission denied.");
      else setVoiceError(locale === "id" ? "Gagal merekam suara." : "Voice input failed.");
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
      const text = (finalTextRef.current || latestTextRef.current).trim();
      if (text) void parseVoiceText(text);
    };
    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
      setVoiceError(locale === "id" ? "Gagal memulai voice input." : "Could not start voice input.");
    }
  }

  function stopVoice() {
    try { recognitionRef.current?.stop?.(); } catch {}
  }

  async function submit() {
    if (!type) return;
    try {
      setSaving(true);
      setError(null);
      await api.post("/transactions", {
        accountId: form.accountId,
        toAccountId: isTransfer ? (form.toAccountId || null) : null,
        chartAccountId: !isTransfer ? (form.chartAccountId || null) : null,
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

  const voiceHint = !type
    ? (locale === "id" ? "Pilih tipe transaksi dulu, lalu rekam suara. Contoh: \"makan siang 25000 dari BCA kategori Food hari ini\"." : "Choose transaction type first, then record. Example: \"Lunch 25 from BCA Food today\".")
    : (locale === "id" ? "Rekam suara, lalu otomatis diisi ke kolom yang cocok (hanya akun/COA yang sudah ada)." : "Record voice, then fields are auto-filled (only existing accounts/COA are used).");

  return (
    <AppShell active="/transactions" title={locale === "id" ? "Tambah Transaksi" : "Add Transaction"} subtitle={locale === "id" ? "Catat pemasukan, pengeluaran, atau transfer" : "Record a new income, expense, or transfer"}>
      <div className="flex items-center gap-3">
        <Link href="/transactions" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50" aria-label="Back to transactions">
          <IconArrowLeft size={18} stroke={1.8} />
        </Link>
        <div className="text-xs text-slate-500 md:text-sm">
          <Link href="/transactions" className="hover:text-slate-800">{locale === "id" ? "Transaksi" : "Transactions"}</Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="font-medium text-slate-700">{locale === "id" ? "Tambah transaksi" : "Add transaction"}</span>
        </div>
      </div>

      {saved ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-xs text-emerald-800 md:text-sm">
          <div className="flex items-center gap-2 font-medium"><IconCheck size={18} stroke={1.8} />{locale === "id" ? "Transaksi tersimpan." : "Transaction saved."}</div>
          <div className="mt-3 flex gap-2">
            <Button variant="primary" className="bg-emerald-700 hover:bg-emerald-800" onClick={() => reset()}>{locale === "id" ? "Tambah lagi" : "Add another"}</Button>
            <ButtonLink href="/transactions" className="border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50">{locale === "id" ? "Kembali ke daftar" : "Back to list"}</ButtonLink>
          </div>
        </div>
      ) : null}

      {error ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title={locale === "id" ? "Detail transaksi" : "Transaction details"} subtitle={locale === "id" ? "Isi manual atau pakai voice input." : "Fill manually or use voice input."} />
          <CardBody className="space-y-6">
            <div>
              <label className="text-xs font-medium text-slate-600 md:text-sm">{locale === "id" ? "Tipe transaksi" : "Transaction type"} <span className="text-rose-500">*</span></label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(["EXPENSE", "INCOME", "TRANSFER"] as TxType[]).map((t) => {
                  const active = type === t;
                  const activeClass = t === "EXPENSE" ? "border-rose-200 bg-rose-50 text-rose-700 ring-rose-100" : t === "INCOME" ? "border-emerald-200 bg-emerald-50 text-emerald-700 ring-emerald-100" : "border-slate-300 bg-slate-100 text-slate-800 ring-slate-200";
                  const label = locale === "id" ? (t === "EXPENSE" ? "Pengeluaran" : t === "INCOME" ? "Pemasukan" : "Transfer") : t.toLowerCase();
                  return (
                    <button key={t} type="button" onClick={() => { setType(t); setForm((p) => ({ ...p, chartAccountId: "", toAccountId: "", budgetId: "" })); setVoiceError(null); }} className={`rounded-xl border px-4 py-3 text-xs font-medium capitalize transition md:text-sm ${active ? `${activeClass} ring-1 ring-inset` : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                      {label}
                    </button>
                  );
                })}
              </div>
              {!type ? <p className="mt-2 text-[11px] text-amber-700 md:text-xs">{locale === "id" ? "Pilih tipe dulu untuk mengaktifkan voice & validasi field." : "Select type first to enable voice and field validation."}</p> : null}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-900 md:text-sm">{locale === "id" ? "Input suara (AI)" : "Voice input (AI)"}</p>
                  <p className="mt-1 text-[11px] text-slate-500 md:text-xs">{voiceHint}</p>
                </div>
                <Button type="button" variant={listening ? "secondary" : "primary"} onClick={listening ? stopVoice : startVoice} disabled={parsing || (!listening && !type)}>
                  {listening ? <IconPlayerStop size={16} stroke={1.8} /> : <IconMicrophone size={16} stroke={1.8} />}
                  <span className="ml-2">{listening ? (locale === "id" ? "Stop" : "Stop") : (parsing ? (locale === "id" ? "Menganalisis..." : "Analyzing...") : (locale === "id" ? "Mulai bicara" : "Start voice"))}</span>
                </Button>
              </div>
              {voiceText ? <p className="mt-3 rounded-lg bg-white px-3 py-2 text-xs text-slate-700 ring-1 ring-slate-200 md:text-sm"><span className="font-medium text-slate-500">{locale === "id" ? "Teks:" : "Text:"} </span>{voiceText}</p> : null}
              {voiceError ? <p className="mt-2 text-xs text-rose-600 md:text-sm">{voiceError}</p> : null}
              {canUseVoice === false ? <p className="mt-2 text-[11px] text-amber-700 md:text-xs">{locale === "id" ? "Browser tidak mendukung Speech Recognition. Gunakan Chrome/Edge." : "Speech Recognition not supported. Use Chrome/Edge."}</p> : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={locale === "id" ? "Jumlah" : "Amount"} required>
                <p className="mb-1.5 text-[11px] font-medium text-slate-500 md:text-xs">
                  {form.amount ? formatCurrency(Number(form.amount || 0)) : `${currencySymbol} 0`}
                </p>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 md:text-sm">{currencySymbol}</span>
                  <Input type="number" min="0" step="any" placeholder="0" className="pl-14" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
              </Field>
              <Field label={locale === "id" ? "Tanggal" : "Date"} required><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={isTransfer ? (locale === "id" ? "Dari akun" : "From account") : (locale === "id" ? "Akun" : "Account")} required>
                <Select value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })} disabled={!type}>
                  <option value="">{locale === "id" ? "Pilih akun" : "Select account"}</option>
                  {accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                </Select>
              </Field>
              {isTransfer ? (
                <Field label={locale === "id" ? "Ke akun" : "To account"} required>
                  <Select value={form.toAccountId} onChange={(e) => setForm({ ...form, toAccountId: e.target.value })} disabled={!type}>
                    <option value="">{locale === "id" ? "Pilih akun tujuan" : "Select destination account"}</option>
                    {accounts.filter((a) => a.id !== form.accountId).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </Select>
                </Field>
              ) : type === "EXPENSE" ? (
                <Field label={locale === "id" ? "Budget" : "Budget"}>
                  <Select value={form.budgetId} onChange={(e) => {
                    const id = e.target.value;
                    const b: any = (budgets as any[]).find((x: any) => x.id === id);
                    setForm({ ...form, budgetId: id, chartAccountId: b?.chartAccountId || b?.categoryId || "" });
                  }} disabled={!type}>
                    <option value="">{locale === "id" ? "Pilih budget" : "Select budget"}</option>
                    {expenseBudgets.map((b: any) => <option key={b.id} value={b.id}>{b.name || b.chartAccount || b.category}{b.chartAccount || b.category ? ` (${b.chartAccount || b.category})` : ""}</option>)}
                  </Select>
                  {expenseBudgets.length === 0 ? <p className="mt-1 text-xs text-slate-500">{locale === "id" ? "Belum ada budget. Buat dulu di menu Budgets." : "No budgets yet. Create one in Budgets."}</p> : null}
                </Field>
              ) : (
                <Field label={locale === "id" ? "COA (Pemasukan)" : "COA (Income)"}>
                  <Select value={form.chartAccountId} onChange={(e) => setForm({ ...form, chartAccountId: e.target.value, budgetId: "" })} disabled={!type}>
                    <option value="">{locale === "id" ? "Pilih akun COA" : "Select COA account"}</option>
                    {filteredCoa.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
                  </Select>
                </Field>
              )}
            </div>

            <Field label={locale === "id" ? "Deskripsi" : "Description"} required><Input type="text" placeholder={locale === "id" ? "contoh: Makan siang" : "e.g. Groceries at supermarket"} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
            <Field label={locale === "id" ? "Catatan (opsional)" : "Notes (optional)"}><Textarea rows={3} placeholder={locale === "id" ? "Tambah catatan..." : "Add a note..."} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></Field>
          </CardBody>

          <CardFooter className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <ButtonLink href="/transactions">{locale === "id" ? "Batal" : "Cancel"}</ButtonLink>
            <Button variant="primary" onClick={submit} disabled={saving || !type || !form.accountId || !form.amount || !form.date || !form.description || (isTransfer && !form.toAccountId)}>
              {saving ? (locale === "id" ? "Menyimpan..." : "Saving...") : (locale === "id" ? "Simpan transaksi" : "Save transaction")}
            </Button>
          </CardFooter>
        </Card>

        <aside className="space-y-6">
          <Card className="p-5">
            <h3 className="text-xs font-semibold text-slate-900 md:text-sm">{locale === "id" ? "Tips suara" : "Voice tips"}</h3>
            <ul className="mt-3 space-y-3 text-xs text-slate-600 md:text-sm">
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>{locale === "id" ? "Pilih tipe transaksi dulu (Wajib)." : "Choose transaction type first (required)."}</span></li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>{locale === "id" ? "Sebutkan jumlah, akun, kategori, tanggal, dan deskripsi." : "Mention amount, account, category, date, and description."}</span></li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" /><span>{locale === "id" ? "AI hanya mengisi dari akun/COA yang sudah ada." : "AI fills only from existing accounts/COA."}</span></li>
            </ul>
          </Card>
          <Card className="bg-slate-50 p-5">
            <h3 className="text-xs font-semibold text-slate-900 md:text-sm">{locale === "id" ? "Ringkasan" : "Summary"}</h3>
            <div className="mt-3 space-y-2 text-xs md:text-sm">
              <div className="flex items-center justify-between"><span className="text-slate-500">{locale === "id" ? "Tipe" : "Type"}</span><span className="font-medium capitalize text-slate-800">{type ? type.toLowerCase() : "-"}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">Status</span><span className="font-medium text-slate-800">{saved ? (locale === "id" ? "Tersimpan" : "Saved") : "Draft"}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">{locale === "id" ? "Mata uang" : "Currency"}</span><span className="font-medium text-slate-800">{currency}</span></div>
              <div className="flex items-center justify-between"><span className="text-slate-500">{locale === "id" ? "Jumlah" : "Amount"}</span><span className="font-medium text-slate-800">{form.amount ? formatCurrency(Number(form.amount || 0)) : "-"}</span></div>
            </div>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
