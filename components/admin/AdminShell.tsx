"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell as BaseAppShell } from "@/components/app/AppShell";
import { adminNavGroups } from "@/lib/admin/nav";
import { useAppData } from "@/lib/data-context";

const flat = adminNavGroups.flatMap((g) => g.items);

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin/dashboard";
  const router = useRouter();
  const { user, loading } = useAppData();
  const isLogin = pathname === "/admin/login";
  const active = flat.find((i) => pathname === i.href || pathname.startsWith(i.href + "/"))?.href || "/admin/dashboard";

  useEffect(() => {
    if (isLogin || loading) return;
    if (!user) router.replace("/admin/login");
    else if ((user as any).role !== "ADMIN") router.replace("/admin/login?denied=1");
  }, [loading, user, router, isLogin]);

  if (isLogin) return <>{children}</>;

  if (loading) {
    return <div className="min-h-screen bg-slate-100 flex items-center justify-center text-sm text-slate-500">Loading admin...</div>;
  }
  if (!user || (user as any).role !== "ADMIN") {
    return <div className="min-h-screen bg-slate-100 flex items-center justify-center text-sm text-slate-500">Redirecting...</div>;
  }

  return (
    <BaseAppShell
      active={active}
      brand={{ name: "Personal Accounting", subtitle: "Admin Panel", mark: "PA" }}
      groups={adminNavGroups}
      user={{ name: user.name || "Admin", email: user.email, avatarUrl: (user as any).avatarUrl ?? null }}
      logoutLabel="Log out"
      loginHref="/login"
    >
      {children}
    </BaseAppShell>
  );
}
