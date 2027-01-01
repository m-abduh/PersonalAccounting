"use client";

import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/finance";
import { AppShell as BaseAppShell } from "@/components/app/AppShell";
import { getProductNav } from "@/lib/product-nav";

type AppShellProps = {
  active: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function AppShell({ active, title, subtitle, children }: AppShellProps) {
  const { m, locale } = useLocale();
  const { user, loading } = useAppData();

  const items = getProductNav({
    dashboard: m.nav.dashboard,
    accounts: m.nav.accounts,
    transactions: m.nav.transactions,
    budgets: m.nav.budgets,
    assets: m.nav.assetsLiabilities,
    accounting: m.nav.accounting,
    reports: m.nav.reports,
    settings: m.nav.settings,
  });

  return (
    <BaseAppShell
      active={active}
      title={title}
      subtitle={subtitle}
      brand={{ name: m.app.name, subtitle: m.app.workspace, mark: "PA" }}
      items={items}
      mainLabel={m.nav.mainMenu}
      user={user ? { name: user.name || user.email?.split("@")[0] || "User", email: user.email || "", avatarUrl: user.avatarUrl } : null}
      loading={loading}
      requireAuth
      loginHref="/login"
      logoutLabel={locale === "id" ? "Keluar" : "Log out"}
      headerAction={{ href: "/transactions/new", label: m.common.addTransaction }}
    >
      {children}
    </BaseAppShell>
  );
}
