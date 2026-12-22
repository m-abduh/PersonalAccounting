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

export const dashboardStats = [
  { label: "Total Net Worth", value: "Rp 85.500.000", note: "Assets minus liabilities", tone: "neutral" as const },
  { label: "Total Assets", value: "Rp 100.000.000", note: "+Rp 2.000.000 this month", tone: "positive" as const },
  { label: "Total Liabilities", value: "Rp 14.500.000", note: "2 active obligations", tone: "negative" as const },
  { label: "Available Cash", value: "Rp 20.000.000", note: "Across cash & bank accounts", tone: "neutral" as const },
];

export const cashFlowBars = [
  { month: "Jul", income: 10.5, expense: 7.2 },
  { month: "Aug", income: 11.0, expense: 8.1 },
  { month: "Sep", income: 10.8, expense: 7.5 },
  { month: "Oct", income: 12.0, expense: 9.2 },
  { month: "Nov", income: 11.5, expense: 7.8 },
  { month: "Dec", income: 12.5, expense: 7.8 },
];

export const expenseBreakdown = [
  { label: "Food", value: 32, amount: "Rp 2.500.000", color: "#0f766e" },
  { label: "Housing", value: 26, amount: "Rp 2.050.000", color: "#14b8a6" },
  { label: "Transport", value: 14, amount: "Rp 1.100.000", color: "#5eead4" },
  { label: "Utilities", value: 12, amount: "Rp 950.000", color: "#99f6e4" },
  { label: "Others", value: 16, amount: "Rp 1.240.000", color: "#d1d5db" },
];

export const recentTransactions = [
  { date: "2026-12-21", description: "Salary - December", category: "Salary", account: "BCA", type: "Income", amount: 8000000 },
  { date: "2026-12-20", description: "Groceries", category: "Food", account: "BCA", type: "Expense", amount: -500000 },
  { date: "2026-12-19", description: "Electricity bill", category: "Utilities", account: "Mandiri", type: "Expense", amount: -300000 },
  { date: "2026-12-18", description: "Transfer to savings", category: "Internal Transfer", account: "BCA -> Mandiri", type: "Transfer", amount: 1000000 },
  { date: "2026-12-17", description: "Coffee shop", category: "Food", account: "Cash", type: "Expense", amount: -65000 },
];

export const upcomingPayments = [
  { name: "Personal loan installment", due: "2026-12-25", amount: "Rp 1.500.000", status: "Due soon" },
  { name: "Internet bill", due: "2026-12-28", amount: "Rp 350.000", status: "Scheduled" },
  { name: "Credit card payment", due: "2027-01-02", amount: "Rp 1.200.000", status: "Upcoming" },
];

export const accounts = [
  { name: "BCA", type: "Bank Account", currency: "IDR", opening: 10000000, balance: 12000000, status: "Active" },
  { name: "Mandiri", type: "Bank Account", currency: "IDR", opening: 4000000, balance: 5000000, status: "Active" },
  { name: "Cash", type: "Cash", currency: "IDR", opening: 1500000, balance: 2000000, status: "Active" },
  { name: "GoPay", type: "E-Wallet", currency: "IDR", opening: 500000, balance: 1000000, status: "Active" },
];

export const accountDistribution = [
  { label: "BCA", value: 60, color: "#0f766e" },
  { label: "Mandiri", value: 25, color: "#14b8a6" },
  { label: "Cash", value: 10, color: "#5eead4" },
  { label: "GoPay", value: 5, color: "#99f6e4" },
];

export const transactions = [
  { id: "TRX-0121", date: "2026-12-21", description: "Salary - December", category: "Salary", account: "BCA", type: "Income", amount: 8000000, status: "Posted" },
  { id: "TRX-0120", date: "2026-12-20", description: "Groceries - supermarket", category: "Food", account: "BCA", type: "Expense", amount: -500000, status: "Posted" },
  { id: "TRX-0119", date: "2026-12-19", description: "Electricity bill", category: "Utilities", account: "Mandiri", type: "Expense", amount: -300000, status: "Posted" },
  { id: "TRX-0118", date: "2026-12-18", description: "Transfer to savings", category: "Internal Transfer", account: "BCA -> Mandiri", type: "Transfer", amount: 1000000, status: "Posted" },
  { id: "TRX-0117", date: "2026-12-17", description: "Coffee shop", category: "Food", account: "Cash", type: "Expense", amount: -65000, status: "Posted" },
  { id: "TRX-0116", date: "2026-12-16", description: "Internet bill", category: "Utilities", account: "BCA", type: "Expense", amount: -350000, status: "Posted" },
  { id: "TRX-0115", date: "2026-12-15", description: "Ride hailing", category: "Transport", account: "GoPay", type: "Expense", amount: -45000, status: "Posted" },
  { id: "TRX-0114", date: "2026-12-14", description: "Freelance project", category: "Freelance", account: "BCA", type: "Income", amount: 2500000, status: "Posted" },
  { id: "TRX-0113", date: "2026-12-12", description: "Lunch", category: "Food", account: "Cash", type: "Expense", amount: -55000, status: "Posted" },
  { id: "TRX-0112", date: "2026-12-10", description: "Movie & snacks", category: "Entertainment", account: "BCA", type: "Expense", amount: -150000, status: "Posted" },
];

