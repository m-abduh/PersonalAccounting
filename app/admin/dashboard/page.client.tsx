"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { IconUsers, IconCurrencyDollar, IconRepeat, IconShoppingCart, IconArrowUpRight } from "@tabler/icons-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { StatCard } from "@/components/StatCard";
import { Card, CardHeader, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Select } from "@/components/ui";
import { adminApi, type AdminDashboard } from "@/lib/admin/api";
const usd = (v:number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Number(v||0));

type Range = "1m" | "3m" | "6m" | "1y";
const rangeDays: Record<Range, number> = { "1m": 30, "3m": 90, "6m": 180, "1y": 365 };

function dayKey(d: Date) { return d.toISOString().slice(0, 10); }
function fmtDay(key: string) {
  const d = new Date(key + "T00:00:00Z");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

export default function AdminDashboardPage() {
  const [range, setRange] = useState<Range>("1m");
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminApi.dashboard().then(setData).catch((e: any) => setError(e?.message || "Failed to load dashboard")).finally(() => setLoading(false));
  }, []);

  const days = rangeDays[range];
  const periodLabel = range === "1m" ? "Last 1 month" : range === "3m" ? "Last 3 months" : range === "6m" ? "Last 6 months" : "Last 1 year";

  const { revenueData, usersData } = useMemo(() => {
    const anchor = new Date();
    const keys: string[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth(), anchor.getUTCDate()));
      d.setUTCDate(d.getUTCDate() - i);
      keys.push(dayKey(d));
    }
    const revMap = new Map(keys.map((k) => [k, 0]));
    const userMap = new Map(keys.map((k) => [k, 0]));
    for (const row of data?.daily || []) {
      if (revMap.has(row.day)) revMap.set(row.day, Number(row.revenue || 0));
      if (userMap.has(row.day)) userMap.set(row.day, Number(row.users || 0));
    }
    return {
      revenueData: keys.map((k) => ({ day: fmtDay(k), revenue: revMap.get(k) || 0 })),
      usersData: keys.map((k) => ({ day: fmtDay(k), users: userMap.get(k) || 0 })),
    };
  }, [days, data]);

  const tickInterval = range === "1m" ? 4 : range === "3m" ? 13 : range === "6m" ? 29 : 59;
  const k = data?.kpis;
  const recent = data?.recentOrders || [];

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Snapshot of revenue, users, and subscription health."
        action={
          <div className="w-40">
            <Select value={range} onChange={(e) => setRange(e.target.value as Range)} aria-label="Select period">
              <option value="1m">Last 1 month</option>
              <option value="3m">Last 3 months</option>
              <option value="6m">Last 6 months</option>
              <option value="1y">Last 1 year</option>
            </Select>
          </div>
        }
      />
      {error ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={usd(k?.totalRevenue || 0)} note="Paid orders" tone="positive" valueTone="positive" icon={IconCurrencyDollar} />
        <StatCard label="Total users" value={String(k?.totalUsers || 0)} note="All registered users" tone="neutral" icon={IconUsers} />
        <StatCard label="Active subscriptions" value={String(k?.activeSubscriptions || 0)} note="Currently active" tone="positive" valueTone="teal" icon={IconRepeat} />
        <StatCard label="Orders" value={String(k?.totalOrders || 0)} note="All-time orders" tone="neutral" icon={IconShoppingCart} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Revenue by month" subtitle={`${periodLabel} - daily revenue.`} />
          <CardBody><div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f766e" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} interval={tickInterval} minTickGap={24} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} tickFormatter={(v) => "$" + v} width={48} />
                <Tooltip formatter={(v) => [usd(Number(v ?? 0)), "Revenue"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
                <Area type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={2.5} fill="url(#revFill)" dot={false} activeDot={{ r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div></CardBody>
        </Card>

        <Card>
          <CardHeader title="New users by month" subtitle={`${periodLabel} - new users per day.`} />
          <CardBody><div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usersData} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} interval={tickInterval} minTickGap={24} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} allowDecimals={false} width={40} />
                <Tooltip formatter={(v) => [Number(v ?? 0), "New users"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
                <Bar dataKey="users" fill="#0f766e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div></CardBody>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader title="Recent orders" subtitle="Latest payment activity." action={<Link href="/admin/orders" className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800">View all <IconArrowUpRight size={14} /></Link>} />
          <TableWrap><Table><TableHead><tr><Th>Order</Th><Th>Customer</Th><Th>Plan</Th><Th>Amount</Th><Th>Status</Th><Th>Date</Th></tr></TableHead><TableBody>
            {loading ? <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">Loading...</td></tr> : recent.map((o) => (
              <tr key={o.id} className="text-slate-700">
                <Td className="font-medium text-slate-900">{o.orderNo}</Td>
                <Td>{o.customer}</Td>
                <Td>{o.plan}</Td>
                <Td>{usd(o.amount)}</Td>
                <Td><Badge tone={o.status === "paid" ? "success" : o.status === "pending" ? "warning" : o.status === "failed" ? "danger" : "violet"}>{o.status}</Badge></Td>
                <Td className="text-slate-500">{o.createdAt}</Td>
              </tr>
            ))}
            {!loading && recent.length === 0 ? <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">No orders yet.</td></tr> : null}
          </TableBody></Table></TableWrap>
        </Card>
      </div>
    </>
  );
}
