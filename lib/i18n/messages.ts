import { defaultLocale, type Locale } from "./locales";

export type Messages = {
  app: { name: string; workspace: string };
  nav: { mainMenu: string; dashboard: string; accounts: string; transactions: string; budgets: string; assetsLiabilities: string; accounting: string; reports: string; settings: string };
  common: { addTransaction: string; saveChanges: string; cancel: string; export: string; exportData: string; manageWorkspace: string; viewAll: string; active: string; posted: string; balance: string; total: string; date: string; description: string; category: string; account: string; type: string; amount: string; status: string; actions: string; name: string; note: string; period: string; income: string; expense: string; transfer: string; net: string; overview: string; goodMorning: string; asOf: string; edit: string; delete: string };
  dashboard: { title: string; subtitle: string; netWorth: string; totalAssets: string; totalLiabilities: string; availableCash: string; assetsMinusLiabilities: string; cashBankAccounts: string; activeObligations: string; thisMonth: string; incomeVsExpenses: string; last6Months: string; incomeLabel: string; expensesLabel: string; valuesInMillions: string; netThisMonth: string; recentTransactions: string; latestPosted: string; upcomingPayments: string; scheduledObligations: string; totalUpcoming: string; due: string; dueSoon: string; scheduled: string; expenseBreakdown: string; currentMonthComposition: string; periodLabel: string; allocated: string };
  accounts: { title: string; subtitle: string; totalBalance: string; allActiveAccounts: string; activeAccounts: string; bankCashEwallet: string; largestBalance: string; averageBalance: string; perActiveAccount: string; accountList: string; allAccountsWorkspace: string; addAccount: string; openingBalance: string; currentBalance: string; balanceDistribution: string; shareOfTotal: string; ofBalance: string };
  transactions: { title: string; subtitle: string; totalIncome: string; totalExpense: string; netCashFlow: string; incomeMinusExpense: string; transactionCount: string; postedEntries: string; history: string; allRecorded: string; searchDescription: string; allTypes: string; showing: string; postedLocked: string };
  budgets: { title: string; subtitle: string; totalBudget: string; totalSpent: string; remaining: string; categories: string; activeBudgetCategories: string; categoryBudgets: string; budgetVsActual: string; createBudget: string; budget: string; spent: string; progress: string; budgetOverview: string; overallUsage: string; used: string; availableToSpend: string; attention: string; tightestCategory: string };
  assets: { title: string; subtitle: string; totalAssets: string; totalLiabilities: string; netWorth: string; debtRatio: string; cashBankFixed: string; activeObligations: string; assetsMinusLiabilities: string; liabilitiesToAssets: string; netWorthTrend: string; last6Months: string; wealthComposition: string; howAssetsDistributed: string; assetValuesNote: string; assets: string; assetsAndValues: string; addAsset: string; liabilities: string; debtsOwed: string; addLiability: string; nextDue: string; outstanding: string; value: string; liability: string; netWorthTrendNote: string; wealthCompositionNote: string };
  accounting: { title: string; subtitle: string; totalDebit: string; totalCredit: string; balanceStatus: string; balanced: string; unbalanced: string; debitEqualsCredit: string; coaAccounts: string; activeLedgerAccounts: string; chartOfAccounts: string; coaSubtitle: string; addAccount: string; code: string; accountName: string; normal: string; journalEntries: string; recent: string; generalLedger: string; perAccount: string; trialBalance: string; validation: string; trialBalanceSubtitle: string; groupedByType: string; recentPostedLines: string; december2026: string; november2026: string; manualJournal: string; ref: string; debit: string; credit: string; accountMovements: string; bankBca: string; cashAccount: string; salaryIncome: string; showingAccounts: string; openingBalance: string; closingBalance: string; entries: string; difference: string; statusLabel: string; journalLabel: string; currentPeriod: string };
  reports: { title: string; subtitle: string; reportingPeriod: string; netIncome: string; netWorth: string; netCashChange: string; totalEquity: string; incomeMinusExpenses: string; assetsMinusLiabilities: string; cashChangeNote: string; equityNote: string; financialReportSet: string; standardReports: string; periodLabel: string; december2026: string; november2026: string; q42026: string; export: string; liabilitiesEquity: string; balancedNote: string; equityChanges: string; equityChangesTitle: string; equityChangesSubtitle: string; component: string; opening: string; contribution: string; withdrawal: string; closing: string; cashFlow: string; cashFlowTitle: string; cashFlowSubtitle: string; net: string; netIncreaseInCash: string; financialNotes: string; financialNotesTitle: string; financialNotesSubtitle: string; aiAnalysis: string; financialHealthAnalysis: string; aiSubtitle: string; netMargin: string; netMarginNote: string; topExpense: string; cashPosition: string; cashPositionNote: string; recommendation: string; balanceSheet: string; incomeStatement: string; equityChangesTab: string; cashFlowTab: string; notesTab: string; aiAnalysisTab: string; asOfDate: string; profitLossPeriod: string; position: string; pl: string; assetsLabel: string; liabilitiesLabel: string; equityLabel: string; incomeLabel: string; expensesLabel: string; liabilitiesPlusEquity: string; balancedEquation: string; movementsSubtitle: string; cashPositionLabel: string; cashPositionNote2: string; recommendationLabel: string; cashChange: string; kickerBalanceSheet: string; kickerIncomeStatement: string; kickerEquityChanges: string; kickerCashFlow: string; kickerNotes: string; };
  settings: { title: string; subtitle: string; profile: string; personalInfo: string; fullName: string; emailAddress: string; workspace: string; currentWorkspace: string; workspaceName: string; plan: string; members: string; preferences: string; regionalSettings: string; defaultCurrency: string; timezone: string; timezoneAuto: string; fiscalYearStart: string; dateFormat: string; language: string; freePlan: string; personalWorkspace: string; aiConsultant: string; aiConsultantDesc: string; allowAiAnalysis: string; analysisSchedule: string; monthlyFirstRelease: string; sendDataToAi: string; sendDataNote: string; aiStatus: string; aiStatusReady: string; aiDisclaimer: string; dangerZone: string; dangerNote: string; exportWorkspaceData: string; exportWorkspaceDataNote: string };
  marketing: { signIn: string; getStarted: string; goToDashboard: string; heroTitle: string; heroBody: string; features: string; pricing: string; pricingTitle: string; pricingBody: string; per15Days: string; per1Month: string; per3Months: string; per6Months: string; perYear: string; perMonth: string; choosePlan: string; startTrial: string; mostPopular: string; bestValue: string; planTrial: string; plan1Month: string; plan3Months: string; plan6Months: string; planYear: string; planTrialDesc: string; plan1MonthDesc: string; plan3MonthsDesc: string; plan6MonthsDesc: string; planYearDesc: string; loginTitle: string; loginBody: string; registerTitle: string; registerBody: string; continueGoogle: string; noAccount: string; haveAccount: string; createOne: string; signInLink: string; oauthNote: string; backHome: string; feature1Title: string; feature1Body: string; feature2Title: string; feature2Body: string; feature3Title: string; feature3Body: string; allFeatures: string; savePercent: string; billedTrial: string; billedMonthly: string; billed3Months: string; billed6Months: string; billedYearly: string; month: string; months: string; year: string; promoCampaigns: string; promoTitle: string };
  landing: {
    badge: string; heroTitle: string; heroBody: string; ctaPrimary: string; ctaSecondary: string;
    trust1: string; trust2: string; trust3: string;
    previewLabel: string; previewTitle: string; previewBody: string;
    previewNetWorth: string; previewIncome: string; previewExpense: string; previewSavings: string;
    previewRecent: string; previewTxn1: string; previewTxn1Note: string; previewTxn2: string; previewTxn2Note: string; previewTxn3: string; previewTxn3Note: string;
    featuresLabel: string; featuresTitle: string; featuresBody: string;
    f1Title: string; f1Body: string; f2Title: string; f2Body: string; f3Title: string; f3Body: string; f4Title: string; f4Body: string; f5Title: string; f5Body: string; f6Title: string; f6Body: string;
    howLabel: string; howTitle: string; howBody: string;
    step1Title: string; step1Body: string; step2Title: string; step2Body: string; step3Title: string; step3Body: string;
    insightsLabel: string; insightsTitle: string; insightsBody: string;
    insight1Title: string; insight1Body: string; insight2Title: string; insight2Body: string; insight3Title: string; insight3Body: string;
    insightCardEyebrow: string; insightCardTitle: string; insightCardBody: string;
    securityLabel: string; securityTitle: string; securityBody: string;
    sec1Title: string; sec1Body: string; sec2Title: string; sec2Body: string; sec3Title: string; sec3Body: string; sec4Title: string; sec4Body: string;
    faqLabel: string; faqTitle: string; faqBody: string;
    faq1Q: string; faq1A: string; faq2Q: string; faq2A: string; faq3Q: string; faq3A: string; faq4Q: string; faq4A: string;
    finalCtaTitle: string; finalCtaBody: string; finalCtaNote: string;
    footerTagline: string; footerProduct: string; footerCompany: string; footerLegal: string;
    footerFeatures: string; footerPricing: string; footerLogin: string; footerRegister: string;
    footerPrivacy: string; footerTerms: string; footerContact: string;
    rights: string;
  };
};

