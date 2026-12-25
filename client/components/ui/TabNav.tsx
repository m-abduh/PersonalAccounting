import type { ReactNode } from "react";

type Tab<T extends string> = {
  key: T;
  label: string;
  meta?: string;
  icon?: ReactNode;
};

type TabNavProps<T extends string> = {
  tabs: Tab<T>[];
  active: T;
  onChange: (key: T) => void;
  ariaLabel: string;
};

export function TabNav<T extends string>({ tabs, active, onChange, ariaLabel }: TabNavProps<T>) {
  return (
    <div className="sticky top-0 z-10 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-sm backdrop-blur">
      <nav className="flex gap-1 overflow-x-auto" aria-label={ariaLabel}>
        {tabs.map((tab) => {
          const isActive = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChange(tab.key)}
              className={`flex min-w-max items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition md:text-sm ${
                isActive
                  ? "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-100"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.meta ? (
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold md:text-sm ${isActive ? "bg-teal-100 text-teal-700" : "bg-slate-100 text-slate-500"}`}>
                  {tab.meta}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

