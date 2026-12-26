"use client";

import { useMemo } from "react";
import { useAppData, type DashboardData } from "./data-context";
import { formatCurrency } from "@/components/format";

export type { AccountRow, TransactionRow, BudgetRow, AssetRow, LiabilityRow, CategoryRow, CashFlowPoint, BreakdownItem, DashboardData, UserProfile } from "./data-context";
export { DataProvider, useAppData } from "./data-context";

export type NavItem = {
  label: string;
  href: string;
  icon: "dashboard" | "accounts" | "transactions" | "budgets" | "assets" | "accounting" | "reports" | "settings";
};

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Accounts", href: "/accounts", icon: "accounts" },
  { label: "Transactions", href: "/transactions", icon: "transactions" },
  { label: "Budgets", href: "/budgets", icon: "budgets" },
  { label: "Assets & Liabilities", href: "/assets-liabilities", icon: "assets" },
  { label: "Accounting", href: "/accounting", icon: "accounting" },
  { label: "Reports", href: "/reports", icon: "reports" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

const empty: DashboardData = {
  kpis: { totalAssets: 0, totalLiabilities: 0, netWorth: 0, cashBank: 0, totalIncome: 0, totalExpense: 0, netIncome: 0, savingsRate: 0, cashCoverage: null },
  accounts: [], assets: [], liabilities: [], transactions: [], recentTransactions: [], upcomingPayments: [], budgets: [], categories: [], chartAccounts: [], cashFlow: [], expenseBreakdown: [], accountDistribution: [],
};

function n(v: unknown): number { const x = Number(v); return Number.isFinite(x) ? x : 0; }

export function useFinance() {
  const { data, user, loading, error, refresh, dataVersion } = useAppData();
  const d = data ?? empty;

  return useMemo(() => {
    const accounts = d.accounts;
    const transactions = d.transactions;
    const fixedAssets = d.assets;
    const liabilities = d.liabilities;
    const budgets = d.budgets;
    const categories = d.categories;

    const accountBalance = (name: string) => accounts.find((a) => a.name === name)?.balance ?? 0;
    const allAccountBalances = () => accounts.map((a) => ({ id: a.id, name: a.name, balance: a.balance }));
    const totalCashBank = () => d.kpis.cashBank;
    const totalIncome = () => d.kpis.totalIncome;
    const totalExpense = () => d.kpis.totalExpense;
    const netIncome = () => d.kpis.netIncome;
    const totalFixedAssets = () => fixedAssets.reduce((s, a) => s + n(a.value ?? a.currentValue), 0);
    const totalAssets = () => d.kpis.totalAssets;
    const totalLiabilities = () => d.kpis.totalLiabilities;
    const liabilityBalance = (name: string) => liabilities.find((l) => l.name === name)?.balance ?? 0;
    const netWorth = () => d.kpis.netWorth;
    const spentByCategory = (category: string) => {
      return transactions
        .filter((t) => t.type === "EXPENSE" && t.category === category)
        .reduce((s, t) => s + Math.abs(n(t.amount)), 0);
    };
    const incomeByCategory = (category: string) => {
      return transactions
        .filter((t) => t.type === "INCOME" && t.category === category)
        .reduce((s, t) => s + n(t.amount), 0);
    };
    const openingEquity = () => netWorth() - netIncome();
    const currentEquity = () => openingEquity() + netIncome();

    const recentTransactions = d.recentTransactions;
    const upcomingPayments = d.upcomingPayments.map((p: any) => {
      const dueDate = p.dueDate ?? p.due ?? "";
      const amountNum = n(p.amount);
      let status = "scheduled";
      if (dueDate) {
        const due = new Date(`${dueDate}T00:00:00Z`);
        const today = new Date();
        const todayUtc = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
        const diffDays = Math.round((due.getTime() - todayUtc.getTime()) / 86400000);
        if (diffDays < 0) status = "overdue";
        else if (diffDays <= 7) status = "due_soon";
      }
      return {
        id: p.id ?? p.name,
        name: p.name,
        due: dueDate,
        dueDate,
        amount: formatCurrency(amountNum),
        amountNum,
        status,
      };
    });

    const expenseBreakdown = d.expenseBreakdown;
    const accountDistribution = d.accountDistribution;
    const cashFlowBars = d.cashFlow.map((m) => ({ month: m.label, income: m.income / 1000000, expense: m.expense / 1000000 }));

    const netWorthPoints = (() => {
      // simple 6-point trend ending at current net worth
      const base = Math.max(0, netWorth() / 1000000);
      const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return months.map((month, i) => ({ month, value: Number((base * (0.9 + (i * 0.02))).toFixed(1)) }));
    })();

    const coaRows = (d.chartAccounts ?? []).map((c: any) => {
      let balance = 0;
      if (c.type === "ASSET") {
        const acc = accounts.find((a) => a.name.toLowerCase() === c.name.toLowerCase());
        balance = acc ? acc.balance : (c.name.toLowerCase().includes("cash") ? totalCashBank() : 0);
      } else if (c.type === "LIABILITY") {
        const li = liabilities.find((l) => l.name.toLowerCase() === c.name.toLowerCase());
        balance = li ? li.balance : 0;
      } else if (c.type === "EQUITY") {
        balance = c.name.toLowerCase().includes("retained") ? netIncome() : openingEquity();
      } else if (c.type === "INCOME") {
        balance = incomeByCategory(c.name);
      } else if (c.type === "EXPENSE") {
        balance = spentByCategory(c.name);
      }
      return { id: c.id, code: c.code, name: c.name, type: c.type, normal: c.normalBalance, normalBalance: c.normalBalance, balance, status: c.isActive ? "Active" : "Inactive", isActive: c.isActive, source: "coa" };
    });

    const fallbackCoaAccounts = [
      ...accounts.map((a, i) => ({ id: a.id, code: String(1001 + i), name: a.name, type: "ASSET", normal: "DEBIT", normalBalance: "DEBIT", balance: a.balance, status: "Active", isActive: true, source: "account", accountId: a.id })),
      ...liabilities.map((l, i) => ({ id: l.id, code: String(2001 + i), name: l.name, type: "LIABILITY", normal: "CREDIT", normalBalance: "CREDIT", balance: l.balance, status: "Active", isActive: true, source: "liability" })),
      { id: "eq-opening", code: "3001", name: "Opening Equity", type: "EQUITY", normal: "CREDIT", normalBalance: "CREDIT", balance: openingEquity(), status: "Active", isActive: true, source: "derived" },
      { id: "eq-retained", code: "3002", name: "Retained Earnings", type: "EQUITY", normal: "CREDIT", normalBalance: "CREDIT", balance: netIncome(), status: "Active", isActive: true, source: "derived" },
      ...d.categories.filter((c: any) => c.kind === "INCOME").map((c: any, i: number) => ({ id: c.id, code: String(4001 + i), name: c.name, type: "INCOME", normal: "CREDIT", normalBalance: "CREDIT", balance: incomeByCategory(c.name), status: "Active", isActive: true, source: "category" })),
      ...d.categories.filter((c: any) => c.kind === "EXPENSE").map((c: any, i: number) => ({ id: c.id, code: String(5001 + i), name: c.name, type: "EXPENSE", normal: "DEBIT", normalBalance: "DEBIT", balance: spentByCategory(c.name), status: "Active", isActive: true, source: "category" })),
    ];

    const coaAccounts = coaRows.length > 0 ? coaRows : fallbackCoaAccounts;

    const journalEntries = transactions.flatMap((t) => [
      { id: t.id, date: t.date, description: t.description, account: t.account, debit: t.amount > 0 ? t.amount : 0, credit: t.amount < 0 ? Math.abs(t.amount) : 0, status: t.status },
      { id: t.id, date: t.date, description: t.description, account: "Suspense / Net", debit: t.amount < 0 ? Math.abs(t.amount) : 0, credit: t.amount > 0 ? t.amount : 0, status: t.status },
    ]);

    const ledgerRows = transactions.filter((t) => t.account === "BCA" || t.toAccount === "BCA").map((t) => ({
      date: t.date, ref: t.ref || t.id, description: t.description,
      debit: t.account === "BCA" && t.amount > 0 ? t.amount : (t.toAccount === "BCA" ? Math.abs(t.amount) : 0),
      credit: t.account === "BCA" && t.amount < 0 ? Math.abs(t.amount) : 0,
      balance: accountBalance("BCA"),
    }));

    const nonPnlExpenseNames = new Set(["Loan Repayment", "Asset Purchase"]);
    const pnlIncomeCategories = categories.filter((c: any) => c.kind === "INCOME");
    const pnlExpenseCategories = categories.filter((c: any) => c.kind === "EXPENSE" && !nonPnlExpenseNames.has(c.name));
    const pnlIncomeTotal = pnlIncomeCategories.reduce((s: number, c: any) => s + incomeByCategory(c.name), 0);
    const pnlExpenseTotal = pnlExpenseCategories.reduce((s: number, c: any) => s + spentByCategory(c.name), 0);
    // include any income/expense not covered by known category rows (uncategorized)
    const knownIncome = new Set(pnlIncomeCategories.map((c: any) => c.name));
    const knownExpense = new Set(categories.filter((c: any) => c.kind === "EXPENSE").map((c: any) => c.name));
    const uncategorizedIncome = transactions.filter((t) => t.type === "INCOME" && !knownIncome.has(t.category ?? "")).reduce((s, t) => s + n(t.amount), 0);
    const uncategorizedExpense = transactions.filter((t) => t.type === "EXPENSE" && !knownExpense.has(t.category ?? "") && !nonPnlExpenseNames.has(t.category ?? "")).reduce((s, t) => s + Math.abs(n(t.amount)), 0);
    const pnlNet = (pnlIncomeTotal + uncategorizedIncome) - (pnlExpenseTotal + uncategorizedExpense);
    const openingEquityBalanced = totalAssets() - totalLiabilities() - pnlNet;

    const trialBalance = [
      ...accounts.map((a, i) => ({ account: `${a.name} (${1001 + i})`, debit: Math.max(0, n(a.balance)), credit: Math.max(0, -n(a.balance)) })),
      ...fixedAssets.map((a, i) => ({ account: `${a.name} (${1201 + i})`, debit: n(a.value ?? a.currentValue), credit: 0 })),
      ...liabilities.map((l, i) => ({ account: `${l.name} (${2001 + i})`, debit: 0, credit: n(l.balance) })),
      { account: "Owner Capital / Opening Equity (3001)", debit: openingEquityBalanced < 0 ? Math.abs(openingEquityBalanced) : 0, credit: Math.max(0, openingEquityBalanced) },
      ...pnlIncomeCategories.map((c: any, i: number) => ({ account: `${c.name} (${4001 + i})`, debit: 0, credit: incomeByCategory(c.name) })),
      ...(uncategorizedIncome > 0 ? [{ account: "Uncategorized Income (4099)", debit: 0, credit: uncategorizedIncome }] : []),
      ...pnlExpenseCategories.map((c: any, i: number) => ({ account: `${c.name} (${5001 + i})`, debit: spentByCategory(c.name), credit: 0 })),
      ...(uncategorizedExpense > 0 ? [{ account: "Uncategorized Expense (5099)", debit: uncategorizedExpense, credit: 0 }] : []),
    ].filter((r) => Math.abs(r.debit) > 0.0001 || Math.abs(r.credit) > 0.0001);

    const incomeStatement = {
      income: [
        { name: "Salary Income", amount: incomeByCategory("Salary") },
        { name: "Freelance Income", amount: incomeByCategory("Freelance") },
      ].filter((r) => r.amount !== 0),
      expenses: [
        { name: "Food Expense", amount: spentByCategory("Food") },
        { name: "Transport Expense", amount: spentByCategory("Transport") },
        { name: "Utilities Expense", amount: spentByCategory("Utilities") },
        { name: "Entertainment Expense", amount: spentByCategory("Entertainment") },
        { name: "Other Expenses", amount: Math.max(0, totalExpense() - spentByCategory("Food") - spentByCategory("Transport") - spentByCategory("Utilities") - spentByCategory("Entertainment")) },
      ].filter((r) => r.amount !== 0),
    };

    const balanceSheet = {
      assets: [
        ...accounts.map((a) => ({ name: a.name, amount: a.balance })),
        ...fixedAssets.map((a) => ({ name: `${a.name} (estimated)`, amount: n(a.value ?? a.currentValue) })),
      ],
      liabilities: liabilities.map((l) => ({ name: l.name, amount: l.balance })),
      equity: [
        { name: "Opening Equity", amount: openingEquity() },
        { name: "Current Period Net Income", amount: netIncome() },
      ],
    };

    const cashFlow = {
      operating: [
        { name: "Cash received from income", amount: totalIncome() },
        { name: "Cash paid for expenses", amount: -totalExpense() },
      ],
      investing: [{ name: "Equipment / asset purchase", amount: 0 }],
      financing: [{ name: "Loan repayment", amount: -spentByCategory("Loan Repayment") }],
    };

    const equityChanges = {
      rows: [
        { component: "Owner Capital", opening: openingEquity(), netIncome: 0, contribution: 0, withdrawal: 0, closing: openingEquity() },
        { component: "Retained Earnings", opening: 0, netIncome: netIncome(), contribution: 0, withdrawal: 0, closing: netIncome() },
      ],
    };

    const idr = (v: number) => formatCurrency(v);
    const financialNotes = [
      { no: "1", title: "Informasi umum & pernyataan kepatuhan", content: `PersonalAccounting (personal workspace, milik ${user?.name ?? "User"}, Indonesia) menyelenggarakan pencatatan keuangan pribadi. Catatan ini disusun untuk periode berjalan (mata uang penyajian IDR, pembulatan rupiah penuh) dan disajikan mengikuti struktur umum PSAK 201 Penyajian Laporan Keuangan, secara sederhana dan sebatas yang material untuk pencatatan personal (bukan laporan keuangan bertujuan umum/laporan audit).` },
      { no: "2", title: "Dasar penyusunan & pengukuran", content: "Disusun atas dasar akrual sederhana dengan asumsi kelangsungan kegiatan berkelanjutan. Dasar pengukuran: biaya historis; kas dan saldo bank dicatat sebesar nilai nominal; aset tetap dicatat sebesar estimasi nilai perolehan/nilai wajar awal (placeholder, belum disusutkan); kewajiban dicatat sebesar saldo yang masih harus diselesaikan." },
      { no: "3", title: "Kebijakan akuntansi signifikan", content: "Kas & setara kas: Kas, BCA, Mandiri, GoPay. Pengakuan pendapatan: saat diterima/diperoleh (gaji, freelance). Pengakuan beban: saat terjadi/dibayar. Aset tetap: estimasi, tidak disusutkan. Kewajiban: diakui sebesar saldo terutang; pembayaran pokok/cicilan mengurangi saldo kewajiban." },
      { no: "4", title: "Pertimbangan, estimasi, dan asumsi", content: `Estimasi utama: nilai aset tetap adalah estimasi manual (bukan penilaian independen) dan dapat berubah. Total aset tetap ${idr(totalFixedAssets())}.` },
      { no: "5", title: "Rincian kas dan setara kas", content: `Saldo: ${accounts.map((a) => `${a.name} ${idr(a.balance)}`).join(", ")}; total kas & bank ${idr(totalCashBank())}.` },
      { no: "6", title: "Rincian aset tetap", content: `${fixedAssets.map((a) => `${a.name} ${idr(n(a.value ?? a.currentValue))}`).join(" dan ") || "-"} — total ${idr(totalFixedAssets())}.` },
      { no: "7", title: "Rincian kewajiban", content: `${liabilities.map((l) => `${l.name} saldo terutang ${idr(l.balance)}${l.dueDate ? ` (jatuh tempo ${l.dueDate})` : ""}`).join(". ") || "-"}.` },
      { no: "8", title: "Rincian ekuitas", content: `Modal awal (opening equity) ${idr(openingEquity())}; laba bersih periode berjalan ${idr(netIncome())}; saldo ekuitas akhir ${idr(currentEquity())}.` },
      { no: "9", title: "Transaksi pihak berelasi, komitmen & kontinjensi", content: "Tidak ada transaksi pihak berelasi, komitmen kontraktual signifikan, maupun liabilitas kontinjensi yang material pada periode ini." },
      { no: "10", title: "Peristiwa setelah periode pelaporan", content: "Tidak ada peristiwa setelah tanggal pelaporan yang memerlukan penyesuaian atau pengungkapan sampai catatan ini disusun." },
    ];

    const reportList = [
      { key: "balance-sheet", name: "Balance Sheet", fullName: "Laporan Posisi Keuangan", description: "Assets, liabilities, and equity position at a point in time." },
      { key: "income-statement", name: "Income Statement", fullName: "Laporan Laba Rugi dan Penghasilan Komprehensif Lain", description: "Income, expenses, and net result for the period." },
      { key: "equity-changes", name: "Equity Changes", fullName: "Laporan Perubahan Ekuitas", description: "Movements in owner capital and retained earnings." },
      { key: "cash-flow", name: "Cash Flow", fullName: "Laporan Arus Kas", description: "Cash inflows and outflows by activity." },
      { key: "notes", name: "Financial Notes", fullName: "Catatan atas Laporan Keuangan", description: "Assumptions, details, and accounting notes." },
      { key: "ai-analysis", name: "Analisis AI", fullName: "Laporan Keuangan AI", description: "Temuan dan rekomendasi dari analisis otomatis." },
    ];

    const settingsProfile = {
      name: user?.name ?? "User",
      email: user?.email ?? "",
      workspace: user?.workspaceName ?? "Personal",
      currency: "IDR (Rp)",
      timezone: user?.timezone ?? "Asia/Jakarta (GMT+7)",
      fiscalYearStart: user?.fiscalYearStart ?? "January",
      dateFormat: user?.dateFormat ?? "DD/MM/YYYY",
      numberFormat: user?.numberFormat ?? "1.234,56",
    };

    return {
      raw: d, user, loading, error, refresh, dataVersion,
      accounts, transactions, fixedAssets, liabilities, budgets, categories,
      accountBalance, allAccountBalances, totalCashBank, totalIncome, totalExpense, netIncome,
      totalFixedAssets, totalAssets, totalLiabilities, liabilityBalance, netWorth,
      spentByCategory, incomeByCategory, openingEquity, currentEquity,
      recentTransactions, upcomingPayments, expenseBreakdown, accountDistribution, cashFlowBars, netWorthPoints,
      coaAccounts, journalEntries, ledgerRows, trialBalance, incomeStatement, balanceSheet, cashFlow, equityChanges, financialNotes, reportList, settingsProfile,
    };
  }, [d, user, loading, error, refresh, dataVersion]);
}

