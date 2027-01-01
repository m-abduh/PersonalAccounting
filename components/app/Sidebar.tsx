"use client";

import { useRouter } from "next/navigation";
import { IconLogout } from "@tabler/icons-react";
import { Nav, type NavGroup, type NavItem } from "./Nav";
import { api } from "@/lib/api";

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
};

function initials(name?: string | null, email?: string | null) {
  const src = (name || email || "U").trim();
  const parts = src.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return src.slice(0, 2).toUpperCase();
}

export function Sidebar({ active, className = "", onNavigate, showBrand = true, brand, items, groups, mainLabel, user, logoutLabel, loginHref = "/login", planLabel, planTitle = "Plan" }: SidebarProps) {
  const router = useRouter();
  const name = user?.name || "User";
  const email = user?.email || "";
  const avatarUrl = user?.avatarUrl;

  async function logout() {
    try { await api.post("/auth/logout"); } finally { router.push(loginHref); router.refresh(); }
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
        {planLabel ? (
          <div className="rounded-xl border border-teal-100 bg-teal-50/60 px-3 py-2">
            <p className="text-[11px] font-medium uppercase tracking-wide text-teal-700">{planTitle}</p>
            <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">{planLabel}</p>
          </div>
        ) : null}
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} referrerPolicy="no-referrer" className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-inset ring-teal-200" />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200 md:text-sm">{initials(name, email)}</div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">{name}</p>
            <p className="truncate text-xs text-slate-500 md:text-sm">{email}</p>
          </div>
        </div>
        <button type="button" onClick={logout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">
          <IconLogout size={16} stroke={1.8} className="text-slate-400" />
          <span>{logoutLabel}</span>
        </button>
      </div>
    </div>
  );
}
