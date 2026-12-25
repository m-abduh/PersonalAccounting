import { Menu } from "./Menu";

type SidebarProps = {
  active: string;
  className?: string;
  onNavigate?: () => void;
  showBrand?: boolean;
};

export function Sidebar({ active, className = "", onNavigate, showBrand = true }: SidebarProps) {
  return (
    <div className={`flex h-full flex-col bg-white ${className}`}>
      {showBrand ? (
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-base font-bold text-white shadow-sm">
            PA
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-slate-900">Personal Accounting</p>
            <p className="truncate text-xs md:text-sm text-slate-500">Personal workspace</p>
          </div>
        </div>
      ) : null}

      <div className="flex-1 overflow-y-auto">
        <Menu active={active} onNavigate={onNavigate} />
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <p className="text-xs md:text-sm font-medium text-slate-700">Signed in as</p>
          <p className="mt-1 text-base font-semibold text-slate-900">Ibrahim</p>
          <p className="mt-0.5 text-xs md:text-sm text-slate-500">ibrahim@example.com</p>
        </div>
      </div>
    </div>
  );
}
