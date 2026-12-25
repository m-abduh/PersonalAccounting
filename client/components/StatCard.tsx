import type { ComponentType } from "react";

type IconType = ComponentType<{ size?: number; stroke?: number; className?: string }>;

type StatCardProps = {
  label: string;
  value: string;
  note?: string;
  tone?: "neutral" | "positive" | "negative";
  valueTone?: "default" | "positive" | "negative" | "teal";
  icon?: IconType;
};

const toneStyles = {
  neutral: {
    iconWrap: "bg-slate-100 text-slate-600 ring-slate-200",
    note: "text-slate-500",
  },
  positive: {
    iconWrap: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    note: "text-emerald-600",
  },
  negative: {
    iconWrap: "bg-rose-50 text-rose-600 ring-rose-100",
    note: "text-rose-600",
  },
};

const valueStyles = {
  default: "text-slate-900",
  positive: "text-emerald-600",
  negative: "text-rose-600",
  teal: "text-teal-700",
};

export function StatCard({
  label,
  value,
  note,
  tone = "neutral",
  valueTone = "default",
  icon: Icon,
}: StatCardProps) {
  const styles = toneStyles[tone];

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
      <div className="flex items-center gap-2">
        {Icon ? (
          <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${styles.iconWrap}`}>
            <Icon size={15} stroke={1.8} />
          </div>
        ) : null}
        <p className="min-w-0 truncate text-xs md:text-sm font-medium text-slate-500">{label}</p>
      </div>
      <p className={`mt-2.5 break-words text-base font-semibold leading-snug tracking-tight tabular-nums sm:mt-3 sm:text-2xl ${valueStyles[valueTone]}`}>{value}</p>
      {note ? <p className={`mt-1.5 text-xs md:text-sm leading-4 sm:mt-2 ${styles.note}`}>{note}</p> : null}
    </div>
  );
}
