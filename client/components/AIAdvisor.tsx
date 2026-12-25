"use client";

import { IconSparkles } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";

type Tone = "good" | "warn" | "neutral";

type Insight = {
  label: string;
  value: string;
  tone?: Tone;
};

type AIAdvisorProps = {
  title?: string;
  subtitle?: string;
  summary: string;
  insights: Insight[];
};

const valueTone: Record<Tone, string> = {
  good: "text-emerald-700",
  warn: "text-amber-700",
  neutral: "text-slate-800",
};
export function AIAdvisor({ title, subtitle, summary, insights }: AIAdvisorProps) {
  const { m } = useLocale();
  const heading = title ?? m.settings.aiConsultant;
  const sub = subtitle ?? m.settings.aiConsultantDesc;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
              <IconSparkles size={14} stroke={1.8} />
            </div>
            <p className="text-xs font-semibold text-slate-900 md:text-sm">{heading}</p>
            {sub ? <p className="hidden text-[11px] text-slate-400 sm:block md:text-xs">· {sub}</p> : null}
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-600 md:text-sm">{summary}</p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-2 lg:shrink-0 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
          {insights.map((item) => (
            <div key={item.label} className="flex min-w-0 flex-col justify-center px-3 first:pl-0 last:pr-0 lg:px-4">
              <p className="truncate text-[11px] font-medium text-slate-400 md:text-xs">{item.label}</p>
              <p className={`mt-0.5 truncate text-xs font-semibold tabular-nums md:text-sm ${valueTone[item.tone ?? "neutral"]}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
