"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IconLogout } from "@tabler/icons-react";
import { Nav, type NavGroup, type NavItem } from "./Nav";
import { api } from "@/lib/api";
import { billingApi, type MyOrder } from "@/lib/billing/api";

type SidebarProps = {
  active: string;
  className?: string;
  onNavigate?: () => void;
  showBrand?: boolean;
  brand: { name: string; subtitle: string; mark: string };
  items?: NavItem[];
  groups?: NavGroup[];
  mainLabel?: string;
  user: { name: string; email: string; avatarUrl?: string | null } | null;
  logoutLabel: string;
  loginHref?: string;
  planLabel?: string | null;
  planTitle?: string;
  planModalTitle?: string;
  planModalSubtitle?: string;
};

function initials(name?: string | null, email?: string | null) {
  const src = (name || email || "U").trim();
  const parts = src.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return src.slice(0, 2).toUpperCase();
}

export function Sidebar({ active, className = "", onNavigate, showBrand = true, brand, items, groups, mainLabel, user, logoutLabel, loginHref = "/login", planLabel, planTitle = "Plan", planModalTitle, planModalSubtitle }: SidebarProps) {
  const router = useRouter();
  const name = user?.name || "User";
  const email = user?.email || "";
  const avatarUrl = user?.avatarUrl;
  const [planOpen, setPlanOpen] = useState(false);
  const [orders, setOrders] = useState<MyOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    if (!planOpen) return;
    let alive = true;
    setOrdersLoading(true);
    setOrdersError(null);
    billingApi.myOrders()
      .then((rows) => { if (alive) setOrders(rows); })
      .catch((e: any) => { if (alive) setOrdersError(e?.message || "Failed to load billing history"); })
      .finally(() => { if (alive) setOrdersLoading(false); });
    return () => { alive = false; };
  }, [planOpen]);

  async function logout() {
    try { await api.post("/auth/logout"); } catch { /* ignore - clear local session anyway */ } finally { router.push(loginHref); router.refresh(); }
  }

  return (
    <div className={`flex h-full flex-col bg-white ${className}`}>
      {showBrand ? (
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-xs font-bold text-white shadow-sm">{brand.mark}</div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-slate-900">{brand.name}</p>
            <p className="truncate text-xs text-slate-500 md:text-sm">{brand.subtitle}</p>
          </div>
        </div>
      ) : null}

      <div className="flex-1 overflow-y-auto">
        <Nav active={active} onNavigate={onNavigate} items={items} groups={groups} mainLabel={mainLabel} />
      </div>

      <div className="space-y-2 border-t border-slate-200 p-4">
        <button type="button" onClick={() => setPlanOpen(true)} className="flex w-full items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 text-left transition hover:bg-slate-100">
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} referrerPolicy="no-referrer" className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-inset ring-teal-200" />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200 md:text-sm">{initials(name, email)}</div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-900">{name}</p>
            <p className="truncate text-xs text-slate-500 md:text-sm">{email}</p>
            {planLabel ? <p className="mt-1 truncate text-[11px] font-medium text-teal-700">{planLabel}</p> : null}
          </div>
        </button>
        <button type="button" onClick={logout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">
          <IconLogout size={16} stroke={1.8} className="text-slate-400" />
          <span>{logoutLabel}</span>
        </button>
      </div>

      {planOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close" onClick={() => setPlanOpen(false)} className="absolute inset-0 bg-slate-900/45" />
          <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{planTitle}</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">{planModalTitle || "Plan & billing"}</h2>
                <p className="mt-1 text-sm text-slate-500">{planLabel || "Your current plan and purchase history."}</p>
              </div>
              <button type="button" onClick={() => setPlanOpen(false)} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50" aria-label="Close">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-5">
              <div className="rounded-xl border border-teal-100 bg-teal-50/60 px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-teal-700">Current plan</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{planLabel || "No active plan"}</p>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">Purchase history</p>
                <p className="mt-1 text-xs text-slate-500 md:text-sm">Plans you have purchased.</p>
              </div>

              {ordersError ? <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{ordersError}</div> : null}

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                {ordersLoading ? (
                  <div className="px-4 py-6 text-sm text-slate-500">Loading...</div>
                ) : orders.length === 0 ? (
                  <div className="px-4 py-6 text-sm text-slate-500">No purchases yet.</div>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {orders.map((o) => (
                      <li key={o.id} className="flex items-start justify-between gap-4 px-4 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-900">{o.plan}</p>
                          <p className="mt-0.5 text-xs text-slate-500 md:text-sm">{new Date(o.paidAt || o.createdAt).toLocaleDateString()} · {o.orderNo}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-semibold text-slate-900">{new Intl.NumberFormat("en-US", { style: "currency", currency: o.currency || "USD" }).format(o.amount || 0)}</p>
                          <p className={`mt-0.5 text-[11px] font-medium ${o.status === "paid" ? "text-emerald-700" : o.status === "refunded" ? "text-amber-700" : "text-rose-700"}`}>{o.status}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
