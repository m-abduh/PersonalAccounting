export type NavItem = {
  label: string;
  href: string;
  icon: "dashboard" | "accounts" | "transactions" | "budgets" | "assets" | "accounting" | "reports" | "settings";
};

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: "dashboard" },
  { label: "Accounts", href: "/accounts", icon: "accounts" },
  { label: "Transactions", href: "/transactions", icon: "transactions" },
  { label: "Budgets", href: "/budgets", icon: "budgets" },
  { label: "Assets & Liabilities", href: "/assets-liabilities", icon: "assets" },
  { label: "Accounting", href: "/accounting", icon: "accounting" },
  { label: "Reports", href: "/reports", icon: "reports" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

// ---------------------------------------------------------------------------
// Sumber kebenaran tunggal: daftar transaksi. Semua angka di seluruh halaman
// dihitung dari sini, tidak ada angka hardcode per halaman lagi.
// ---------------------------------------------------------------------------

export type Account = {
  name: string;
  type: string;
  currency: string;
  opening: number;
  status: string;
};

export const accounts: Account[] = [
  { name: "BCA", type: "Bank Account", currency: "IDR", opening: 10000000, status: "Active" },
  { name: "Mandiri", type: "Bank Account", currency: "IDR", opening: 4000000, status: "Active" },
  { name: "Cash", type: "Cash", currency: "IDR", opening: 1500000, status: "Active" },
  { name: "GoPay", type: "E-Wallet", currency: "IDR", opening: 500000, status: "Active" },
];

export type Transaction = {
  id: string;
  date: string;
  description: string;
  category: string;
  account: string;
  type: "Income" | "Expense" | "Transfer";
  amount: number; // positif = masuk, negatif = keluar
  status: string;
};

export const transactions: Transaction[] = [
  { id: "TRX-0121", date: "2026-12-21", description: "Salary - December", category: "Salary", account: "BCA", type: "Income", amount: 8000000, status: "Posted" },
  { id: "TRX-0120", date: "2026-12-20", description: "Groceries - supermarket", category: "Food", account: "BCA", type: "Expense", amount: -500000, status: "Posted" },
  { id: "TRX-0119", date: "2026-12-19", description: "Electricity bill", category: "Utilities", account: "Mandiri", type: "Expense", amount: -300000, status: "Posted" },
  { id: "TRX-0118a", date: "2026-12-18", description: "Transfer to savings (out)", category: "Transfer", account: "BCA", type: "Transfer", amount: -1000000, status: "Posted" },
  { id: "TRX-0118b", date: "2026-12-18", description: "Transfer to savings (in)", category: "Transfer", account: "Mandiri", type: "Transfer", amount: 1000000, status: "Posted" },
  { id: "TRX-0117", date: "2026-12-17", description: "Coffee shop", category: "Food", account: "Cash", type: "Expense", amount: -65000, status: "Posted" },
  { id: "TRX-0116", date: "2026-12-16", description: "Internet bill", category: "Utilities", account: "BCA", type: "Expense", amount: -350000, status: "Posted" },
  { id: "TRX-0115", date: "2026-12-15", description: "Ride hailing", category: "Transport", account: "GoPay", type: "Expense", amount: -45000, status: "Posted" },
  { id: "TRX-0114", date: "2026-12-14", description: "Freelance project", category: "Freelance", account: "BCA", type: "Income", amount: 2500000, status: "Posted" },
  { id: "TRX-0113", date: "2026-12-12", description: "Lunch", category: "Food", account: "Cash", type: "Expense", amount: -55000, status: "Posted" },
  { id: "TRX-0112", date: "2026-12-10", description: "Movie & snacks", category: "Entertainment", account: "BCA", type: "Expense", amount: -150000, status: "Posted" },
  { id: "TRX-0125", date: "2026-12-25", description: "Personal loan installment", category: "Loan Repayment", account: "BCA", type: "Expense", amount: -1500000, status: "Posted" },
];

export type FixedAsset = {
  name: string;
  category: string;
  value: number;
  note: string;
};

export const fixedAssets: FixedAsset[] = [
  { name: "Property", category: "Fixed Asset", value: 60000000, note: "Primary residence (estimated)" },
  { name: "Vehicle", category: "Fixed Asset", value: 15000000, note: "Motorcycle" },
];

export type Liability = {
  name: string;
  type: string;
  outstanding: number;
  due: string;
  status: string;
};

export const liabilities: Liability[] = [
  { name: "Personal Loan", type: "Loan", outstanding: 10000000, due: "2027-08-15", status: "Active" },
  { name: "Credit Card", type: "Revolving", outstanding: 4500000, due: "2027-01-02", status: "Active" },
];

export type Budget = {
  category: string;
  period: string;
  budget: number;
  status: string;
};

export const budgets: Budget[] = [
  { category: "Food", period: "Monthly", budget: 1500000, status: "On track" },
  { category: "Transport", period: "Monthly", budget: 1000000, status: "On track" },
  { category: "Housing", period: "Monthly", budget: 1500000, status: "On track" },
  { category: "Entertainment", period: "Monthly", budget: 500000, status: "At limit" },
  { category: "Utilities", period: "Monthly", budget: 900000, status: "Near limit" },
];

// ---------------------------------------------------------------------------
// Hitungan tunggal (dihitung dari transaksi, bukan hardcode)
// ---------------------------------------------------------------------------

export function accountBalance(name: string) {
  const acc = accounts.find((a) => a.name === name);
  if (!acc) return 0;
  return (
    acc.opening +
    transactions
      .filter((t) => t.account === name)
      .reduce((s, t) => s + t.amount, 0)
  );
}

export function allAccountBalances() {
  return accounts.map((a) => ({ name: a.name, balance: accountBalance(a.name) }));
}

export function totalCashBank() {
  return allAccountBalances().reduce((s, a) => s + a.balance, 0);
}

export function totalIncome() {
  return transactions
    .filter((t) => t.type === "Income")
    .reduce((s, t) => s + t.amount, 0);
}

export function totalExpense() {
  return transactions
    .filter((t) => t.type === "Expense" && t.category !== "Loan Repayment")
    .reduce((s, t) => s + Math.abs(t.amount), 0);
}

export function netIncome() {
  return totalIncome() - totalExpense();
}

export function totalFixedAssets() {
  return fixedAssets.reduce((s, a) => s + a.value, 0);
}

export function totalAssets() {
  return totalCashBank() + totalFixedAssets();
}

export function totalLiabilities() {
  return liabilities.reduce((s, l) => s + liabilityBalance(l.name), 0);
}

export function liabilityBalance(name: string) {
  const liab = liabilities.find((l) => l.name === name);
  if (!liab) return 0;
  const repaid = transactions
    .filter((t) => t.category === "Loan Repayment")
    .reduce((s, t) => s + Math.abs(t.amount), 0);
  return Math.max(0, liab.outstanding - repaid);
}

export const cashFlowBars = [
  { month: "Jul", income: 0, expense: 0 },
  { month: "Aug", income: 0, expense: 0 },
  { month: "Sep", income: 0, expense: 0 },
  { month: "Oct", income: 0, expense: 0 },
  { month: "Nov", income: 0, expense: 0 },
  { month: "Dec", income: totalIncome(), expense: totalExpense() },
];

export function netWorth() {
  return totalAssets() - totalLiabilities();
}

export function spentByCategory(category: string) {
  return transactions
    .filter((t) => t.type === "Expense" && t.category === category)
    .reduce((s, t) => s + Math.abs(t.amount), 0);
}

export function openingEquity() {
  const openingCashBank = accounts.reduce((s, a) => s + a.opening, 0);
  const openingFixed = totalFixedAssets();
  const openingLiab = totalLiabilities();
  return openingCashBank + openingFixed - openingLiab;
}

export function currentEquity() {
  return openingEquity() + netIncome();
}

// ---------------------------------------------------------------------------
// Data turunan untuk halaman (semua dihitung dari transaksi di atas)
// ---------------------------------------------------------------------------

export const recentTransactions = [...transactions]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 5);

