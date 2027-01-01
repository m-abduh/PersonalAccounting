"use client";

import { usePathname } from "next/navigation";
import { AppShell as BaseAppShell } from "@/components/app/AppShell";
import { adminNavGroups } from "@/lib/admin/nav";

const flat = adminNavGroups.flatMap((g) => g.items);

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin/dashboard";
  const active = flat.find((i) => pathname === i.href || pathname.startsWith(i.href + "/"))?.href || "/admin/dashboard";
  const current = flat.find((i) => i.href === active);

  return (
    <BaseAppShell
      active={active}
      brand={{ name: "Personal Accounting", subtitle: "Admin Panel", mark: "PA" }}
      groups={adminNavGroups}
      user={{ name: "Admin", email: "admin@personalaccounting.app", avatarUrl: null }}
      logoutLabel="Log out"
      loginHref="/login"
    >
      {children}
    </BaseAppShell>
  );
}