const en: Messages = {
  app: { name: "Personal Accounting", workspace: "Personal workspace" },
  nav: { mainMenu: "Main Menu", dashboard: "Dashboard", accounts: "Accounts", transactions: "Transactions", budgets: "Budgets", assetsLiabilities: "Assets & Liabilities", accounting: "Accounting", reports: "Reports", settings: "Settings" },
  common: { addTransaction: "Add transaction", saveChanges: "Save changes", cancel: "Cancel", export: "Export", exportData: "Export data", manageWorkspace: "Manage workspace", viewAll: "View all", active: "Active", posted: "Posted", balance: "Balance", total: "Total", date: "Date", description: "Description", category: "Category", account: "Account", type: "Type", amount: "Amount", status: "Status", actions: "Actions", name: "Name", note: "Note", period: "Period", income: "Income", expense: "Expense", transfer: "Transfer", net: "Net", overview: "Overview", goodMorning: "Good morning, {name}", asOf: "As of", edit: "Edit", delete: "Delete" },
  dashboard: { title: "Dashboard", subtitle: "Your finances at a glance", netWorth: "Total Net Worth", totalAssets: "Total Assets", totalLiabilities: "Total Liabilities", availableCash: "Available Cash", assetsMinusLiabilities: "Assets minus liabilities", cashBankAccounts: "Cash & bank accounts", activeObligations: "{count} active obligations", thisMonth: "+ this month", incomeVsExpenses: "Income vs Expenses", last6Months: "Last 6 months (placeholder)", incomeLabel: "Income", expensesLabel: "Expenses", valuesInMillions: "Values shown in millions", netThisMonth: "Net this month:", recentTransactions: "Recent transactions", latestPosted: "Latest posted activity", upcomingPayments: "Upcoming payments", scheduledObligations: "Outstanding liabilities & due dates", totalUpcoming: "Total upcoming", due: "Due", dueSoon: "Due soon", scheduled: "Scheduled", expenseBreakdown: "Expense breakdown", currentMonthComposition: "Current month composition", periodLabel: "December 2026", allocated: "allocated" },
  accounts: { title: "Accounts", subtitle: "Manage cash and bank accounts", totalBalance: "Total balance", allActiveAccounts: "All active accounts", activeAccounts: "Active accounts", bankCashEwallet: "Bank, cash, e-wallet", largestBalance: "Largest balance", averageBalance: "Average balance", perActiveAccount: "Per active account", accountList: "Account list", allAccountsWorkspace: "All accounts in this workspace", addAccount: "+ Add account", openingBalance: "Opening balance", currentBalance: "Current balance", balanceDistribution: "Balance distribution", shareOfTotal: "Share of total cash & bank balance", ofBalance: "of balance" },
  transactions: { title: "Transactions", subtitle: "Track income, expenses, and transfers", totalIncome: "Total income", totalExpense: "Total expense", netCashFlow: "Net cash flow", incomeMinusExpense: "Income minus expense", transactionCount: "Transactions", postedEntries: "Posted entries", history: "Transaction history", allRecorded: "All recorded transactions (placeholder)", searchDescription: "Search description...", allTypes: "All types", showing: "Showing {count} transactions", postedLocked: "Posted entries are locked (placeholder)" },
  budgets: { title: "Budgets", subtitle: "Plan and track spending limits", totalBudget: "Total budget", totalSpent: "Total spent", remaining: "Remaining", categories: "Categories", activeBudgetCategories: "Active budget categories", categoryBudgets: "Category budgets", budgetVsActual: "Budget vs actual spending", createBudget: "+ Create budget", budget: "Budget", spent: "Spent", progress: "Progress", budgetOverview: "Budget overview", overallUsage: "Overall usage this period", used: "used", availableToSpend: "Available to spend", attention: "Attention", tightestCategory: "{category} is the tightest category at {pct}% of its limit." },
  assets: { title: "Assets & Liabilities", subtitle: "Track assets, debts, net worth", totalAssets: "Total assets", totalLiabilities: "Total liabilities", netWorth: "Net worth", debtRatio: "Debt ratio", cashBankFixed: "Cash, bank, and fixed assets", activeObligations: "{count} active obligations", assetsMinusLiabilities: "Assets minus liabilities", liabilitiesToAssets: "Liabilities / assets", netWorthTrend: "Net worth trend", last6Months: "Last 6 months (placeholder, in millions)", wealthComposition: "Wealth composition", howAssetsDistributed: "How your assets are distributed", assetValuesNote: "Asset values are manual estimates (placeholder). No market data feed.", assets: "Assets", assetsAndValues: "Assets and current values", addAsset: "+ Add asset", liabilities: "Liabilities", debtsOwed: "Debts and obligations owed", addLiability: "+ Add liability", nextDue: "Next due", outstanding: "Outstanding", value: "Value", liability: "Liability", netWorthTrendNote: "Last 6 months (placeholder, in millions)", wealthCompositionNote: "How your assets are distributed" },
  accounting: { title: "Accounting", subtitle: "Books, journals, and trial balance", totalDebit: "Total debit", totalCredit: "Total credit", balanceStatus: "Balance status", balanced: "Balanced", unbalanced: "Unbalanced", debitEqualsCredit: "Debit = Credit", coaAccounts: "COA accounts", activeLedgerAccounts: "Active ledger accounts", chartOfAccounts: "Chart of Accounts", coaSubtitle: "Accounts used for bookkeeping", addAccount: "+ Add account", code: "Code", accountName: "Account name", normal: "Normal", journalEntries: "Journal Entries", recent: "Recent", generalLedger: "General Ledger", perAccount: "Per account", trialBalance: "Trial Balance", validation: "Validation", trialBalanceSubtitle: "Validate debit and credit balance", groupedByType: "Grouped by account type", recentPostedLines: "Recent posted journal lines (placeholder)", december2026: "December 2026", november2026: "November 2026", manualJournal: "+ Manual journal", ref: "Ref", debit: "Debit", credit: "Credit", accountMovements: "Account movements and running balance", bankBca: "Bank - BCA (1002)", cashAccount: "Cash (1001)", salaryIncome: "Salary Income (4001)", showingAccounts: "Showing {count} accounts", openingBalance: "Opening balance", closingBalance: "Closing balance", entries: "entries", difference: "Difference", statusLabel: "Status", journalLabel: "Journal", currentPeriod: "Current period" },
  reports: { title: "Reports", subtitle: "Financial statements and analysis", reportingPeriod: "Reporting period", netIncome: "Net income", netWorth: "Net worth", netCashChange: "Net cash change", totalEquity: "Total equity", incomeMinusExpenses: "Income - Expenses", assetsMinusLiabilities: "Assets - Liabilities", cashChangeNote: "Operating + Investing + Financing", equityNote: "Opening equity + net income", financialReportSet: "Financial report set", standardReports: "Standard reports in this workspace", periodLabel: "Reporting period", december2026: "December 2026", november2026: "November 2026", q42026: "Q4 2026", export: "Export", liabilitiesEquity: "Liabilities + Equity", balancedNote: "Balanced: Assets = Liabilities + Equity", equityChanges: "Equity Changes", equityChangesTitle: "Equity Changes", equityChangesSubtitle: "Movements in equity for December 1 - December 21, 2026", component: "Component", opening: "Opening", contribution: "Contribution", withdrawal: "Withdrawal", closing: "Closing", cashFlow: "Cash Flow", cashFlowTitle: "Cash Flow", cashFlowSubtitle: "Cash movement by activity (placeholder)", net: "Net", netIncreaseInCash: "Net increase in cash", financialNotes: "Financial Notes", financialNotesTitle: "Financial Notes", financialNotesSubtitle: "Assumptions and disclosures supporting the financial statements (placeholder)", aiAnalysis: "AI Analysis", financialHealthAnalysis: "Financial Health Analysis", aiSubtitle: "Automatic summary based on this period's transactions and reports", netMargin: "Net margin", netMarginNote: "Of total income this period", topExpense: "Top expense", cashPosition: "Cash position", cashPositionNote: "Net cash change this period", recommendation: "Recommendation", balanceSheet: "Balance Sheet", incomeStatement: "Income Statement", equityChangesTab: "Equity Changes", cashFlowTab: "Cash Flow", notesTab: "Financial Notes", aiAnalysisTab: "AI Analysis", asOfDate: "As of December 21, 2026", profitLossPeriod: "Profit & loss for the period", position: "Position", pl: "P&L", assetsLabel: "Assets", liabilitiesLabel: "Liabilities", equityLabel: "Equity", incomeLabel: "Income", expensesLabel: "Expenses", liabilitiesPlusEquity: "Liabilities + Equity", balancedEquation: "Balanced: Assets = Liabilities + Equity", movementsSubtitle: "Movements in equity for December 1 - December 21, 2026", cashPositionLabel: "Cash position", cashPositionNote2: "Net cash change this period", recommendationLabel: "Recommendation", cashChange: "Cash change", kickerBalanceSheet: "Statement of Financial Position", kickerIncomeStatement: "Statement of Profit or Loss and Other Comprehensive Income", kickerEquityChanges: "Statement of Changes in Equity", kickerCashFlow: "Statement of Cash Flows", kickerNotes: "Notes to Financial Statements" },
  settings: {
    title: "Settings", subtitle: "Profile and workspace preferences", profile: "Profile", personalInfo: "Personal information", fullName: "Full name", emailAddress: "Email address", workspace: "Workspace", currentWorkspace: "Current workspace", workspaceName: "Workspace name", plan: "Plan", members: "Members", preferences: "Preferences", regionalSettings: "Regional and display settings", defaultCurrency: "Default currency", timezone: "Timezone", timezoneAuto: "Automatically follows your device timezone.", fiscalYearStart: "Fiscal year start", dateFormat: "Date format", language: "Language", freePlan: "Free plan", personalWorkspace: "Personal workspace",
    aiConsultant: "AI Financial Consultant", aiConsultantDesc: "Monthly analysis and automated findings from transaction data", allowAiAnalysis: "Allow AI analysis", analysisSchedule: "Analysis schedule", monthlyFirstRelease: "Every month (first release)", sendDataToAi: "Send data to AI", sendDataNote: "Summary only, without names & account numbers", aiStatus: "Status", aiStatusReady: "Ready to use (placeholder)", aiDisclaimer: "Data is sent only after you agree. AI is not a substitute for an official financial advisor.", dangerZone: "Danger zone", dangerNote: "Sensitive actions (placeholder, no action)", exportWorkspaceData: "Export workspace data", exportWorkspaceDataNote: "Download your accounts, transactions, and reports."
  },
  marketing: { signIn: "Sign in", getStarted: "Get started", goToDashboard: "Go to dashboard", heroTitle: "Take control of your personal finances", heroBody: "Track accounts, transactions, budgets, and reports in one clean workspace. Built for clarity, not complexity.", features: "Features", pricing: "Pricing", pricingTitle: "Simple, transparent pricing", pricingBody: "Choose a plan that fits your needs. Cancel anytime.", per15Days: "/ 15 days", per1Month: "/ month", per3Months: "/ 3 months", per6Months: "/ 6 months", perYear: "/ year", perMonth: "/ mo", choosePlan: "Choose plan", startTrial: "Start free trial", mostPopular: "Most popular", bestValue: "Best value", planTrial: "Free Trial", plan1Month: "1 Month", plan3Months: "3 Months", plan6Months: "6 Months", planYear: "1 Year", planTrialDesc: "Try all features free for 15 days.", plan1MonthDesc: "Flexible monthly plan, no long commitment.", plan3MonthsDesc: "Great for building a consistent finance habit.", plan6MonthsDesc: "More time to see real progress in your finances.", planYearDesc: "Best value for committed personal finance tracking.", loginTitle: "Welcome back", loginBody: "Sign in to your Personal Accounting workspace.", registerTitle: "Create your account", registerBody: "Start tracking your finances in minutes.", continueGoogle: "Continue with Google", noAccount: "Don't have an account?", haveAccount: "Already have an account?", createOne: "Create one", signInLink: "Sign in", oauthNote: "Google OAuth will be connected when the backend is enabled.", backHome: "Back to home", feature1Title: "Track everything", feature1Body: "Accounts, transactions, budgets, assets, and liabilities in one place.", feature2Title: "Clear reports", feature2Body: "Balance sheet, income statement, cash flow, and equity changes at a glance.", feature3Title: "AI insights", feature3Body: "Smart summaries on every page to help you make better decisions.", allFeatures: "Everything included in every plan", savePercent: "Save 17%", billedTrial: "No credit card required", billedMonthly: "Billed monthly", billed3Months: "Billed $21 every 3 months", billed6Months: "Billed $36 every 6 months", billedYearly: "Billed $60 per year", month: "month", months: "months", year: "year", promoCampaigns: "Promo campaigns", promoTitle: "Current offers" },
  landing: {
    badge: "Personal finance, made clear",
    heroTitle: "Your money. One clear picture.",
    heroBody: "Personal Accounting helps you track accounts, transactions, budgets, assets, and reports in one calm workspace - so you always know where you stand.",
    ctaPrimary: "Start free trial",
    ctaSecondary: "See pricing",
    trust1: "15-day free trial",
    trust2: "No credit card required",
    trust3: "Cancel anytime",
    previewLabel: "Product preview",
    previewTitle: "A dashboard built for real decisions",
    previewBody: "See balances, cash flow, and recent activity at a glance - without spreadsheets or clutter.",
    previewNetWorth: "Net worth",
    previewIncome: "Income",
    previewExpense: "Expenses",
    previewSavings: "Savings rate",
    previewRecent: "Recent transactions",
    previewTxn1: "Salary",
    previewTxn1Note: "Monthly income",
    previewTxn2: "Groceries",
    previewTxn2Note: "Daily spending",
    previewTxn3: "Savings transfer",
    previewTxn3Note: "To emergency fund",
    featuresLabel: "Features",
    featuresTitle: "Everything you need to manage money well",
    featuresBody: "From daily transactions to financial reports, every tool is designed to be simple, fast, and useful.",
    f1Title: "Account tracking",
    f1Body: "Keep bank, cash, and e-wallet balances organized in one place.",
    f2Title: "Smart transactions",
    f2Body: "Record income, expenses, and transfers with categories that make sense.",
    f3Title: "Budgets that work",
    f3Body: "Set limits per category and see exactly how much room you have left.",
    f4Title: "Assets & liabilities",
    f4Body: "Track what you own and owe to understand your real net worth.",
    f5Title: "Clear reports",
    f5Body: "Balance sheet, income statement, cash flow, and equity - ready when you need them.",
    f6Title: "AI insights",
    f6Body: "Get practical summaries that highlight what matters in your numbers.",
    howLabel: "How it works",
    howTitle: "Get started in minutes",
    howBody: "A simple flow that turns scattered finances into a clear system.",
    step1Title: "Create your workspace",
    step1Body: "Sign up and set your currency and preferences in seconds.",
    step2Title: "Add accounts & transactions",
    step2Body: "Record your balances and daily money movement as it happens.",
    step3Title: "See insights & reports",
    step3Body: "Understand your cash flow, budgets, and net worth with clear visuals.",
    insightsLabel: "Financial insights",
    insightsTitle: "Reports that actually help you decide",
    insightsBody: "Go beyond totals. Understand trends, spending patterns, and your real financial position.",
    insight1Title: "Know your net worth",
    insight1Body: "See assets minus liabilities with a clear, up-to-date picture.",
    insight2Title: "Control cash flow",
    insight2Body: "Track income vs. expenses and spot problems before they grow.",
    insight3Title: "Plan with confidence",
    insight3Body: "Use budgets and reports to make calm, informed money decisions.",
    insightCardEyebrow: "AI Financial Consultant",
    insightCardTitle: "This month's snapshot",
    insightCardBody: "Your cash flow is <strong style=\"color:#059669\">positive</strong> and your savings rate is on track. <strong style=\"color:#0f766e\">Food & dining</strong> is your top expense this month - consider setting a tighter budget to keep momentum.",
    securityLabel: "Privacy & security",
    securityTitle: "Your financial data stays yours",
    securityBody: "Built with a privacy-first mindset so you can track money with confidence.",
    sec1Title: "Private by design",
    sec1Body: "Your workspace is personal and built for your own financial data.",
    sec2Title: "Secure sign-in",
    sec2Body: "Sign in with Google for a safe and simple authentication experience.",
    sec3Title: "You control your data",
    sec3Body: "Your records stay organized and accessible when you need them.",
    sec4Title: "No noisy clutter",
    sec4Body: "A focused product that shows only what matters to your finances.",
    faqLabel: "FAQ",
    faqTitle: "Frequently asked questions",
    faqBody: "A few quick answers before you get started.",
    faq1Q: "Is there a free trial?",
    faq1A: "Yes. You can start with a 15-day free trial with no credit card required.",
    faq2Q: "What can I track in Personal Accounting?",
    faq2A: "You can track accounts, income, expenses, transfers, budgets, assets, liabilities, and financial reports in one workspace.",
    faq3Q: "Can I use multiple currencies?",
    faq3A: "Yes. You can set your base currency in settings and view your finances in the currency you prefer.",
    faq4Q: "Can I cancel anytime?",
    faq4A: "Yes. Plans are flexible and you can cancel anytime.",
    finalCtaTitle: "Ready to take control of your finances?",
    finalCtaBody: "Start your 15-day free trial and build a clearer money routine today.",
    finalCtaNote: "No credit card required. Cancel anytime.",
    footerTagline: "A calm, clear workspace for your personal finances.",
    footerProduct: "Product",
    footerCompany: "Account",
    footerLegal: "Legal",
    footerFeatures: "Features",
    footerPricing: "Pricing",
    footerLogin: "Sign in",
    footerRegister: "Create account",
    footerPrivacy: "Privacy",
    footerTerms: "Terms",
    footerContact: "Contact",
    rights: "All rights reserved."
  }
};



