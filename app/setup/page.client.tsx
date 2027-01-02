"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { IconCheck, IconLoader2, IconPlus, IconTrash } from "@tabler/icons-react";
import { api } from "@/lib/api";
import { useAppData } from "@/lib/finance";
import { useLocale } from "@/lib/i18n";
import { BrandLockup } from "@/components/ui/Brand";

type CoaType = "ASSET" | "LIABILITY" | "EQUITY" | "INCOME" | "EXPENSE";
type TxKind = "INCOME" | "EXPENSE" | "TRANSFER";
type NormalBalance = "DEBIT" | "CREDIT";
type AccountType = "BANK" | "CASH" | "E_WALLET" | "OTHER";
type LiabilityType = "LOAN" | "REVOLVING" | "OTHER";

type CoaItem = { id: string; code: string; name: string; type: CoaType; normalBalance: NormalBalance; selected: boolean };
type CategoryItem = { id: string; name: string; kind: TxKind; selected: boolean };
type BudgetItem = { id: string; name: string; categoryName: string; selected: boolean; amount: string; periodValue: string; periodUnit: 'DAY'|'WEEK'|'MONTH'|'YEAR' };
type AccountItem = { id: string; name: string; type: AccountType; openingBalance: string; selected: boolean };
type AssetItem = { id: string; name: string; category: string; currentValue: string; selected: boolean };
type LiabilityItem = { id: string; name: string; type: LiabilityType; outstanding: string; dueDate: string; selected: boolean };

