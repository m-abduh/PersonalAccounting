"use client";

import { useEffect, useState } from "react";
import { IconSparkles } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";

type Tone = "good" | "warn" | "neutral";

type Insight = {
  label: string;
  value: string;
  tone?: Tone;
};

type AIAdvisorProps = {
  title?: string;
  subtitle?: string;
  summary?: string;
  insights?: Insight[];
  context?: string;
};

type AiResult = { summary: string; insights: Insight[]; source?: string; model?: string | null; configured?: boolean; cached?: boolean; fingerprint?: string };

const valueTone: Record<Tone, string> = {
  good: "text-emerald-700",
  warn: "text-amber-700",
  neutral: "text-slate-800",
};

function isEnabled() {
  if (typeof window === "undefined") return true;
  const v = localStorage.getItem("pa_ai_enabled");
  return v !== "false";
}

export function AIAdvisor({ title, subtitle, summary, insights, context }: AIAdvisorProps) {
  const { m, locale } = useLocale();
  const { dataVersion, user } = useAppData();
  const heading = title ?? m.settings.aiConsultant;
  const [live, setLive] = useState<AiResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!context || !isEnabled() || !user) return;
    let cancelled = false;
    setLoading(true);
    api.post<AiResult>("/ai/analyze", { context })
      .then((res) => { if (!cancelled) setLive(res); })
      .catch(() => { /* keep fallback */ })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [context, locale, dataVersion, user?.baseCurrency, user?.locale]);

  const shownSummary = live?.summary || summary || (loading ? (locale === "id" ? "Menganalisis data keuangan..." : "Analyzing your finances...") : "");
  const shownInsights = (live?.insights?.length ? live.insights : insights) || [];
  const badge = live?.source === "groq" ? "Groq" : live?.source === "fallback" ? (locale === "id" ? "Otomatis" : "Auto") : live?.source === "cache" ? (locale === "id" ? "Tersimpan" : "Saved") : null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
              <IconSparkles size={14} stroke={1.8} />
            </div>
            <p className="truncate text-xs font-semibold text-slate-900 md:text-sm">{heading}</p>
            {badge ? <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 md:text-xs">{loading ? "..." : badge}</span> : (loading ? <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 md:text-xs">...</span> : null)}
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-600 md:text-sm">{shownSummary}</p>
        </div>
        {shownInsights.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-2 lg:max-w-[340px] lg:shrink-0 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
            {shownInsights.slice(0, 3).map((item, i) => (
              <div key={`${item.label}-${i}`} className="min-w-0">
                <p className="truncate text-[11px] font-medium text-slate-400">{item.label}</p>
                <p className={`mt-0.5 truncate text-xs font-semibold tabular-nums md:text-sm ${valueTone[item.tone ?? "neutral"]}`}>{item.value}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
