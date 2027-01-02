"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ApiError, api } from "./api";

export type AccountRow = { id: string; name: string; type: string; currency: string; openingBalance: number; status: string; balance: number };
export type TransactionRow = { id: string; ref: string | null; date: string; description: string; note?: string | null; category: string; categoryId?: string | null; chartAccountId?: string | null; chartAccount?: string | null; account: string; accountId: string; toAccountId?: string | null; toAccount?: string | null; type: "INCOME" | "EXPENSE" | "TRANSFER"; amount: number; status: string };
export type BudgetRow = { id: string; name?: string; category: string; categoryId: string; chartAccountId?: string; chartAccount?: string; period: string; periodUnit?: string; periodValue?: number; amount: number; budget: number; spent: number; status: string };
export type AssetRow = { id: string; name: string; category: string; value: number; currentValue: number; note?: string | null; status: string };
export type LiabilityRow = { id: string; name: string; type: string; outstanding: number; balance: number; dueDate: string | null; status: string };
export type CategoryRow = { id: string; name: string; kind: "INCOME" | "EXPENSE" | "TRANSFER" }; // legacy alias from COA
export type ChartAccountRow = { id: string; code: string; name: string; type: "ASSET" | "LIABILITY" | "EQUITY" | "INCOME" | "EXPENSE"; normalBalance: "DEBIT" | "CREDIT"; isActive: boolean; isPaymentAccount?: boolean; accountKind?: string | null; currency?: string; openingBalance?: number };
export type CashFlowPoint = { month: string; label: string; income: number; expense: number };
export type BreakdownItem = { label: string; amount: number; color: string; value: number };

export type DashboardData = {
  kpis: { totalAssets: number; totalLiabilities: number; netWorth: number; cashBank: number; totalIncome: number; totalExpense: number; netIncome: number; savingsRate: number; cashCoverage: number | null };
  accounts: AccountRow[];
  assets: AssetRow[];
  liabilities: LiabilityRow[];
  transactions: TransactionRow[];
  recentTransactions: TransactionRow[];
  upcomingPayments: { id?: string; name: string; type?: string; dueDate: string | null; due?: string | null; amount: number; status: string }[];
  budgets: BudgetRow[];
  categories: CategoryRow[];
  chartAccounts: ChartAccountRow[];
  cashFlow: CashFlowPoint[];
  expenseBreakdown: BreakdownItem[];
  accountDistribution: { label: string; value: number; color: string; balance: number }[];
};

export type UserProfile = { id: string; email: string; name: string; avatarUrl?: string | null; role?: 'USER' | 'ADMIN'; workspaceName: string; baseCurrency: string; timezone: string; fiscalYearStart: string; dateFormat: string; numberFormat: string; locale: string; setupCompleted?: boolean; setupFocus?: string | null; currentPlan?: { name: string; slug: string; status: string; endsAt: string | null; startsAt?: string | null; daysLeft?: number | null; daysUsed?: number | null; totalDays?: number | null } | null; planState?: { trialUsed?: boolean; hasEverPaid?: boolean; currentPlanSlug?: string | null; currentPlanActive?: boolean; activePaidSlug?: string | null; scheduledPaidSlug?: string | null; highestPaidDurationDays?: number; activeOrScheduledPaidSlugs?: string[] } | null };

type Ctx = {
  data: DashboardData | null;
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  dataVersion: number;
  refresh: () => Promise<void>;
};

const DataContext = createContext<Ctx | null>(null);

const empty: DashboardData = {
  kpis: { totalAssets: 0, totalLiabilities: 0, netWorth: 0, cashBank: 0, totalIncome: 0, totalExpense: 0, netIncome: 0, savingsRate: 0, cashCoverage: null },
  accounts: [], assets: [], liabilities: [], transactions: [], recentTransactions: [], upcomingPayments: [], budgets: [], categories: [], chartAccounts: [], cashFlow: [], expenseBreakdown: [], accountDistribution: [],
};

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataVersion, setDataVersion] = useState(0);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const me = await api.get<UserProfile>("/users/me").catch((e) => {
        if (e instanceof ApiError && e.status === 401) return null;
        return null;
      });
      if (!me) {
        setUser(null);
        setData(null);
        return;
      }
      const dash = await api.get<DashboardData>("/dashboard");
      setUser(me);
      setData(dash);
      setDataVersion((v) => v + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const value = useMemo(() => ({ data, user, loading, error, dataVersion, refresh }), [data, user, loading, error, dataVersion, refresh]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(DataContext);
  if (!ctx) return { data: null, user: null, loading: true, error: null, dataVersion: 0, refresh: async () => {} };
  return ctx;
}

export function useDashboard() {
  const { data } = useAppData();
  return data ?? empty;
}
