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

  const plan = user?.currentPlan ?? null;
  const planLabel = (() => {
    if (!plan) return locale === "id" ? "Tanpa paket aktif" : "No active plan";
    if (plan.daysLeft != null) {
      const dayWord = locale === "id" ? "hari" : (plan.daysLeft === 1 ? "day" : "days");
      const leftWord = locale === "id" ? "sisa" : "left";
      const used = plan.daysUsed != null && plan.totalDays != null
        ? (locale === "id" ? ` · hari ke-${Math.min(plan.daysUsed + 1, plan.totalDays)}/${plan.totalDays}` : ` · day ${Math.min(plan.daysUsed + 1, plan.totalDays)}/${plan.totalDays}`)
        : "";
      return `${plan.name} · ${plan.daysLeft} ${dayWord} ${leftWord}${used}`;
    }
    return plan.name;
  })();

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
      setupHref="/setup"
      requireSetup
      setupCompleted={!!user?.setupCompleted}
      logoutLabel={locale === "id" ? "Keluar" : "Log out"}
      headerAction={{ href: "/transactions/new", label: m.common.addTransaction }}
      planLabel={planLabel}
      planTitle={locale === "id" ? "Paket" : "Plan"}
      planModalTitle={locale === "id" ? "Paket kamu" : "Your plan"}
      planModalSubtitle={locale === "id" ? "Paket aktif kamu dan pilihan paket lainnya." : "Your current plan and other available plans."}
    >
      {children}
    </BaseAppShell>
  );
}
