"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconLogout, IconX, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Nav, type NavGroup, type NavItem } from "./Nav";
import { Sidebar } from "./Sidebar";
import { api } from "@/lib/api";
import { billingApi, type MyOrder } from "@/lib/billing/api";
import { BrandLockup } from "@/components/ui/Brand";

type HeaderAction = { href: string; label: string };

type AppShellProps = {
  active: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  brand: { name: string; subtitle: string; mark: string };
  items?: NavItem[];
  groups?: NavGroup[];
  mainLabel?: string;
  user: { name: string; email: string; avatarUrl?: string | null } | null;
  loading?: boolean;
  requireAuth?: boolean;
  loginHref?: string;
  requireSetup?: boolean;
  setupCompleted?: boolean;
  setupHref?: string;
  logoutLabel: string;
  headerAction?: HeaderAction;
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

export function AppShell({ active, title, subtitle, children, brand, items, groups, mainLabel, user, loading, requireAuth, loginHref = "/login", requireSetup, setupCompleted, setupHref = "/setup", logoutLabel, headerAction, planLabel, planTitle, planModalTitle, planModalSubtitle }: AppShellProps) {
  const [open, setOpen] = useState(false);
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
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const showFab = !!headerAction && pathname !== headerAction.href;
  const name = user?.name || user?.email?.split("@")[0] || "User";
  const email = user?.email || "";
  const avatarUrl = user?.avatarUrl;

  useEffect(() => {
    if (requireAuth && !loading && !user) router.replace(loginHref);
  }, [requireAuth, loading, user, router, loginHref]);

  useEffect(() => {
    if (requireSetup && !loading && user && !setupCompleted && pathname !== setupHref) {
      const next = encodeURIComponent(pathname || "/dashboard");
      router.replace(`${setupHref}?next=${next}`);
    }
  }, [requireSetup, loading, user, setupCompleted, pathname, router, setupHref]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => { setOpen(false); requestAnimationFrame(() => openButtonRef.current?.focus()); };

  async function logout() {
    try { await api.post("/auth/logout"); } finally { close(); router.push(loginHref); router.refresh(); }
  }

  if (requireAuth && !loading && !user) return null;
  if (requireSetup && !loading && user && !setupCompleted && pathname !== setupHref) return null;

  return (
    <div className="h-screen overflow-hidden bg-[#F7F8FA] text-slate-900">
      <div className="flex h-full">
        <aside className="hidden w-[260px] shrink-0 border-r border-slate-200 bg-white lg:block">
          <Sidebar active={active} brand={brand} items={items} groups={groups} mainLabel={mainLabel} user={user} logoutLabel={logoutLabel} loginHref={loginHref} planLabel={planLabel} planTitle={planTitle} planModalTitle={planModalTitle} planModalSubtitle={planModalSubtitle} />
        </aside>

        <div className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
          <button type="button" aria-label="Close menu" tabIndex={open ? 0 : -1} onClick={close} className={`absolute inset-0 bg-slate-900/35 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
          <aside id="mobile-nav" className={`absolute inset-y-0 left-0 flex w-[min(84vw,320px)] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-200 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}>
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-5">
              <BrandLockup className="flex min-w-0 items-center gap-3" />
              <button type="button" onClick={close} tabIndex={open ? 0 : -1} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50" aria-label="Close menu">
                <IconX size={18} stroke={1.8} />
              </button>
            </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <Nav active={active} onNavigate={close} items={items} groups={groups} mainLabel={mainLabel} />
          </div>

            <div className="shrink-0 space-y-3 border-t border-slate-200 p-4">
              {headerAction ? (
                <Link href={headerAction.href} onClick={close} tabIndex={open ? 0 : -1} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-base font-medium text-white hover:bg-teal-800">
                  <IconPlus size={16} stroke={1.8} />
                  <span>{headerAction.label}</span>
                </Link>
              ) : null}
              <button type="button" onClick={() => { close(); setPlanOpen(true); }} className="flex w-full items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 text-left transition hover:bg-slate-100">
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
              <button type="button" onClick={logout} tabIndex={open ? 0 : -1} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">
                <IconLogout size={16} stroke={1.8} className="text-slate-400" />
                <span>{logoutLabel}</span>
              </button>
            </div>
          </aside>
        </div>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="shrink-0 border-b border-slate-200/80 bg-white/95 backdrop-blur">
            <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <button ref={openButtonRef} type="button" onClick={() => setOpen(true)} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded={open}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16" /></svg>
                </button>
                <div className="min-w-0">
                  {title ? <p className="truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">{title}</p> : null}
                  {subtitle ? <p className="truncate text-xs text-slate-500 md:text-sm">{subtitle}</p> : null}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                {headerAction ? (
                  <Link href={headerAction.href} className="hidden items-center gap-2 rounded-lg bg-teal-700 px-3.5 py-2 text-base font-medium text-white hover:bg-teal-800 sm:inline-flex">
                    <IconPlus size={16} stroke={1.8} />
                    <span>{headerAction.label}</span>
                  </Link>
                ) : null}
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} referrerPolicy="no-referrer" className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-inset ring-teal-200" title={name} />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200 md:text-sm" title={name}>{initials(name, email)}</div>
                )}
              </div>
            </div>
          </header>

          <main className={`min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 ${showFab ? "pb-24 sm:pb-6" : ""}`}>
            <div className="mx-auto max-w-[1400px] space-y-6">{children}</div>
          </main>

          {showFab ? (
            <Link href={headerAction!.href} className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg shadow-teal-700/25 transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 sm:hidden" aria-label={headerAction!.label}>
              <IconPlus size={24} stroke={1.8} />
            </Link>
          ) : null}
        </div>
      </div>

      {planOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close" onClick={() => setPlanOpen(false)} className="absolute inset-0 bg-slate-900/45" />
          <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">{planTitle ?? "Plan"}</p>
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
