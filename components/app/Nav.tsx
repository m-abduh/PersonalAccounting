"use client";

import Link from "next/link";
import type { ComponentType } from "react";

export type NavIcon = ComponentType<{ size?: number; stroke?: number; className?: string }>;

export type NavItem = {
  label: string;
  href: string;
  icon: NavIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

type NavProps = {
  items?: NavItem[];
  groups?: NavGroup[];
  active: string;
  onNavigate?: () => void;
  mainLabel?: string;
};

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

function NavLink({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: () => void }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition md:text-base ${active ? "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-100" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
    >
      <Icon size={18} stroke={1.8} className={active ? "text-teal-700" : "text-slate-400"} />
      <span>{item.label}</span>
    </Link>
  );
}

export function Nav({ items, groups, active, onNavigate, mainLabel = "Menu" }: NavProps) {
  if (groups?.length) {
    return (
      <nav className="px-3 py-4">
        {groups.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="px-3 pb-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-400 md:text-sm">{group.label}</p>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.href}><NavLink item={item} active={isActive(active, item.href)} onNavigate={onNavigate} /></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    );
  }

  return (
    <nav className="px-3 py-4">
      <p className="px-3 pb-2 text-xs font-medium text-slate-400 md:text-sm">{mainLabel}</p>
      <ul className="space-y-1">
        {(items || []).map((item) => (
          <li key={item.href}><NavLink item={item} active={item.href === active} onNavigate={onNavigate} /></li>
        ))}
      </ul>
    </nav>
  );
}
