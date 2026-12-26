"use client";

import Link from "next/link";
import {
  IconLayoutDashboard,
  IconBuildingBank,
  IconArrowsExchange,
  IconChartPie2,
  IconScale,
  IconBook2,
  IconReportAnalytics,
  IconSettings,
} from "@tabler/icons-react";
import { navItems, type NavItem } from "@/lib/finance";
import { useLocale } from "@/lib/i18n";

type MenuProps = {
  active: string;
  onNavigate?: () => void;
};

const icons: Record<NavItem["icon"], typeof IconLayoutDashboard> = {
  dashboard: IconLayoutDashboard,
  accounts: IconBuildingBank,
  transactions: IconArrowsExchange,
  budgets: IconChartPie2,
  assets: IconScale,
  accounting: IconBook2,
  reports: IconReportAnalytics,
  settings: IconSettings,
};

export function Menu({ active, onNavigate }: MenuProps) {
  const { m } = useLocale();
  const labels: Record<NavItem["icon"], string> = {
    dashboard: m.nav.dashboard,
    accounts: m.nav.accounts,
    transactions: m.nav.transactions,
    budgets: m.nav.budgets,
    assets: m.nav.assetsLiabilities,
    accounting: m.nav.accounting,
    reports: m.nav.reports,
    settings: m.nav.settings,
  };

  return (
    <nav className="px-3 py-4">
      <p className="px-3 pb-2 text-xs font-medium text-slate-400 md:text-sm">
        {m.nav.mainMenu}
      </p>
      <ul className="space-y-1">
        {navItems.map((item) => {
          const isActive = item.href === active;
          const Icon = icons[item.icon];
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium transition ${
                  isActive
                    ? "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  size={18}
                  stroke={1.8}
                  className={isActive ? "text-teal-700" : "text-slate-400"}
                />
                <span className="font-medium">{labels[item.icon]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
