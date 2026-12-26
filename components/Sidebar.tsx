"use client";

import { useRouter } from "next/navigation";
import { IconLogout } from "@tabler/icons-react";
import { Menu } from "./Menu";
import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";

type SidebarProps = {
  active: string;
  className?: string;
  onNavigate?: () => void;
  showBrand?: boolean;
};

function initials(name?: string | null, email?: string | null) {
  const src = (name || email || "U").trim();
  const parts = src.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return src.slice(0, 2).toUpperCase();
}

export function Sidebar({ active, className = "", onNavigate, showBrand = true }: SidebarProps) {
  const { m, locale } = useLocale();
  const { user } = useAppData();
  const router = useRouter();
  const name = user?.name || "User";
  const email = user?.email || "";
  const avatarUrl = user?.avatarUrl;

  async function logout() {
    try {
      await api.post("/auth/logout");
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <div className={`flex h-full flex-col bg-white ${className}`}>
      {showBrand ? (
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-base font-bold text-white shadow-sm">
            PA
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-slate-900">{m.app.name}</p>
            <p className="truncate text-xs md:text-sm text-slate-500">{m.app.workspace}</p>
          </div>
        </div>
      ) : null}

      <div className="flex-1 overflow-y-auto">
        <Menu active={active} onNavigate={onNavigate} />
      </div>

      <div className="space-y-2 border-t border-slate-200 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} referrerPolicy="no-referrer" className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-inset ring-teal-200" />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200 md:text-sm">
              {initials(name, email)}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">{name}</p>
            <p className="truncate text-xs text-slate-500 md:text-sm">{email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <IconLogout size={16} stroke={1.8} className="text-slate-400" />
          <span>{locale === "id" ? "Keluar" : "Log out"}</span>
        </button>
      </div>
    </div>
  );
}
