"use client";

import { useEffect, useRef, useState } from "react";
import { IconX, IconPlus, IconBell } from "@tabler/icons-react";
import Link from "next/link";
import { Menu } from "./Menu";
import { Sidebar } from "./Sidebar";

type AppShellProps = {
  active: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function AppShell({ active, title, subtitle, children }: AppShellProps) {
  const [open, setOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    openButtonRef.current?.focus();
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="h-screen overflow-hidden bg-[#f5f7fa] text-slate-900">
      <div className="flex h-full">
        <aside className="hidden w-[260px] shrink-0 border-r border-slate-200 lg:block">
          <Sidebar active={active} />
        </aside>

        <div
          className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`}
          aria-hidden={!open}
          inert={!open}
        >
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
            onClick={close}
            className={`absolute inset-0 bg-slate-900/40 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
          />
          <aside
            id="mobile-nav"
            className={`absolute inset-y-0 left-0 flex w-[min(19rem,calc(100vw-3.5rem))] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-200 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-base font-bold text-white shadow-sm">
                  PA
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-slate-900">Personal Accounting</p>
                  <p className="truncate text-xs md:text-sm text-slate-500">Personal workspace</p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                tabIndex={open ? 0 : -1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                aria-label="Close menu"
              >
                <IconX size={18} stroke={1.8} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <Menu active={active} onNavigate={close} />
            </div>

            <div className="shrink-0 space-y-3 border-t border-slate-200 p-4">
              <Link
                href="/transactions/new"
                onClick={close}
                tabIndex={open ? 0 : -1}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-base font-medium text-white hover:bg-teal-800"
              >
                <IconPlus size={16} stroke={1.8} />
                <span>Add transaction</span>
              </Link>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs md:text-sm font-medium text-slate-700">Signed in as</p>
                <p className="mt-1 text-base font-semibold text-slate-900">Ibrahim</p>
                <p className="mt-0.5 text-xs md:text-sm text-slate-500">ibrahim@example.com</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="shrink-0 border-b border-slate-200/80 bg-white/95 backdrop-blur">
            <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  ref={openButtonRef}
                  type="button"
                  onClick={() => setOpen(true)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
                  aria-label="Open menu"
                  aria-expanded={open}
                  aria-controls="mobile-nav"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 8h16" />
                    <path d="M4 16h10" />
                  </svg>
                </button>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">{title}</p>
                  <p className="truncate text-xs md:text-sm text-slate-500">{subtitle}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                  aria-label="Notifications"
                >
                  <IconBell size={18} stroke={1.8} />
                </button>
                <Link
                  href="/transactions/new"
                  className="hidden items-center gap-2 rounded-lg bg-teal-700 px-3.5 py-2 text-base font-medium text-white hover:bg-teal-800 sm:inline-flex"
                >
                  <IconPlus size={16} stroke={1.8} />
                  <span>Add transaction</span>
                </Link>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs md:text-sm font-semibold text-teal-800 ring-1 ring-inset ring-teal-200">
                  IM
                </div>
              </div>
            </div>
          </header>

          <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="mx-auto max-w-[1400px] space-y-6">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
