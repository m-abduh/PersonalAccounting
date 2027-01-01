import { IconWallet } from "@tabler/icons-react";

type BrandProps = {
  className?: string;
  markClassName?: string;
  nameClassName?: string;
  byClassName?: string;
};

export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm ring-1 ring-inset ring-white/10 ${className}`}
    >
      <IconWallet className="h-[58%] w-[58%]" stroke={1.8} />
    </span>
  );
}

export function BrandName({
  nameClassName = "block text-base font-semibold leading-tight text-slate-900",
  byClassName = "block text-[10px] font-medium text-slate-500 md:text-xs",
}: Pick<BrandProps, "nameClassName" | "byClassName">) {
  return (
    <span className="min-w-0 leading-none">
      <span className={nameClassName}>Budget</span>
      <span className={byClassName}>by Koqen</span>
    </span>
  );
}

export function BrandLockup({ className = "flex items-center gap-3", markClassName, nameClassName, byClassName }: BrandProps) {
  return (
    <div className={className}>
      <BrandMark className={markClassName} />
      <div className="min-w-0">
        <BrandName nameClassName={nameClassName} byClassName={byClassName} />
      </div>
    </div>
  );
}