const id: Messages = {
  app: { name: "Personal Accounting", workspace: "Ruang kerja pribadi" },
  nav: { mainMenu: "Menu Utama", dashboard: "Dasbor", accounts: "Akun", transactions: "Transaksi", budgets: "Anggaran", assetsLiabilities: "Aset & Kewajiban", accounting: "Akuntansi", reports: "Laporan", settings: "Pengaturan" },
  common: { addTransaction: "Tambah transaksi", saveChanges: "Simpan perubahan", cancel: "Batal", export: "Ekspor", exportData: "Ekspor data", manageWorkspace: "Kelola ruang kerja", viewAll: "Lihat semua", active: "Aktif", posted: "Tercatat", balance: "Saldo", total: "Total", date: "Tanggal", description: "Deskripsi", category: "Kategori", account: "Akun", type: "Jenis", amount: "Jumlah", status: "Status", actions: "Aksi", name: "Nama", note: "Catatan", period: "Periode", income: "Pemasukan", expense: "Pengeluaran", transfer: "Transfer", net: "Neto", overview: "Ringkasan", goodMorning: "Selamat pagi, {name}", asOf: "Per", edit: "Ubah", delete: "Hapus" },
  dashboard: { title: "Dasbor", subtitle: "Keuangan Anda sekilas", netWorth: "Total Kekayaan Bersih", totalAssets: "Total Aset", totalLiabilities: "Total Kewajiban", availableCash: "Kas Tersedia", assetsMinusLiabilities: "Aset dikurangi kewajiban", cashBankAccounts: "Kas & rekening bank", activeObligations: "{count} kewajiban aktif", thisMonth: "+ bulan ini", incomeVsExpenses: "Pemasukan vs Pengeluaran", last6Months: "6 bulan terakhir (placeholder)", incomeLabel: "Pemasukan", expensesLabel: "Pengeluaran", valuesInMillions: "Nilai dalam juta", netThisMonth: "Neto bulan ini:", recentTransactions: "Transaksi terbaru", latestPosted: "Aktivitas tercatat terbaru", upcomingPayments: "Pembayaran mendatang", scheduledObligations: "Kewajiban aktif & tanggal jatuh tempo", totalUpcoming: "Total mendatang", due: "Jatuh tempo", dueSoon: "Segera jatuh tempo", scheduled: "Terjadwal", expenseBreakdown: "Rincian pengeluaran", currentMonthComposition: "Komposisi bulan ini", periodLabel: "Desember 2026", allocated: "teralokasi" },
  accounts: { title: "Akun", subtitle: "Kelola kas dan rekening bank", totalBalance: "Total saldo", allActiveAccounts: "Semua akun aktif", activeAccounts: "Akun aktif", bankCashEwallet: "Bank, kas, e-wallet", largestBalance: "Saldo terbesar", averageBalance: "Saldo rata-rata", perActiveAccount: "Per akun aktif", accountList: "Daftar akun", allAccountsWorkspace: "Semua akun di ruang kerja ini", addAccount: "+ Tambah akun", openingBalance: "Saldo awal", currentBalance: "Saldo saat ini", balanceDistribution: "Distribusi saldo", shareOfTotal: "Porsi dari total kas & bank", ofBalance: "dari saldo" },
  transactions: { title: "Transaksi", subtitle: "Lacak pemasukan, pengeluaran, dan transfer", totalIncome: "Total pemasukan", totalExpense: "Total pengeluaran", netCashFlow: "Arus kas neto", incomeMinusExpense: "Pemasukan dikurangi pengeluaran", transactionCount: "Transaksi", postedEntries: "Entri tercatat", history: "Riwayat transaksi", allRecorded: "Semua transaksi tercatat (placeholder)", searchDescription: "Cari deskripsi...", allTypes: "Semua jenis", showing: "Menampilkan {count} transaksi", postedLocked: "Entri tercatat terkunci (placeholder)" },
  budgets: { title: "Anggaran", subtitle: "Rencanakan dan lacak batas belanja", totalBudget: "Total anggaran", totalSpent: "Total terpakai", remaining: "Sisa", categories: "Kategori", activeBudgetCategories: "Kategori anggaran aktif", categoryBudgets: "Anggaran per kategori", budgetVsActual: "Anggaran vs aktual", createBudget: "+ Buat anggaran", budget: "Anggaran", spent: "Terpakai", progress: "Progres", budgetOverview: "Ringkasan anggaran", overallUsage: "Penggunaan keseluruhan periode ini", used: "terpakai", availableToSpend: "Tersedia untuk dibelanjakan", attention: "Perhatian", tightestCategory: "{category} adalah kategori terketat pada {pct}% dari batasnya." },
  assets: { title: "Aset & Kewajiban", subtitle: "Lacak aset, utang, kekayaan bersih", totalAssets: "Total aset", totalLiabilities: "Total kewajiban", netWorth: "Kekayaan bersih", debtRatio: "Rasio utang", cashBankFixed: "Kas, bank, dan aset tetap", activeObligations: "{count} kewajiban aktif", assetsMinusLiabilities: "Aset dikurangi kewajiban", liabilitiesToAssets: "Kewajiban / aset", netWorthTrend: "Tren kekayaan bersih", last6Months: "6 bulan terakhir (placeholder, juta)", wealthComposition: "Komposisi kekayaan", howAssetsDistributed: "Distribusi aset Anda", assetValuesNote: "Nilai aset adalah estimasi manual (placeholder). Tanpa data pasar.", assets: "Aset", assetsAndValues: "Aset dan nilai terkini", addAsset: "+ Tambah aset", liabilities: "Kewajiban", debtsOwed: "Utang dan kewajiban", addLiability: "+ Tambah kewajiban", nextDue: "Jatuh tempo berikutnya", outstanding: "Sisa", value: "Nilai", liability: "Kewajiban", netWorthTrendNote: "6 bulan terakhir (placeholder, juta)", wealthCompositionNote: "Distribusi aset Anda" },
  accounting: { title: "Akuntansi", subtitle: "Buku, jurnal, dan neraca saldo", totalDebit: "Total debit", totalCredit: "Total kredit", balanceStatus: "Status saldo", balanced: "Seimbang", unbalanced: "Tidak seimbang", debitEqualsCredit: "Debit = Kredit", coaAccounts: "Akun COA", activeLedgerAccounts: "Akun buku besar aktif", chartOfAccounts: "Bagan Akun", coaSubtitle: "Akun yang digunakan untuk pembukuan", addAccount: "+ Tambah akun", code: "Kode", accountName: "Nama akun", normal: "Normal", journalEntries: "Entri Jurnal", recent: "Terbaru", generalLedger: "Buku Besar", perAccount: "Per akun", trialBalance: "Neraca Saldo", validation: "Validasi", trialBalanceSubtitle: "Validasi keseimbangan debit dan kredit", groupedByType: "Dikelompokkan berdasarkan jenis akun", recentPostedLines: "Jurnal tercatat terbaru (placeholder)", december2026: "Desember 2026", november2026: "November 2026", manualJournal: "+ Jurnal manual", ref: "Ref", debit: "Debit", credit: "Kredit", accountMovements: "Mutasi akun dan saldo berjalan", bankBca: "Bank - BCA (1002)", cashAccount: "Kas (1001)", salaryIncome: "Pendapatan Gaji (4001)", showingAccounts: "Menampilkan {count} akun", openingBalance: "Saldo awal", closingBalance: "Saldo akhir", entries: "entri", difference: "Selisih", statusLabel: "Status", journalLabel: "Jurnal", currentPeriod: "Periode berjalan" },
  reports: { title: "Laporan", subtitle: "Laporan keuangan dan analisis", reportingPeriod: "Periode pelaporan", netIncome: "Laba bersih", netWorth: "Kekayaan bersih", netCashChange: "Perubahan kas bersih", totalEquity: "Total ekuitas", incomeMinusExpenses: "Pemasukan - Pengeluaran", assetsMinusLiabilities: "Aset - Kewajiban", cashChangeNote: "Operasi + Investasi + Pendanaan", equityNote: "Ekuitas awal + laba bersih", financialReportSet: "Paket laporan keuangan", standardReports: "Laporan standar di ruang kerja ini", periodLabel: "Periode pelaporan", december2026: "Desember 2026", november2026: "November 2026", q42026: "Q4 2026", export: "Ekspor", liabilitiesEquity: "Kewajiban + Ekuitas", balancedNote: "Seimbang: Aset = Kewajiban + Ekuitas", equityChanges: "Perubahan Ekuitas", equityChangesTitle: "Perubahan Ekuitas", equityChangesSubtitle: "Pergerakan ekuitas untuk 1 - 21 Desember 2026", component: "Komponen", opening: "Awal", contribution: "Setoran", withdrawal: "Penarikan", closing: "Akhir", cashFlow: "Arus Kas", cashFlowTitle: "Arus Kas", cashFlowSubtitle: "Pergerakan kas berdasarkan aktivitas (placeholder)", net: "Neto", netIncreaseInCash: "Kenaikan kas bersih", financialNotes: "Catatan Keuangan", financialNotesTitle: "Catatan atas Laporan Keuangan", financialNotesSubtitle: "Asumsi dan pengungkapan pendukung laporan keuangan (placeholder)", aiAnalysis: "Analisis AI", financialHealthAnalysis: "Analisis Kesehatan Keuangan", aiSubtitle: "Ringkasan otomatis berbasis data transaksi & laporan periode ini", netMargin: "Margin bersih", netMarginNote: "Dari total pemasukan periode ini", topExpense: "Pengeluaran terbesar", cashPosition: "Posisi kas", cashPositionNote: "Perubahan kas bersih periode ini", recommendation: "Rekomendasi", balanceSheet: "Neraca", incomeStatement: "Laporan Laba Rugi", equityChangesTab: "Perubahan Ekuitas", cashFlowTab: "Arus Kas", notesTab: "Catatan Keuangan", aiAnalysisTab: "Analisis AI", asOfDate: "Per 21 Desember 2026", profitLossPeriod: "Laba rugi periode berjalan", position: "Posisi", pl: "Laba Rugi", assetsLabel: "Aset", liabilitiesLabel: "Kewajiban", equityLabel: "Ekuitas", incomeLabel: "Pendapatan", expensesLabel: "Beban", liabilitiesPlusEquity: "Kewajiban + Ekuitas", balancedEquation: "Seimbang: Aset = Kewajiban + Ekuitas", movementsSubtitle: "Pergerakan ekuitas untuk 1 - 21 Desember 2026", cashPositionLabel: "Posisi kas", cashPositionNote2: "Perubahan kas bersih periode ini", recommendationLabel: "Rekomendasi", cashChange: "Perubahan kas", kickerBalanceSheet: "Laporan Posisi Keuangan", kickerIncomeStatement: "Laporan Laba Rugi dan Penghasilan Komprehensif Lain", kickerEquityChanges: "Laporan Perubahan Ekuitas", kickerCashFlow: "Laporan Arus Kas", kickerNotes: "Catatan atas Laporan Keuangan" },
  settings: { title: "Pengaturan", subtitle: "Preferensi profil dan ruang kerja", profile: "Profil", personalInfo: "Informasi pribadi", fullName: "Nama lengkap", emailAddress: "Alamat email", workspace: "Ruang kerja", currentWorkspace: "Ruang kerja saat ini", workspaceName: "Nama ruang kerja", plan: "Paket", members: "Anggota", preferences: "Preferensi", regionalSettings: "Pengaturan regional dan tampilan", defaultCurrency: "Mata uang utama", timezone: "Zona waktu", timezoneAuto: "Otomatis mengikuti zona waktu perangkat.", fiscalYearStart: "Awal tahun fiskal", dateFormat: "Format tanggal", language: "Bahasa", freePlan: "Paket gratis", personalWorkspace: "Ruang kerja pribadi", aiConsultant: "Konsultan Keuangan AI", aiConsultantDesc: "Analisis bulanan dan temuan otomatis dari data transaksi", allowAiAnalysis: "Izinkan analisis AI", analysisSchedule: "Jadwal analisis", monthlyFirstRelease: "Setiap bulan (rilis pertama)", sendDataToAi: "Kirim data ke AI", sendDataNote: "Hanya ringkasan tanpa nama & nomor rekening", aiStatus: "Status", aiStatusReady: "Siap digunakan (placeholder)", aiDisclaimer: "Data hanya dikirim setelah Anda menyetujui. AI bukan pengganti penasihat keuangan resmi.", dangerZone: "Zona bahaya", dangerNote: "Aksi sensitif (placeholder, tanpa aksi)", exportWorkspaceData: "Ekspor data ruang kerja", exportWorkspaceDataNote: "Unduh akun, transaksi, dan laporan Anda." },
  marketing: { signIn: "Masuk", getStarted: "Mulai", goToDashboard: "Buka dasbor", heroTitle: "Kendalikan keuangan pribadi Anda", heroBody: "Lacak akun, transaksi, anggaran, dan laporan dalam satu ruang kerja yang rapi. Dibuat untuk kejelasan, bukan kerumitan.", features: "Fitur", pricing: "Harga", pricingTitle: "Harga sederhana dan transparan", pricingBody: "Pilih paket yang sesuai kebutuhan Anda. Bisa batal kapan saja.", per15Days: "/ 15 hari", per1Month: "/ bulan", per3Months: "/ 3 bulan", per6Months: "/ 6 bulan", perYear: "/ tahun", perMonth: "/ bln", choosePlan: "Pilih paket", startTrial: "Mulai gratis", mostPopular: "Paling populer", bestValue: "Paling hemat", planTrial: "Uji Coba Gratis", plan1Month: "1 Bulan", plan3Months: "3 Bulan", plan6Months: "6 Bulan", planYear: "1 Tahun", planTrialDesc: "Coba semua fitur gratis selama 15 hari.", plan1MonthDesc: "Paket bulanan fleksibel, tanpa komitmen panjang.", plan3MonthsDesc: "Cocok untuk mulai membangun kebiasaan finansial.", plan6MonthsDesc: "Waktu lebih untuk melihat progres nyata keuangan Anda.", planYearDesc: "Nilai terbaik untuk pencatatan keuangan jangka panjang.", loginTitle: "Selamat datang kembali", loginBody: "Masuk ke ruang kerja Personal Accounting Anda.", registerTitle: "Buat akun Anda", registerBody: "Mulai catat keuangan Anda dalam hitungan menit.", continueGoogle: "Lanjutkan dengan Google", noAccount: "Belum punya akun?", haveAccount: "Sudah punya akun?", createOne: "Buat akun", signInLink: "Masuk", oauthNote: "Google OAuth akan dihubungkan saat backend diaktifkan.", backHome: "Kembali ke beranda", feature1Title: "Lacak semuanya", feature1Body: "Akun, transaksi, anggaran, aset, dan kewajiban dalam satu tempat.", feature2Title: "Laporan jelas", feature2Body: "Neraca, laba rugi, arus kas, dan perubahan ekuitas sekilas.", feature3Title: "Insight AI", feature3Body: "Ringkasan cerdas di setiap halaman untuk keputusan yang lebih baik.", allFeatures: "Semua fitur termasuk di setiap paket", savePercent: "Hemat 17%", billedTrial: "Tanpa kartu kredit", billedMonthly: "Ditagih bulanan", billed3Months: "Ditagih $21 setiap 3 bulan", billed6Months: "Ditagih $36 setiap 6 bulan", billedYearly: "Ditagih $60 per tahun", month: "bulan", months: "bulan", year: "tahun", promoCampaigns: "Promo kampanye", promoTitle: "Penawaran saat ini" },
  landing: {
    badge: "Keuangan pribadi, jadi lebih jelas",
    heroTitle: "Uang Anda. Satu gambaran yang jelas.",
    heroBody: "Personal Accounting membantu Anda melacak akun, transaksi, anggaran, aset, dan laporan dalam satu ruang kerja yang tenang - agar Anda selalu tahu posisi keuangan Anda.",
    ctaPrimary: "Mulai uji coba gratis",
    ctaSecondary: "Lihat harga",
    trust1: "Uji coba gratis 15 hari",
    trust2: "Tanpa kartu kredit",
    trust3: "Bisa batal kapan saja",
    previewLabel: "Pratinjau produk",
    previewTitle: "Dasbor yang dirancang untuk keputusan nyata",
    previewBody: "Lihat saldo, arus kas, dan aktivitas terbaru sekilas - tanpa spreadsheet atau kerumitan.",
    previewNetWorth: "Kekayaan bersih",
    previewIncome: "Pemasukan",
    previewExpense: "Pengeluaran",
    previewSavings: "Rasio tabungan",
    previewRecent: "Transaksi terbaru",
    previewTxn1: "Gaji",
    previewTxn1Note: "Pemasukan bulanan",
    previewTxn2: "Belanja kebutuhan",
    previewTxn2Note: "Pengeluaran harian",
    previewTxn3: "Transfer tabungan",
    previewTxn3Note: "Ke dana darurat",
    featuresLabel: "Fitur",
    featuresTitle: "Semua yang Anda butuhkan untuk kelola uang dengan baik",
    featuresBody: "Dari transaksi harian sampai laporan keuangan, setiap fitur dirancang agar sederhana, cepat, dan berguna.",
    f1Title: "Pelacakan akun",
    f1Body: "Rapikan saldo bank, kas, dan e-wallet dalam satu tempat.",
    f2Title: "Transaksi cerdas",
    f2Body: "Catat pemasukan, pengeluaran, dan transfer dengan kategori yang masuk akal.",
    f3Title: "Anggaran yang efektif",
    f3Body: "Atur batas per kategori dan lihat sisa anggaran dengan jelas.",
    f4Title: "Aset & kewajiban",
    f4Body: "Lacak apa yang Anda miliki dan utang untuk memahami kekayaan bersih sebenarnya.",
    f5Title: "Laporan yang jelas",
    f5Body: "Neraca, laba rugi, arus kas, dan ekuitas - siap saat Anda butuhkan.",
    f6Title: "Insight AI",
    f6Body: "Dapatkan ringkasan praktis yang menyoroti hal penting dari angka Anda.",
    howLabel: "Cara kerja",
    howTitle: "Mulai dalam hitungan menit",
    howBody: "Alur sederhana yang mengubah keuangan yang tercecer menjadi sistem yang jelas.",
    step1Title: "Buat ruang kerja Anda",
    step1Body: "Daftar lalu atur mata uang dan preferensi dalam hitungan detik.",
    step2Title: "Tambah akun & transaksi",
    step2Body: "Catat saldo dan pergerakan uang harian saat itu juga.",
    step3Title: "Lihat insight & laporan",
    step3Body: "Pahami arus kas, anggaran, dan kekayaan bersih dengan visual yang jelas.",
    insightsLabel: "Insight keuangan",
    insightsTitle: "Laporan yang benar-benar membantu Anda memutuskan",
    insightsBody: "Lebih dari sekadar total. Pahami tren, pola belanja, dan posisi keuangan Anda yang sebenarnya.",
    insight1Title: "Kenali kekayaan bersih",
    insight1Body: "Lihat aset dikurangi kewajiban dengan gambaran yang jelas dan terkini.",
    insight2Title: "Kendalikan arus kas",
    insight2Body: "Pantau pemasukan vs pengeluaran dan tangkap masalah sebelum membesar.",
    insight3Title: "Rencanakan dengan percaya diri",
    insight3Body: "Gunakan anggaran dan laporan untuk keputusan uang yang tenang dan tepat.",
    insightCardEyebrow: "Konsultan Keuangan AI",
    insightCardTitle: "Ringkasan bulan ini",
    insightCardBody: "Arus kas Anda <strong style=\"color:#059669\">positif</strong> dan rasio tabungan masih aman. <strong style=\"color:#0f766e\">Makan & minum</strong> adalah pengeluaran terbesar bulan ini - pertimbangkan batas anggaran yang lebih ketat agar tetap terjaga.",
    securityLabel: "Privasi & keamanan",
    securityTitle: "Data keuangan Anda tetap milik Anda",
    securityBody: "Dibangun dengan pola pikir privasi-first agar Anda bisa mencatat keuangan dengan percaya diri.",
    sec1Title: "Privat sejak awal",
    sec1Body: "Ruang kerja Anda bersifat pribadi dan dibuat untuk data keuangan Anda sendiri.",
    sec2Title: "Masuk yang aman",
    sec2Body: "Masuk dengan Google untuk pengalaman autentikasi yang aman dan sederhana.",
    sec3Title: "Anda kendalikan data",
    sec3Body: "Catatan Anda tetap rapi dan mudah diakses saat dibutuhkan.",
    sec4Title: "Tanpa distraksi",
    sec4Body: "Produk yang fokus menampilkan hal yang benar-benar penting untuk keuangan Anda.",
    faqLabel: "FAQ",
    faqTitle: "Pertanyaan yang sering diajukan",
    faqBody: "Beberapa jawaban singkat sebelum Anda mulai.",
    faq1Q: "Apakah ada uji coba gratis?",
    faq1A: "Ya. Anda bisa mulai dengan uji coba gratis 15 hari tanpa kartu kredit.",
    faq2Q: "Apa saja yang bisa saya lacak di Personal Accounting?",
    faq2A: "Anda bisa melacak akun, pemasukan, pengeluaran, transfer, anggaran, aset, kewajiban, dan laporan keuangan dalam satu ruang kerja.",
    faq3Q: "Apakah bisa pakai banyak mata uang?",
    faq3A: "Bisa. Anda dapat mengatur mata uang utama di pengaturan dan melihat keuangan dalam mata uang pilihan Anda.",
    faq4Q: "Apakah bisa batal kapan saja?",
    faq4A: "Ya. Paket fleksibel dan Anda bisa membatalkan kapan saja.",
    finalCtaTitle: "Siap kendalikan keuangan Anda?",
    finalCtaBody: "Mulai uji coba gratis 15 hari dan bangun rutinitas keuangan yang lebih jelas hari ini.",
    finalCtaNote: "Tanpa kartu kredit. Bisa batal kapan saja.",
    footerTagline: "Ruang kerja yang tenang dan jelas untuk keuangan pribadi Anda.",
    footerProduct: "Produk",
    footerCompany: "Akun",
    footerLegal: "Legal",
    footerFeatures: "Fitur",
    footerPricing: "Harga",
    footerLogin: "Masuk",
    footerRegister: "Buat akun",
    footerPrivacy: "Privasi",
    footerTerms: "Ketentuan",
    footerContact: "Kontak",
    rights: "Hak cipta dilindungi."
  }
};

export const messages: Record<Locale, Messages> = { en, id };

export function getMessages(locale: Locale): Messages {
  return messages[locale] ?? messages[defaultLocale];
}