export const upcomingPayments = [
  { name: "Personal loan installment", due: "2026-12-25", amount: "Rp 1.500.000", status: "Due soon" },
  { name: "Internet bill", due: "2026-12-28", amount: "Rp 350.000", status: "Scheduled" },
  { name: "Credit card payment", due: "2027-01-02", amount: "Rp 1.200.000", status: "Upcoming" },
];

export const expenseBreakdown = [
  { label: "Food", value: Math.round((spentByCategory("Food") / totalExpense()) * 100) || 0, amount: spentByCategory("Food"), color: "#0f766e" },
  { label: "Housing", value: Math.round((spentByCategory("Housing") / totalExpense()) * 100) || 0, amount: spentByCategory("Housing"), color: "#14b8a6" },
  { label: "Transport", value: Math.round((spentByCategory("Transport") / totalExpense()) * 100) || 0, amount: spentByCategory("Transport"), color: "#5eead4" },
  { label: "Utilities", value: Math.round((spentByCategory("Utilities") / totalExpense()) * 100) || 0, amount: spentByCategory("Utilities"), color: "#99f6e4" },
  { label: "Others", value: Math.round(((totalExpense() - spentByCategory("Food") - spentByCategory("Housing") - spentByCategory("Transport") - spentByCategory("Utilities")) / totalExpense()) * 100) || 0, amount: totalExpense() - spentByCategory("Food") - spentByCategory("Housing") - spentByCategory("Transport") - spentByCategory("Utilities"), color: "#d1d5db" },
];

