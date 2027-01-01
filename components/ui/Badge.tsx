import type { ReactNode } from "react";

type BadgeTone = "success" | "warning" | "danger" | "neutral" | "info" | "teal" | "violet";

const tones: Record<BadgeTone, string> = {
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-rose-50 text-rose-700",
  neutral: "bg-slate-100 text-slate-600",
  info: "bg-sky-50 text-sky-700",
  teal: "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100",
  violet: "bg-violet-50 text-violet-700",
};

export function Badge({ children, tone = "neutral", className = "" }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs md:text-sm font-medium ${tones[tone]} ${className}`.trim()}>{children}</span>;
}

const dotStyles = {
  success: { dot: "bg-emerald-500", text: "text-emerald-700" },
  warning: { dot: "bg-amber-500", text: "text-amber-700" },
  danger: { dot: "bg-rose-500", text: "text-rose-700" },
} as const;

export function StatusDot({ label = "Active", tone = "success" }: { label?: string; tone?: keyof typeof dotStyles }) {
  const s = dotStyles[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-medium ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {label}
    </span>
  );
}