const FOCUS_PRESETS = {
  personal: {
    label: { en: "Personal", id: "Personal" },
    coa: [
      { code: "1000", name: "Cash & Bank", type: "ASSET", normalBalance: "DEBIT" },
      { code: "1100", name: "Savings", type: "ASSET", normalBalance: "DEBIT" },
      { code: "2000", name: "Credit Card", type: "LIABILITY", normalBalance: "CREDIT" },
      { code: "3000", name: "Opening Balance Equity", type: "EQUITY", normalBalance: "CREDIT" },
      { code: "4000", name: "Salary Income", type: "INCOME", normalBalance: "CREDIT" },
      { code: "4100", name: "Other Income", type: "INCOME", normalBalance: "CREDIT" },
      { code: "5000", name: "Living Expenses", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5100", name: "Transport", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5200", name: "Subscriptions", type: "EXPENSE", normalBalance: "DEBIT" },
    ],
    categories: [
      { name: "Salary", kind: "INCOME" }, { name: "Bonus", kind: "INCOME" }, { name: "Food", kind: "EXPENSE" },
      { name: "Transport", kind: "EXPENSE" }, { name: "Housing", kind: "EXPENSE" }, { name: "Utilities", kind: "EXPENSE" },
      { name: "Subscription", kind: "EXPENSE" }, { name: "Transfer", kind: "TRANSFER" },
    ],
    accounts: [{ name: "Main Bank", type: "BANK" }, { name: "Cash Wallet", type: "CASH" }, { name: "E-Wallet", type: "E_WALLET" }],
    assets: [{ name: "Emergency Fund", category: "Cash" }, { name: "Laptop/Phone", category: "Device" }],
  },
  freelancer: {
    label: { en: "Freelancer", id: "Freelancer" },
    coa: [
      { code: "1000", name: "Cash & Bank", type: "ASSET", normalBalance: "DEBIT" },
      { code: "1100", name: "Accounts Receivable", type: "ASSET", normalBalance: "DEBIT" },
      { code: "2000", name: "Tax Payable", type: "LIABILITY", normalBalance: "CREDIT" },
      { code: "3000", name: "Owner Equity", type: "EQUITY", normalBalance: "CREDIT" },
      { code: "4000", name: "Service Income", type: "INCOME", normalBalance: "CREDIT" },
      { code: "5000", name: "Software & Tools", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5100", name: "Marketing", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5200", name: "Office/Internet", type: "EXPENSE", normalBalance: "DEBIT" },
    ],
    categories: [
      { name: "Project Income", kind: "INCOME" }, { name: "Retainer", kind: "INCOME" }, { name: "Software", kind: "EXPENSE" },
      { name: "Internet", kind: "EXPENSE" }, { name: "Marketing", kind: "EXPENSE" }, { name: "Tax", kind: "EXPENSE" },
      { name: "Transfer", kind: "TRANSFER" },
    ],
    accounts: [{ name: "Business Bank", type: "BANK" }, { name: "E-Wallet", type: "E_WALLET" }],
    assets: [{ name: "Work Laptop", category: "Device" }, { name: "Client Receivables", category: "Receivable" }],
  },
  business: {
    label: { en: "Small Business", id: "Bisnis Kecil" },
    coa: [
      { code: "1000", name: "Cash & Bank", type: "ASSET", normalBalance: "DEBIT" },
      { code: "1200", name: "Inventory", type: "ASSET", normalBalance: "DEBIT" },
      { code: "2000", name: "Accounts Payable", type: "LIABILITY", normalBalance: "CREDIT" },
      { code: "2100", name: "Loan", type: "LIABILITY", normalBalance: "CREDIT" },
      { code: "3000", name: "Owner Equity", type: "EQUITY", normalBalance: "CREDIT" },
      { code: "4000", name: "Sales Revenue", type: "INCOME", normalBalance: "CREDIT" },
      { code: "5000", name: "Cost of Goods Sold", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5100", name: "Operating Expense", type: "EXPENSE", normalBalance: "DEBIT" },
    ],
    categories: [
      { name: "Sales", kind: "INCOME" }, { name: "Other Income", kind: "INCOME" }, { name: "Supplies", kind: "EXPENSE" },
      { name: "Rent", kind: "EXPENSE" }, { name: "Payroll", kind: "EXPENSE" }, { name: "Utilities", kind: "EXPENSE" },
      { name: "Transfer", kind: "TRANSFER" },
    ],
    accounts: [{ name: "Operating Bank", type: "BANK" }, { name: "Petty Cash", type: "CASH" }],
    assets: [{ name: "Inventory", category: "Inventory" }, { name: "Equipment", category: "Equipment" }],
  },
  student: {
    label: { en: "Student", id: "Pelajar/Mahasiswa" },
    coa: [
      { code: "1000", name: "Cash & Bank", type: "ASSET", normalBalance: "DEBIT" },
      { code: "2000", name: "Student Loan", type: "LIABILITY", normalBalance: "CREDIT" },
      { code: "3000", name: "Opening Balance Equity", type: "EQUITY", normalBalance: "CREDIT" },
      { code: "4000", name: "Allowance/Income", type: "INCOME", normalBalance: "CREDIT" },
      { code: "5000", name: "Food", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5100", name: "Transport", type: "EXPENSE", normalBalance: "DEBIT" },
      { code: "5200", name: "Education", type: "EXPENSE", normalBalance: "DEBIT" },
    ],
    categories: [
      { name: "Allowance", kind: "INCOME" }, { name: "Part-time Income", kind: "INCOME" }, { name: "Food", kind: "EXPENSE" },
      { name: "Transport", kind: "EXPENSE" }, { name: "Books/Course", kind: "EXPENSE" }, { name: "Fun", kind: "EXPENSE" },
      { name: "Transfer", kind: "TRANSFER" },
    ],
    accounts: [{ name: "Bank Account", type: "BANK" }, { name: "E-Wallet", type: "E_WALLET" }, { name: "Cash", type: "CASH" }],
    assets: [{ name: "Savings", category: "Cash" }, { name: "Laptop", category: "Device" }],
  },
} as const;

type FocusKey = keyof typeof FOCUS_PRESETS;
function uid() { return Math.random().toString(36).slice(2, 10); }
function mkCoa(rows: readonly any[]): CoaItem[] { return rows.map((r) => ({ id: uid(), ...r, selected: true })); }
function mkCat(rows: readonly any[]): CategoryItem[] { return rows.map((r) => ({ id: uid(), ...r, selected: true })); }
function mkAcct(rows: readonly any[]): AccountItem[] { return rows.map((r) => ({ id: uid(), ...r, openingBalance: "", selected: true })); }
function mkAsset(rows: readonly any[]): AssetItem[] { return rows.map((r) => ({ id: uid(), ...r, currentValue: "", selected: true })); }

export default function SetupPageClient() {
  const { locale } = useLocale();
  const { user, loading, refresh } = useAppData();
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next");
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";

  const [focus, setFocus] = useState<FocusKey>("personal");
  const [name, setName] = useState("");
  const [workspaceName, setWorkspaceName] = useState("Personal");
  const [baseCurrency, setBaseCurrency] = useState("IDR");
  const [profileLocale, setProfileLocale] = useState<"en" | "id">("en");
  const [timezone, setTimezone] = useState("Asia/Jakarta");
  const [coa, setCoa] = useState<CoaItem[]>(mkCoa(FOCUS_PRESETS.personal.coa));
  const [categories, setCategories] = useState<CategoryItem[]>(mkCat(FOCUS_PRESETS.personal.categories));
  const [accounts, setAccounts] = useState<AccountItem[]>(mkAcct(FOCUS_PRESETS.personal.accounts));
  const [assets, setAssets] = useState<AssetItem[]>(mkAsset(FOCUS_PRESETS.personal.assets));
  const [hasLiability, setHasLiability] = useState(false);
  const [liabilities, setLiabilities] = useState<LiabilityItem[]>([{ id: uid(), name: "", type: "OTHER", outstanding: "", dueDate: "", selected: true }]);
  const [budgetRows, setBudgetRows] = useState<BudgetItem[]>(FOCUS_PRESETS.personal.categories.filter((c:any)=>c.kind==='EXPENSE').map((c:any)=>({ id: uid(), name: c.name, categoryName: c.name, selected: true, amount: '', periodValue: '1', periodUnit: 'MONTH' as const })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace(`/login?next=${encodeURIComponent("/setup")}`);
    if (!loading && user?.setupCompleted) router.replace(safeNext);
  }, [loading, user, router, safeNext]);

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setWorkspaceName(user.workspaceName || "Personal");
    setBaseCurrency(user.baseCurrency || "IDR");
    setProfileLocale(((user.locale as "en" | "id") || (locale as "en" | "id") || "en"));
    setTimezone(user.timezone || "Asia/Jakarta");
  }, [user, locale]);

  function applyFocus(key: FocusKey) {
    setFocus(key);
    const p = FOCUS_PRESETS[key];
    setCoa(mkCoa(p.coa));
    setCategories(mkCat(p.categories));
    setAccounts(mkAcct(p.accounts));
    setAssets(mkAsset(p.assets));
    const expense = p.categories.filter((c:any)=>c.kind==='EXPENSE').map((c:any)=>({ id: uid(), name: c.name, categoryName: c.name, selected: true, amount: '', periodValue: '1', periodUnit: 'MONTH' as const }));
    setBudgetRows(expense);
  }

  const expenseCategories = useMemo(() => categories.filter((c) => c.selected && c.kind === "EXPENSE" && c.name.trim()), [categories]);
  useEffect(() => {
    setBudgetRows((prev) => {
      const byName = new Map(prev.map((r) => [r.categoryName.trim().toLowerCase(), r]));
      const next: BudgetItem[] = [];
      for (const c of expenseCategories) {
        const k = c.name.trim().toLowerCase();
        const ex = byName.get(k);
        next.push({ id: ex?.id || uid(), name: ex?.name || c.name.trim(), categoryName: c.name.trim(), selected: ex ? !!ex.selected : true, amount: ex?.amount || "", periodValue: ex?.periodValue || "1", periodUnit: (ex?.periodUnit || "MONTH") as any });
      }
      // keep custom rows user added that don't match an expense category name (or empty rows)
      for (const r of prev) {
        const k = r.categoryName.trim().toLowerCase();
        if (!k || !expenseCategories.some((c) => c.name.trim().toLowerCase() === k)) next.push(r);
      }
      // de-dupe by id
      const seen = new Set<string>();
      return next.filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
    });
  }, [expenseCategories]);

  const t = (en: string, id: string) => (profileLocale === "id" ? id : en);
  function toggleRow<T extends { id: string; selected: boolean }>(rows: T[], id: string, setRows: (v: T[]) => void) { setRows(rows.map((r) => (r.id === id ? { ...r, selected: !r.selected } : r))); }
  function updRow<T extends { id: string }>(rows: T[], id: string, patch: Partial<T>, setRows: (v: T[]) => void) { setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r))); }
  function rmRow<T extends { id: string }>(rows: T[], id: string, setRows: (v: T[]) => void) { setRows(rows.filter((r) => r.id !== id)); }

  async function submit() {
    if (busy) return;
    setError(null);
    if (!name.trim()) { setError(t("Name is required.", "Nama wajib diisi.")); return; }
    const budgets = budgetRows.filter((b) => b.selected && Number(b.amount || 0) > 0 && b.categoryName.trim()).map((b) => ({ name: (b.name || b.categoryName).trim(), categoryName: b.categoryName.trim(), amount: Number(b.amount || 0), periodUnit: b.periodUnit || 'MONTH', periodValue: Math.max(1, Number(b.periodValue || 1)) }));
    const payload = {
      profile: { name: name.trim(), workspaceName: workspaceName.trim() || "Personal", baseCurrency: baseCurrency.trim() || "IDR", locale: profileLocale, timezone: timezone.trim() || "Asia/Jakarta" },
      focus,
      chartAccounts: coa.filter((r) => r.selected && r.code.trim() && r.name.trim()).map((r) => ({ code: r.code.trim(), name: r.name.trim(), type: r.type, normalBalance: r.normalBalance })),
      categories: categories.filter((r) => r.selected && r.name.trim()).map((r) => ({ name: r.name.trim(), kind: r.kind })),
      budgets,
      accounts: accounts.filter((r) => r.selected && r.name.trim()).map((r) => ({ name: r.name.trim(), type: r.type, currency: baseCurrency.trim() || "IDR", openingBalance: Number(r.openingBalance || 0) })),
      assets: assets.filter((r) => r.selected && r.name.trim()).map((r) => ({ name: r.name.trim(), category: r.category.trim() || "General", currentValue: Number(r.currentValue || 0) })),
      liabilities: hasLiability ? liabilities.filter((r) => r.selected && r.name.trim()).map((r) => ({ name: r.name.trim(), type: r.type, outstanding: Number(r.outstanding || 0), dueDate: r.dueDate || undefined })) : [],
    };
    setBusy(true);
    try {
      await api.post("/users/setup", payload);
      setDone(true);
      await refresh();
      router.replace(safeNext);
      router.refresh();
    } catch (e: any) {
      setError(e?.message || t("Failed to save setup.", "Gagal menyimpan setup."));
    } finally {
      setBusy(false);
    }
  }

  if (loading || !user || user.setupCompleted) return <div className="min-h-screen bg-[#F7F8FA]" />;

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <BrandLockup className="flex min-w-0 items-center gap-3" />
          <div className="text-right">
            <p className="text-xs font-medium text-slate-500">{t("First-time setup", "Setup awal")}</p>
            <p className="text-sm font-semibold text-slate-900">{t("Seed your workspace", "Siapkan data awal")}</p>
          </div>
        </div>
      </div>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{t("Welcome", "Selamat datang")}</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{t("Set up your finance workspace", "Atur workspace keuanganmu")}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">{t("Choose a template, customize it, then click Seed at the bottom. Nothing is created until you click Seed.", "Pilih template, sesuaikan, lalu klik Seed di bagian bawah. Tidak ada data yang dibuat sebelum kamu klik Seed.")}</p>
        </div>
        {error ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">{t("1. Personalization", "1. Personalisasi")}</h2>
              <p className="mt-1 text-sm text-slate-500">{t("Your Google account is connected. Email is read-only.", "Akun Google kamu sudah terhubung. Email tidak bisa diubah.")}</p>
            </div>
            {user.avatarUrl ? <img src={user.avatarUrl} alt={name || user.email} referrerPolicy="no-referrer" className="h-12 w-12 rounded-full object-cover ring-1 ring-slate-200" /> : null}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">{t("Display name", "Nama tampilan")}</span><input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10" /></label>
            <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">Email</span><input value={user.email} readOnly className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500" /></label>
            <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">{t("Workspace name", "Nama workspace")}</span><input value={workspaceName} onChange={(e) => setWorkspaceName(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10" /></label>
            <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">{t("Base currency", "Mata uang dasar")}</span><input value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value.toUpperCase())} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10" /></label>
            <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">{t("Language", "Bahasa")}</span><select value={profileLocale} onChange={(e) => setProfileLocale(e.target.value as any)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"><option value="en">English</option><option value="id">Indonesia</option></select></label>
            <label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">Timezone</span><input value={timezone} onChange={(e) => setTimezone(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10" /></label>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">{t("2. Focus template", "2. Template fokus")}</h2>
          <p className="mt-1 text-sm text-slate-500">{t("Pick a starting point. You can still customize everything below.", "Pilih titik awal. Semua tetap bisa kamu ubah di bawah.")}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(FOCUS_PRESETS) as FocusKey[]).map((key) => {
              const active = focus === key;
              return (
                <button key={key} type="button" onClick={() => applyFocus(key)} className={`rounded-xl border px-4 py-4 text-left transition ${active ? "border-teal-600 bg-teal-50 ring-1 ring-teal-600" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"}`}>
                  <div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold text-slate-900">{FOCUS_PRESETS[key].label[profileLocale]}</span>{active ? <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-teal-700 text-white"><IconCheck size={12} /></span> : null}</div>
                  <p className="mt-2 text-xs text-slate-500">{FOCUS_PRESETS[key].categories.length} categories · {FOCUS_PRESETS[key].accounts.length} accounts</p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-semibold text-slate-900">{t("3. Chart of Accounts (COA) seeding", "3. Seeding Chart of Accounts (COA)")}</h2><p className="mt-1 text-sm text-slate-500">{t("Select COA rows to create. You can edit or add custom rows.", "Pilih baris COA yang akan dibuat. Kamu bisa edit atau tambah baris custom.")}</p></div>
            <button type="button" onClick={() => setCoa([...coa, { id: uid(), code: "", name: "", type: "EXPENSE", normalBalance: "DEBIT", selected: true }])} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><IconPlus size={16} />{t("Add COA", "Tambah COA")}</button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead><tr className="border-b border-slate-200 text-left text-xs text-slate-500"><th className="py-2 pr-3">{t("Use", "Pakai")}</th><th className="py-2 pr-3">Code</th><th className="py-2 pr-3">{t("Name", "Nama")}</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">Normal</th><th className="py-2"></th></tr></thead>
              <tbody>
                {coa.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 align-middle">
                    <td className="py-2 pr-3"><input type="checkbox" checked={row.selected} onChange={() => toggleRow(coa, row.id, setCoa)} className="h-4 w-4 rounded border-slate-300 text-teal-700" /></td>
                    <td className="py-2 pr-3"><input value={row.code} onChange={(e) => updRow(coa, row.id, { code: e.target.value }, setCoa)} className="w-24 rounded-md border border-slate-200 px-2 py-1.5 text-sm" /></td>
                    <td className="py-2 pr-3"><input value={row.name} onChange={(e) => updRow(coa, row.id, { name: e.target.value }, setCoa)} className="w-full min-w-[180px] rounded-md border border-slate-200 px-2 py-1.5 text-sm" /></td>
                    <td className="py-2 pr-3"><select value={row.type} onChange={(e) => updRow(coa, row.id, { type: e.target.value as any }, setCoa)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm"><option value="ASSET">ASSET</option><option value="LIABILITY">LIABILITY</option><option value="EQUITY">EQUITY</option><option value="INCOME">INCOME</option><option value="EXPENSE">EXPENSE</option></select></td>
                    <td className="py-2 pr-3"><select value={row.normalBalance} onChange={(e) => updRow(coa, row.id, { normalBalance: e.target.value as any }, setCoa)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm"><option value="DEBIT">DEBIT</option><option value="CREDIT">CREDIT</option></select></td>
                    <td className="py-2"><button type="button" onClick={() => rmRow(coa, row.id, setCoa)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"><IconTrash size={15} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-semibold text-slate-900">{t("4. Category seeding", "4. Seeding kategori")}</h2><p className="mt-1 text-sm text-slate-500">{t("Pick categories to create. Expense categories can be budgeted next.", "Pilih kategori yang akan dibuat. Kategori expense bisa diberi budget berikutnya.")}</p></div>
            <button type="button" onClick={() => setCategories([...categories, { id: uid(), name: "", kind: "EXPENSE", selected: true }])} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><IconPlus size={16} />{t("Add category", "Tambah kategori")}</button>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {categories.map((row) => (
              <div key={row.id} className={`rounded-xl border p-3 ${row.selected ? "border-teal-200 bg-teal-50/40" : "border-slate-200 bg-white"}`}>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={row.selected} onChange={() => toggleRow(categories, row.id, setCategories)} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
                  <input value={row.name} onChange={(e) => updRow(categories, row.id, { name: e.target.value }, setCategories)} className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-sm" placeholder={t("Category name", "Nama kategori")} />
                  <select value={row.kind} onChange={(e) => updRow(categories, row.id, { kind: e.target.value as any }, setCategories)} className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-sm"><option value="EXPENSE">Expense</option><option value="INCOME">Income</option><option value="TRANSFER">Transfer</option></select>
                  <button type="button" onClick={() => rmRow(categories, row.id, setCategories)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"><IconTrash size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-semibold text-slate-900">{t("5. Budget seeding", "5. Seeding budget")}</h2><p className="mt-1 text-sm text-slate-500">{t("Create budget names freely, then pick a category to group/calculate spending. Custom period supported.", "Buat nama budget bebas, lalu pilih kategori untuk mengelompokkan/menghitung pengeluaran. Periode custom didukung.")}</p></div>
            <button type="button" onClick={() => setBudgetRows((prev) => [...prev, { id: uid(), name: "", categoryName: expenseCategories[0]?.name || categories.find((c)=>c.kind==='EXPENSE')?.name || "", selected: true, amount: "", periodValue: "1", periodUnit: "MONTH" }])} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><IconPlus size={16} />{t("Add budget", "Tambah budget")}</button>
          </div>
          <div className="mt-4 space-y-3">
            <datalist id="setup-budget-categories">{categories.filter((c)=>c.kind==='EXPENSE' && c.name.trim()).map((c)=><option key={c.id} value={c.name} />)}</datalist>
            {budgetRows.length === 0 ? <p className="text-sm text-slate-500">{t("No budget rows yet.", "Belum ada baris budget.")}</p> : budgetRows.map((b) => (
              <div key={b.id} className={`grid gap-2 rounded-xl border p-3 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_110px_140px_minmax(0,1fr)_auto] lg:items-center ${b.selected ? "border-teal-200 bg-teal-50/40" : "border-slate-200 bg-white"}`}>
                <input type="checkbox" checked={!!b.selected} onChange={(e) => updRow(budgetRows, b.id, { selected: e.target.checked }, setBudgetRows)} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
                <input value={b.name} onChange={(e) => updRow(budgetRows, b.id, { name: e.target.value, selected: true }, setBudgetRows)} placeholder={t("Budget name (free)", "Nama budget (bebas)")} className="min-w-0 rounded-md border border-slate-200 bg-white px-2 py-2 text-sm" />
                <input value={b.categoryName} onChange={(e) => updRow(budgetRows, b.id, { categoryName: e.target.value, selected: true }, setBudgetRows)} list="setup-budget-categories" placeholder={t("Category (grouping)", "Kategori (pengelompokan)")} className="min-w-0 rounded-md border border-slate-200 bg-white px-2 py-2 text-sm" />
                <input value={b.periodValue} onChange={(e) => updRow(budgetRows, b.id, { periodValue: e.target.value, selected: true }, setBudgetRows)} className="rounded-md border border-slate-200 px-3 py-2 text-sm" inputMode="numeric" placeholder="1" />
                <select value={b.periodUnit} onChange={(e) => updRow(budgetRows, b.id, { periodUnit: e.target.value as any, selected: true }, setBudgetRows)} className="rounded-md border border-slate-200 bg-white px-2 py-2 text-sm">
                  <option value="DAY">{t("Day(s)", "Hari")}</option>
                  <option value="WEEK">{t("Week(s)", "Minggu")}</option>
                  <option value="MONTH">{t("Month(s)", "Bulan")}</option>
                  <option value="YEAR">{t("Year(s)", "Tahun")}</option>
                </select>
                <input value={b.amount} onChange={(e) => updRow(budgetRows, b.id, { amount: e.target.value, selected: true }, setBudgetRows)} className="rounded-md border border-slate-200 px-3 py-2 text-sm" placeholder={t("Budget amount", "Nominal budget")} inputMode="numeric" />
                <button type="button" onClick={() => rmRow(budgetRows, b.id, setBudgetRows)} className="justify-self-start rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"><IconTrash size={15} /></button>
              </div>
            ))}
            <p className="text-xs text-slate-500">{t("Budget name is free. Category groups spending (spent is calculated from transactions in that category). Examples: 1 day, 7 days, 15 days, 1 month, 3 months.", "Nama budget bebas. Kategori mengelompokkan pengeluaran (terpakai dihitung dari transaksi kategori itu). Contoh: 1 hari, 7 hari, 15 hari, 1 bulan, 3 bulan.")}</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-semibold text-slate-900">{t("6. Account list seeding", "6. Seeding daftar akun")}</h2><p className="mt-1 text-sm text-slate-500">{t("Select accounts to create now. Opening balance is optional.", "Pilih akun yang akan dibuat sekarang. Saldo awal opsional.")}</p></div>
            <button type="button" onClick={() => setAccounts([...accounts, { id: uid(), name: "", type: "BANK", openingBalance: "", selected: true }])} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><IconPlus size={16} />{t("Add account", "Tambah akun")}</button>
          </div>
          <div className="mt-4 space-y-3">
            {accounts.map((row) => (
              <div key={row.id} className="grid gap-2 rounded-xl border border-slate-200 p-3 sm:grid-cols-[auto_1fr_160px_180px_auto] sm:items-center">
                <input type="checkbox" checked={row.selected} onChange={() => toggleRow(accounts, row.id, setAccounts)} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
                <input value={row.name} onChange={(e) => updRow(accounts, row.id, { name: e.target.value }, setAccounts)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Account name", "Nama akun")} />
                <select value={row.type} onChange={(e) => updRow(accounts, row.id, { type: e.target.value as any }, setAccounts)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm"><option value="BANK">Bank</option><option value="CASH">Cash</option><option value="E_WALLET">E-Wallet</option><option value="OTHER">Other</option></select>
                <input value={row.openingBalance} onChange={(e) => updRow(accounts, row.id, { openingBalance: e.target.value }, setAccounts)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Opening balance", "Saldo awal")} inputMode="numeric" />
                <button type="button" onClick={() => rmRow(accounts, row.id, setAccounts)} className="justify-self-start rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"><IconTrash size={15} /></button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-semibold text-slate-900">{t("7. Asset seeding", "7. Seeding aset")}</h2><p className="mt-1 text-sm text-slate-500">{t("Optional starter assets. You can skip or customize.", "Aset awal opsional. Bisa dilewati atau disesuaikan.")}</p></div>
            <button type="button" onClick={() => setAssets([...assets, { id: uid(), name: "", category: "General", currentValue: "", selected: true }])} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><IconPlus size={16} />{t("Add asset", "Tambah aset")}</button>
          </div>
          <div className="mt-4 space-y-3">
            {assets.map((row) => (
              <div key={row.id} className="grid gap-2 rounded-xl border border-slate-200 p-3 sm:grid-cols-[auto_1fr_180px_180px_auto] sm:items-center">
                <input type="checkbox" checked={row.selected} onChange={() => toggleRow(assets, row.id, setAssets)} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
                <input value={row.name} onChange={(e) => updRow(assets, row.id, { name: e.target.value }, setAssets)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Asset name", "Nama aset")} />
                <input value={row.category} onChange={(e) => updRow(assets, row.id, { category: e.target.value }, setAssets)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Category", "Kategori")} />
                <input value={row.currentValue} onChange={(e) => updRow(assets, row.id, { currentValue: e.target.value }, setAssets)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Value", "Nilai")} inputMode="numeric" />
                <button type="button" onClick={() => rmRow(assets, row.id, setAssets)} className="justify-self-start rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"><IconTrash size={15} /></button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-semibold text-slate-900">{t("8. Liabilities (optional)", "8. Kewajiban (opsional)")}</h2><p className="mt-1 text-sm text-slate-500">{t("Do you have liabilities now? If yes, add them. If not, skip.", "Punya kewajiban sekarang? Kalau ya, tambahkan. Kalau tidak, lewati.")}</p></div>
            <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700"><input type="checkbox" checked={hasLiability} onChange={(e) => setHasLiability(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-teal-700" />{t("I have liabilities", "Saya punya kewajiban")}</label>
          </div>
          {hasLiability ? (
            <div className="mt-4 space-y-3">
              <div className="flex justify-end"><button type="button" onClick={() => setLiabilities([...liabilities, { id: uid(), name: "", type: "OTHER", outstanding: "", dueDate: "", selected: true }])} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><IconPlus size={16} />{t("Add liability", "Tambah kewajiban")}</button></div>
              {liabilities.map((row) => (
                <div key={row.id} className="grid gap-2 rounded-xl border border-slate-200 p-3 sm:grid-cols-[auto_1fr_150px_160px_170px_auto] sm:items-center">
                  <input type="checkbox" checked={row.selected} onChange={() => toggleRow(liabilities, row.id, setLiabilities)} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
                  <input value={row.name} onChange={(e) => updRow(liabilities, row.id, { name: e.target.value }, setLiabilities)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Liability name", "Nama kewajiban")} />
                  <select value={row.type} onChange={(e) => updRow(liabilities, row.id, { type: e.target.value as any }, setLiabilities)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm"><option value="LOAN">Loan</option><option value="REVOLVING">Revolving</option><option value="OTHER">Other</option></select>
                  <input value={row.outstanding} onChange={(e) => updRow(liabilities, row.id, { outstanding: e.target.value }, setLiabilities)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" placeholder={t("Outstanding", "Sisa")} inputMode="numeric" />
                  <input type="date" value={row.dueDate} onChange={(e) => updRow(liabilities, row.id, { dueDate: e.target.value }, setLiabilities)} className="rounded-md border border-slate-200 px-2 py-1.5 text-sm" />
                  <button type="button" onClick={() => rmRow(liabilities, row.id, setLiabilities)} className="justify-self-start rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"><IconTrash size={15} /></button>
                </div>
              ))}
            </div>
          ) : <p className="mt-4 text-sm text-slate-500">{t("No liabilities will be created.", "Tidak ada kewajiban yang akan dibuat.")}</p>}
        </section>

        <div className="sticky bottom-4 z-10 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur">
          <div className="text-sm text-slate-600">
            <p className="font-medium text-slate-900">{t("Ready to seed?", "Siap melakukan seeding?")}</p>
            <p className="text-xs text-slate-500">{t("This will create the selected starter data once.", "Ini akan membuat data awal yang dipilih satu kali.")}</p>
          </div>
          <button type="button" onClick={submit} disabled={busy || done} className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60">
            {busy ? <IconLoader2 size={16} className="animate-spin" /> : null}
            <span>{busy ? t("Seeding...", "Memproses...") : t("Seed workspace", "Seed workspace")}</span>
          </button>
        </div>
      </main>
    </div>
  );
}