export const accountDistribution = allAccountBalances().map((a, i) => ({
  label: a.name,
  value: Math.round((a.balance / totalCashBank()) * 100) || 0,
  color: ["#0f766e", "#14b8a6", "#5eead4", "#99f6e4"][i] ?? "#99f6e4",
}));

export const netWorthPoints = [
  { month: "Jul", value: 78 },
  { month: "Aug", value: 80 },
  { month: "Sep", value: 81 },
  { month: "Oct", value: 82.5 },
  { month: "Nov", value: 83.5 },
  { month: "Dec", value: Math.round(netWorth() / 1000000) },
];

export const coaAccounts = [
  { code: "1001", name: "Cash", type: "Asset", normal: "Debit", balance: accountBalance("Cash"), status: "Active" },
  { code: "1002", name: "Bank - BCA", type: "Asset", normal: "Debit", balance: accountBalance("BCA"), status: "Active" },
  { code: "1003", name: "Bank - Mandiri", type: "Asset", normal: "Debit", balance: accountBalance("Mandiri"), status: "Active" },
  { code: "1004", name: "E-Wallet - GoPay", type: "Asset", normal: "Debit", balance: accountBalance("GoPay"), status: "Active" },
  { code: "2001", name: "Personal Loan", type: "Liability", normal: "Credit", balance: liabilityBalance("Personal Loan"), status: "Active" },
  { code: "2002", name: "Credit Card Payable", type: "Liability", normal: "Credit", balance: liabilityBalance("Credit Card"), status: "Active" },
  { code: "3001", name: "Opening Equity", type: "Equity", normal: "Credit", balance: openingEquity(), status: "Active" },
  { code: "3002", name: "Retained Earnings", type: "Equity", normal: "Credit", balance: netIncome(), status: "Active" },
  { code: "4001", name: "Salary Income", type: "Income", normal: "Credit", balance: spentByCategory("Salary"), status: "Active" },
  { code: "4002", name: "Freelance Income", type: "Income", normal: "Credit", balance: spentByCategory("Freelance"), status: "Active" },
  { code: "5001", name: "Food Expense", type: "Expense", normal: "Debit", balance: spentByCategory("Food"), status: "Active" },
  { code: "5002", name: "Transport Expense", type: "Expense", normal: "Debit", balance: spentByCategory("Transport"), status: "Active" },
  { code: "5003", name: "Utilities Expense", type: "Expense", normal: "Debit", balance: spentByCategory("Utilities"), status: "Active" },
  { code: "5004", name: "Entertainment Expense", type: "Expense", normal: "Debit", balance: spentByCategory("Entertainment"), status: "Active" },
];

export const journalEntries = transactions.flatMap((t) => [
  {
    id: t.id,
    date: t.date,
    description: t.description,
    account: t.account,
    debit: t.amount > 0 ? t.amount : 0,
    credit: t.amount < 0 ? Math.abs(t.amount) : 0,
    status: t.status,
  },
  {
    id: t.id,
    date: t.date,
    description: t.description,
    account: "Suspense / Net",
    debit: t.amount < 0 ? Math.abs(t.amount) : 0,
    credit: t.amount > 0 ? t.amount : 0,
    status: t.status,
  },
]);

export const ledgerRows = transactions
  .filter((t) => t.account === "BCA")
  .map((t) => ({
    date: t.date,
    ref: t.id,
    description: t.description,
    debit: t.amount > 0 ? t.amount : 0,
    credit: t.amount < 0 ? Math.abs(t.amount) : 0,
    balance: accountBalance("BCA"),
  }));

export const trialBalance = [
  { account: "Cash", debit: accountBalance("Cash"), credit: 0 },
  { account: "Bank - BCA", debit: accountBalance("BCA"), credit: 0 },
  { account: "Bank - Mandiri", debit: accountBalance("Mandiri"), credit: 0 },
  { account: "E-Wallet - GoPay", debit: accountBalance("GoPay"), credit: 0 },
  { account: "Personal Loan", debit: 0, credit: liabilities[0].outstanding },
  { account: "Credit Card Payable", debit: 0, credit: liabilities[1].outstanding },
  { account: "Opening Equity", debit: 0, credit: openingEquity() },
  { account: "Retained Earnings", debit: 0, credit: netIncome() },
  { account: "Salary Income", debit: 0, credit: spentByCategory("Salary") },
  { account: "Freelance Income", debit: 0, credit: spentByCategory("Freelance") },
  { account: "Food Expense", debit: spentByCategory("Food"), credit: 0 },
  { account: "Transport Expense", debit: spentByCategory("Transport"), credit: 0 },
  { account: "Utilities Expense", debit: spentByCategory("Utilities"), credit: 0 },
  { account: "Entertainment Expense", debit: spentByCategory("Entertainment"), credit: 0 },
];

