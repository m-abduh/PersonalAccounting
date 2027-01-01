import type { ComponentType } from "react";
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
import type { NavItem } from "@/components/app/Nav";
import { navItems as source } from "@/lib/finance";

type IconType = ComponentType<{ size?: number; stroke?: number; className?: string }>;

const icons: Record<string, IconType> = {
  dashboard: IconLayoutDashboard,
  accounts: IconBuildingBank,
  transactions: IconArrowsExchange,
  budgets: IconChartPie2,
  assets: IconScale,
  accounting: IconBook2,
  reports: IconReportAnalytics,
  settings: IconSettings,
};

export function getProductNav(labels: Record<string, string>): NavItem[] {
  return source.map((item) => ({
    label: labels[item.icon] || item.label,
    href: item.href,
    icon: icons[item.icon],
  }));
}
