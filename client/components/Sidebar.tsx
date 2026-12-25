"use client";

import { Menu } from "./Menu";
import { useLocale } from "@/lib/i18n";

type SidebarProps = {
  active: string;
  className?: string;
  onNavigate?: () => void;
  showBrand?: boolean;
};

export function Sidebar({ active, className = "", onNavigate, showBrand = true }: SidebarProps) {
  const { m } = useLocale();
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

      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200 md:text-sm">
            IM
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">Ibrahim</p>
            <p className="truncate text-xs text-slate-500 md:text-sm">ibrahim@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