export const budgets = [
  { category: "Food", period: "Monthly", budget: 1500000, spent: 1200000, status: "On track" },
  { category: "Transport", period: "Monthly", budget: 1000000, spent: 500000, status: "On track" },
  { category: "Housing", period: "Monthly", budget: 1500000, spent: 1000000, status: "On track" },
  { category: "Entertainment", period: "Monthly", budget: 500000, spent: 500000, status: "At limit" },
  { category: "Utilities", period: "Monthly", budget: 900000, spent: 820000, status: "Near limit" },
];

export const assets = [
  { name: "Property", category: "Fixed Asset", value: 60000000, note: "Primary residence (estimated)" },
  { name: "Vehicle", category: "Fixed Asset", value: 15000000, note: "Motorcycle" },
  { name: "Cash & Bank", category: "Liquid Asset", value: 20000000, note: "All accounts" },
  { name: "E-Wallet Balance", category: "Liquid Asset", value: 1000000, note: "GoPay" },
  { name: "Savings", category: "Liquid Asset", value: 4000000, note: "Emergency fund portion" },
];

export const liabilities = [
  { name: "Personal Loan", type: "Loan", outstanding: 10000000, due: "2027-08-15", status: "Active" },
  { name: "Credit Card", type: "Revolving", outstanding: 4500000, due: "2027-01-02", status: "Active" },
];

export const netWorthPoints = [
  { month: "Jul", value: 78 },
  { month: "Aug", value: 80 },
  { month: "Sep", value: 81 },
  { month: "Oct", value: 82.5 },
  { month: "Nov", value: 83.5 },
  { month: "Dec", value: 85.5 },
];

export const coaAccounts = [
  { code: "1001", name: "Cash", type: "Asset", normal: "Debit", balance: 2000000, status: "Active" },
  { code: "1002", name: "Bank - BCA", type: "Asset", normal: "Debit", balance: 12000000, status: "Active" },
  { code: "1003", name: "Bank - Mandiri", type: "Asset", normal: "Debit", balance: 5000000, status: "Active" },
  { code: "1004", name: "E-Wallet - GoPay", type: "Asset", normal: "Debit", balance: 1000000, status: "Active" },
  { code: "2001", name: "Personal Loan", type: "Liability", normal: "Credit", balance: 10000000, status: "Active" },
  { code: "2002", name: "Credit Card Payable", type: "Liability", normal: "Credit", balance: 4500000, status: "Active" },
  { code: "3001", name: "Opening Equity", type: "Equity", normal: "Credit", balance: 80000000, status: "Active" },
  { code: "3002", name: "Retained Earnings", type: "Equity", normal: "Credit", balance: 5500000, status: "Active" },
  { code: "4001", name: "Salary Income", type: "Income", normal: "Credit", balance: 12000000, status: "Active" },
  { code: "4002", name: "Freelance Income", type: "Income", normal: "Credit", balance: 2500000, status: "Active" },
  { code: "5001", name: "Food Expense", type: "Expense", normal: "Debit", balance: 2500000, status: "Active" },
  { code: "5002", name: "Transport Expense", type: "Expense", normal: "Debit", balance: 650000, status: "Active" },
  { code: "5003", name: "Utilities Expense", type: "Expense", normal: "Debit", balance: 820000, status: "Active" },
  { code: "5004", name: "Entertainment Expense", type: "Expense", normal: "Debit", balance: 450000, status: "Active" },
];

export const journalEntries = [
  { id: "JRN-001", date: "2026-12-21", description: "Salary received", account: "Bank - BCA", debit: 8000000, credit: 0, status: "Posted" },
  { id: "JRN-001", date: "2026-12-21", description: "Salary received", account: "Salary Income", debit: 0, credit: 8000000, status: "Posted" },
  { id: "JRN-002", date: "2026-12-20", description: "Groceries purchase", account: "Food Expense", debit: 500000, credit: 0, status: "Posted" },
  { id: "JRN-002", date: "2026-12-20", description: "Groceries purchase", account: "Bank - BCA", debit: 0, credit: 500000, status: "Posted" },
  { id: "JRN-003", date: "2026-12-18", description: "Transfer to savings", account: "Bank - Mandiri", debit: 1000000, credit: 0, status: "Posted" },
  { id: "JRN-003", date: "2026-12-18", description: "Transfer to savings", account: "Bank - BCA", debit: 0, credit: 1000000, status: "Posted" },
];

export const ledgerRows = [
  { date: "2026-12-01", ref: "JRN-000", description: "Opening balance", debit: 10000000, credit: 0, balance: 10000000 },
  { date: "2026-12-18", ref: "JRN-003", description: "Transfer to savings", debit: 0, credit: 1000000, balance: 9000000 },
  { date: "2026-12-20", ref: "JRN-002", description: "Groceries purchase", debit: 0, credit: 500000, balance: 8500000 },
  { date: "2026-12-21", ref: "JRN-001", description: "Salary received", debit: 8000000, credit: 0, balance: 16500000 },
];

