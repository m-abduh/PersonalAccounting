import { IconSparkles } from "@tabler/icons-react";

type Tone = "good" | "warn" | "neutral";

type Insight = {
  label: string;
  value: string;
  tone?: Tone;
};

type AIAdvisorProps = {
  summary: string;
  insights: Insight[];
};

const valueTone: Record<Tone, string> = {
  good: "text-emerald-700",
  warn: "text-amber-700",
  neutral: "text-slate-800",
};

export function AIAdvisor({ summary, insights }: AIAdvisorProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
            <IconSparkles size={15} stroke={1.8} />
          </div>
          <p className="min-w-0 text-xs leading-6 text-slate-600 md:text-sm">{summary}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-3 lg:min-w-[340px] lg:shrink-0 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
          {insights.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="truncate text-[11px] font-medium text-slate-400 md:text-xs">{item.label}</p>
              <p className={`mt-1 truncate text-xs font-semibold tabular-nums md:text-sm ${valueTone[item.tone ?? "neutral"]}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
