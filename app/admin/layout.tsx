import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

export const instant = false;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-100" />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