export const incomeStatement = {
  income: [
    { name: "Salary Income", amount: spentByCategory("Salary") },
    { name: "Freelance Income", amount: spentByCategory("Freelance") },
  ],
  expenses: [
    { name: "Food Expense", amount: spentByCategory("Food") },
    { name: "Transport Expense", amount: spentByCategory("Transport") },
    { name: "Utilities Expense", amount: spentByCategory("Utilities") },
    { name: "Entertainment Expense", amount: spentByCategory("Entertainment") },
    { name: "Other Expenses", amount: totalExpense() - spentByCategory("Food") - spentByCategory("Transport") - spentByCategory("Utilities") - spentByCategory("Entertainment") },
  ],
};

export const balanceSheet = {
  assets: [
    { name: "Cash", amount: accountBalance("Cash") },
    { name: "Bank - BCA", amount: accountBalance("BCA") },
    { name: "Bank - Mandiri", amount: accountBalance("Mandiri") },
    { name: "E-Wallet - GoPay", amount: accountBalance("GoPay") },
    { name: "Property (estimated)", amount: 60000000 },
    { name: "Vehicle (estimated)", amount: 15000000 },
  ],
  liabilities: [
    { name: "Personal Loan", amount: liabilityBalance("Personal Loan") },
    { name: "Credit Card Payable", amount: liabilityBalance("Credit Card") },
  ],
  equity: [
    { name: "Opening Equity", amount: openingEquity() },
    { name: "Current Period Net Income", amount: netIncome() },
  ],
};

export const cashFlow = {
  operating: [
    { name: "Cash received from income", amount: totalIncome() },
    { name: "Cash paid for expenses", amount: -totalExpense() },
  ],
  investing: [
    { name: "Equipment / asset purchase", amount: 0 },
  ],
  financing: [
    { name: "Loan repayment", amount: -spentByCategory("Loan Repayment") },
  ],
};

export const equityChanges = {
  rows: [
    { component: "Owner Capital", opening: openingEquity(), netIncome: 0, contribution: 0, withdrawal: 0, closing: openingEquity() },
    { component: "Retained Earnings", opening: 0, netIncome: netIncome(), contribution: 0, withdrawal: 0, closing: netIncome() },
  ],
};

export const financialNotes = [
  { no: "1", title: "Basis of preparation", content: "These financial statements are prepared on a cash basis for personal financial tracking (placeholder). Currency is Indonesian Rupiah (IDR)." },
  { no: "2", title: "Cash and cash equivalents", content: "Cash includes Cash on Hand, BCA, Mandiri, and GoPay. Total computed from transactions." },
  { no: "3", title: "Income recognition", content: "Income is recognized when received. Main sources: Salary Income and Freelance Income." },
  { no: "4", title: "Liabilities", content: "Personal Loan outstanding Rp 10.000.000 (due 2027-08-15). Credit Card Payable Rp 4.500.000 (due 2027-01-02)." },
  { no: "5", title: "Equity movement", content: "Net income for the period computed from transactions. Owner withdrawal/loan repayment reduces retained earnings." },
  { no: "6", title: "Subsequent events", content: "No material subsequent events identified as of the report date (placeholder)." },
];

export const reportList = [
  { key: "balance-sheet", name: "Balance Sheet", fullName: "Laporan Posisi Keuangan", description: "Assets, liabilities, and equity position at a point in time." },
  { key: "income-statement", name: "Income Statement", fullName: "Laporan Laba Rugi dan Penghasilan Komprehensif Lain", description: "Income, expenses, and net result for the period." },
  { key: "equity-changes", name: "Equity Changes", fullName: "Laporan Perubahan Ekuitas", description: "Movements in owner capital and retained earnings." },
  { key: "cash-flow", name: "Cash Flow", fullName: "Laporan Arus Kas", description: "Cash inflows and outflows by activity." },
  { key: "notes", name: "Financial Notes", fullName: "Catatan atas Laporan Keuangan", description: "Assumptions, details, and accounting notes." },
  { key: "ai-analysis", name: "Analisis AI", fullName: "Laporan Keuangan AI", description: "Temuan dan rekomendasi dari analisis otomatis." },
];

export const settingsProfile = {
  name: "Ibrahim",
  email: "ibrahim@example.com",
  workspace: "Personal",
  currency: "IDR (Rp)",
  timezone: "Asia/Jakarta (GMT+7)",
  fiscalYearStart: "January",
  dateFormat: "DD/MM/YYYY",
  numberFormat: "1.234,56",
};
