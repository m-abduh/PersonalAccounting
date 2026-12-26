"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { useFinance } from "@/lib/finance";
import { useLocale } from "@/lib/i18n";
import { formatCurrency, formatCurrencyShort } from "./format";

const axis = { fontSize: 12, fill: "#64748b" };

export type ChartRange = "1m" | "3m" | "6m" | "1y";

function rangeDays(range: ChartRange) {
  return range === "1m" ? 30 : range === "3m" ? 90 : range === "6m" ? 180 : 365;
}

export function IncomeExpenseChart({ range = "1m" }: { range?: ChartRange }) {
  const { m, locale } = useLocale();
  const { transactions } = useFinance();
  const [todayKey, setTodayKey] = useState<string | null>(null);

  useEffect(() => {
    setTodayKey(new Date().toISOString().slice(0, 10));
  }, []);

  const data = useMemo(() => {
    const days = rangeDays(range);
    const end = todayKey ? new Date(todayKey + "T00:00:00") : new Date(0);
    const start = new Date(end);
    start.setDate(end.getDate() - (days - 1));

    const map = new Map<string, { income: number; expense: number }>();
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      map.set(d.toISOString().slice(0, 10), { income: 0, expense: 0 });
    }

    if (todayKey) {
      for (const t of transactions) {
        if (t.type !== "INCOME" && t.type !== "EXPENSE") continue;
        const key = String(t.date || "").slice(0, 10);
        const bucket = map.get(key);
        if (!bucket) continue;
        const amt = Math.abs(Number(t.amount || 0));
        if (t.type === "INCOME") bucket.income += amt;
        else bucket.expense += amt;
      }
    }

    const fmtDay = (key: string) => {
      const d = new Date(key + "T00:00:00");
      return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", { day: "numeric", month: "short" });
    };

    return Array.from(map.entries()).map(([key, v]) => ({
      day: fmtDay(key),
      income: v.income,
      expense: v.expense,
    }));
  }, [transactions, range, todayKey, locale]);

  const tickInterval = range === "1m" ? 4 : range === "3m" ? 13 : range === "6m" ? 29 : 59;

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f766e" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#0f766e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#eef2f7" vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tick={axis} interval={tickInterval} minTickGap={24} />
          <YAxis tickLine={false} axisLine={false} tick={axis} tickFormatter={(v) => formatCurrencyShort(Number(v))} width={72} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}
            formatter={(value, name) => [formatCurrency(Number(value ?? 0)), name === "income" ? m.common.income : m.common.expense]}
          />
          <Area type="monotone" dataKey="income" name="income" stroke="#0f766e" strokeWidth={2.5} fill="url(#incomeFill)" dot={false} activeDot={{ r: 4 }} />
          <Area type="monotone" dataKey="expense" name="expense" stroke="#94a3b8" strokeWidth={2} fill="url(#expenseFill)" dot={false} activeDot={{ r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExpenseDonutChart({ range = "1m" }: { range?: ChartRange }) {
  const { m, locale } = useLocale();
  const { transactions } = useFinance();
  const [todayKey, setTodayKey] = useState<string | null>(null);
  useEffect(() => { setTodayKey(new Date().toISOString().slice(0, 10)); }, []);

  const breakdown = useMemo(() => {
    const days = rangeDays(range);
    const end = todayKey ? new Date(todayKey + "T00:00:00") : new Date(0);
    const start = new Date(end);
    start.setDate(end.getDate() - (days - 1));
    const byCat = new Map<string, number>();
    if (todayKey) {
      for (const t of transactions) {
        if (t.type !== "EXPENSE") continue;
        const key = String(t.date || "").slice(0, 10);
        const d = new Date(key + "T00:00:00");
        if (Number.isNaN(d.getTime()) || d < start || d > end) continue;
        const label = t.category || (locale === "id" ? "Lainnya" : "Other");
        byCat.set(label, (byCat.get(label) || 0) + Math.abs(Number(t.amount || 0)));
      }
    }
    const rows = Array.from(byCat.entries()).map(([label, amount]) => ({ label, amount })).sort((a, b) => b.amount - a.amount);
    const top = rows.slice(0, 6);
    const rest = rows.slice(6).reduce((s, r) => s + r.amount, 0);
    const finalRows = rest > 0 ? [...top, { label: locale === "id" ? "Lainnya" : "Other", amount: rest }] : top;
    const total = finalRows.reduce((s, r) => s + r.amount, 0);
    return finalRows.map((r) => ({ ...r, value: total > 0 ? Math.round((r.amount / total) * 100) : 0 }));
  }, [transactions, range, todayKey, locale]);

  const totalAmount = breakdown.reduce((s, i) => s + i.amount, 0);
  const rangeLabel = range === "1m" ? (locale === "id" ? "1 bulan" : "1 month") : range === "3m" ? (locale === "id" ? "3 bulan" : "3 months") : range === "6m" ? (locale === "id" ? "6 bulan" : "6 months") : (locale === "id" ? "1 tahun" : "1 year");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">{m.dashboard.expenseBreakdown}</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">{locale === "id" ? `Per kategori (${rangeLabel} terakhir)` : `By category (last ${rangeLabel})`}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs md:text-sm font-medium text-slate-600">{formatCurrency(totalAmount)}</span>
      </div>
      <div className="mt-5 h-72 w-full">
        {breakdown.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs md:text-sm text-slate-400">{locale === "id" ? "Belum ada pengeluaran." : "No expenses yet."}</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={breakdown} layout="vertical" margin={{ left: 4, right: 16, top: 4, bottom: 4 }} barCategoryGap={12}>
              <defs>
                <linearGradient id="expenseBarFill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0f766e" stopOpacity={0.85} />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.95} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#eef2f7" horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} tick={axis} tickFormatter={(v) => formatCurrencyShort(Number(v))} />
              <YAxis type="category" dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#475569" }} width={96} />
              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}
                formatter={(value, _name, item: any) => {
                  const amt = Number(value ?? 0);
                  const pct = item?.payload?.value ?? 0;
                  return [`${formatCurrency(amt)} (${pct}%)`, m.common.expense];
                }}
              />
              <Bar dataKey="amount" name="expense" fill="url(#expenseBarFill)" radius={[0, 8, 8, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export function NetWorthChart() {
  const { m } = useLocale();
  const { netWorthPoints } = useFinance();
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={netWorthPoints} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="nwFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f766e" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#0f766e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#eef2f7" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axis} />
          <YAxis tickLine={false} axisLine={false} tick={axis} tickFormatter={(v) => `${v}`} width={36} domain={["dataMin - 2", "dataMax + 2"]} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }} formatter={(value) => [formatCurrency(Number(value ?? 0) * 1_000_000), m.assets.netWorth]} />
          <Area type="monotone" dataKey="value" stroke="#0f766e" strokeWidth={2.5} fill="url(#nwFill)" dot={{ r: 3, fill: "#0f766e", strokeWidth: 0 }} activeDot={{ r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AccountDistributionChart() {
  const { m } = useLocale();
  const { accountDistribution, totalCashBank } = useFinance();
  const total = accountDistribution.reduce((s, i) => s + i.value, 0);
  return (
    <div className="mt-6 flex min-w-0 flex-col items-center">
      <div className="relative h-44 w-44 max-w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={accountDistribution} dataKey="value" nameKey="label" innerRadius={54} outerRadius={74} paddingAngle={2} stroke="none">
              {accountDistribution.map((entry) => (<Cell key={entry.label} fill={entry.color} />))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }} formatter={(value, name) => [`${Number(value ?? 0)}%`, String(name ?? "")]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs md:text-sm text-slate-500">{m.common.total}</p>
          <p className="text-xs md:text-sm font-semibold text-slate-900">{formatCurrency(totalCashBank())}</p>
        </div>
      </div>
      <div className="mt-5 w-full min-w-0 space-y-3">
        {accountDistribution.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4 text-xs md:text-sm">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="truncate text-slate-600">{item.label}</span>
            </div>
            <span className="shrink-0 font-medium text-slate-800">{item.value}%</span>
          </div>
        ))}
        <div className="border-t border-slate-100 pt-2 text-xs md:text-sm text-slate-400">{total}% {m.accounts.ofBalance}</div>
      </div>
    </div>
  );
}