export const trialBalance = [
  { account: "Cash", debit: 2000000, credit: 0 },
  { account: "Bank - BCA", debit: 12000000, credit: 0 },
  { account: "Bank - Mandiri", debit: 5000000, credit: 0 },
  { account: "E-Wallet - GoPay", debit: 1000000, credit: 0 },
  { account: "Personal Loan", debit: 0, credit: 10000000 },
  { account: "Credit Card Payable", debit: 0, credit: 4500000 },
  { account: "Opening Equity", debit: 0, credit: 80000000 },
  { account: "Retained Earnings", debit: 0, credit: 5500000 },
  { account: "Salary Income", debit: 0, credit: 12000000 },
  { account: "Freelance Income", debit: 0, credit: 2500000 },
  { account: "Food Expense", debit: 2500000, credit: 0 },
  { account: "Transport Expense", debit: 650000, credit: 0 },
  { account: "Utilities Expense", debit: 820000, credit: 0 },
  { account: "Entertainment Expense", debit: 450000, credit: 0 },
];

export const incomeStatement = {
  income: [
    { name: "Salary Income", amount: 12000000 },
    { name: "Freelance Income", amount: 2500000 },
  ],
  expenses: [
    { name: "Food Expense", amount: 2500000 },
    { name: "Transport Expense", amount: 650000 },
    { name: "Utilities Expense", amount: 820000 },
    { name: "Entertainment Expense", amount: 450000 },
    { name: "Other Expenses", amount: 2580000 },
  ],
};

export const balanceSheet = {
  assets: [
    { name: "Cash", amount: 2000000 },
    { name: "Bank - BCA", amount: 12000000 },
    { name: "Bank - Mandiri", amount: 5000000 },
    { name: "E-Wallet - GoPay", amount: 1000000 },
    { name: "Property (estimated)", amount: 60000000 },
    { name: "Vehicle (estimated)", amount: 15000000 },
  ],
  liabilities: [
    { name: "Personal Loan", amount: 10000000 },
    { name: "Credit Card Payable", amount: 4500000 },
  ],
  equity: [
    { name: "Opening Equity", amount: 80000000 },
    { name: "Current Period Net Income", amount: 5500000 },
  ],
};

export const equityChanges = {
  rows: [
    { component: "Owner Capital", opening: 80000000, netIncome: 0, contribution: 0, withdrawal: 0, closing: 80000000 },
    { component: "Retained Earnings", opening: 0, netIncome: 5500000, contribution: 0, withdrawal: -1000000, closing: 4500000 },
  ],
};

export const cashFlow = {
  operating: [
    { name: "Cash received from income", amount: 14500000 },
    { name: "Cash paid for expenses", amount: -7000000 },
  ],
  investing: [
    { name: "Equipment / asset purchase", amount: 0 },
  ],
  financing: [
    { name: "Loan repayment", amount: -1000000 },
  ],
};

export const financialNotes = [
  { no: "1", title: "Basis of preparation", content: "These financial statements are prepared on a cash basis for personal financial tracking (placeholder). Currency is Indonesian Rupiah (IDR)." },
  { no: "2", title: "Cash and cash equivalents", content: "Cash includes Cash on Hand (Rp 2.000.000), BCA (Rp 12.000.000), Mandiri (Rp 5.000.000), and GoPay (Rp 1.000.000). Total Rp 20.000.000." },
  { no: "3", title: "Income recognition", content: "Income is recognized when received. Main sources: Salary Income and Freelance Income." },
  { no: "4", title: "Liabilities", content: "Personal Loan outstanding Rp 10.000.000 (due 2027-08-15). Credit Card Payable Rp 4.500.000 (due 2027-01-02)." },
  { no: "5", title: "Equity movement", content: "Net income for the period Rp 5.500.000. Owner withdrawal/loan repayment recorded as Rp 1.000.000, resulting in retained earnings of Rp 4.500.000." },
  { no: "6", title: "Subsequent events", content: "No material subsequent events identified as of the report date (placeholder)." },
];

export const reportList = [
  { key: "balance-sheet", name: "Balance Sheet", fullName: "Laporan Posisi Keuangan", description: "Assets, liabilities, and equity position at a point in time." },
  { key: "income-statement", name: "Income Statement", fullName: "Laporan Laba Rugi dan Penghasilan Komprehensif Lain", description: "Income, expenses, and net result for the period." },
  { key: "equity-changes", name: "Equity Changes", fullName: "Laporan Perubahan Ekuitas", description: "Movements in owner capital and retained earnings." },
  { key: "cash-flow", name: "Cash Flow", fullName: "Laporan Arus Kas", description: "Cash inflows and outflows by activity." },
  { key: "notes", name: "Financial Notes", fullName: "Catatan atas Laporan Keuangan", description: "Assumptions, details, and accounting notes." },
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
