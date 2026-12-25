type ProgressBarProps = {
  value: number;
  max?: number;
  tone?: "teal" | "amber" | "rose";
  className?: string;
};

const tones = {
  teal: "bg-teal-600",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
} as const;

export function ProgressBar({ value, max = 100, tone = "teal", className = "h-2" }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={`w-full rounded-full bg-slate-100 ${className}`.trim()}>
      <div className={`h-full rounded-full ${tones[tone]}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function progressTone(pct: number): "teal" | "amber" | "rose" {
  if (pct >= 100) return "rose";
  if (pct >= 85) return "amber";
  return "teal";
}

