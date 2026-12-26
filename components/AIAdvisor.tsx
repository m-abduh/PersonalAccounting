"use client";

import { useEffect, useState } from "react";
import { IconSparkles } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";

type Tone = "good" | "warn" | "neutral";
type Insight = { label: string; value: string; tone?: Tone };
type AIAdvisorProps = { title?: string; subtitle?: string; summary?: string; insights?: Insight[]; context?: string };
type AiResult = { summary: string; insights: Insight[]; source?: string; model?: string | null; configured?: boolean; cached?: boolean; fingerprint?: string };

const valueTone: Record<Tone, string> = {
  good: "text-emerald-700",
  warn: "text-amber-700",
  neutral: "text-slate-800",
};

const cache = new Map<string, AiResult>();

function isEnabled() {
  if (typeof window === "undefined") return true;
  return localStorage.getItem("pa_ai_enabled") !== "false";
}

export function AIAdvisor({ title, summary, insights, context }: AIAdvisorProps) {
  const { m, locale } = useLocale();
  const { dataVersion, user } = useAppData();
  const heading = title ?? m.settings.aiConsultant;
  const cacheKey = context ? `${context}|${locale}|${user?.baseCurrency || ""}` : null;
  const [live, setLive] = useState<AiResult | null>(() => (cacheKey ? cache.get(cacheKey) ?? null : null));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!cacheKey) return;
    const cached = cache.get(cacheKey);
    if (cached) setLive(cached);
  }, [cacheKey]);

  useEffect(() => {
    if (!context || !user) return;
    if (!isEnabled()) {
      setLive(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      try {
        const res = await api.post<AiResult>("/ai/analyze", { context });
        if (cancelled) return;
        if (res?.summary) {
          const key = `${context}|${locale}|${user.baseCurrency || ""}`;
          cache.set(key, res);
          setLive(res);
        }
      } catch {
        // keep previous cached/live result
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void run();
    return () => { cancelled = true; };
  }, [context, locale, dataVersion, user?.baseCurrency, user?.locale]);

  const fallback = !context ? (summary || insights?.length ? { summary: summary || "", insights: insights || [] } : null) : null;
  const shown = live ?? fallback;
  const shownSummary = shown?.summary || (loading ? (locale === "id" ? "Menganalisis data keuangan..." : "Analyzing your finances...") : "");
  const shownInsights = shown?.insights?.length ? shown.insights : [];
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
            {loading ? <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 md:text-xs">...</span> : badge ? <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 md:text-xs">{badge}</span> : null}
          </div>
          <p className="mt-2 min-h-[2.5rem] line-clamp-2 text-xs leading-5 text-slate-600 md:text-sm">{shownSummary}</p>
        </div>
        <div className="grid min-h-[2.25rem] grid-cols-3 gap-3 border-t border-slate-100 pt-2 lg:max-w-[340px] lg:shrink-0 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
          {(shownInsights.length ? shownInsights.slice(0, 3) : [0, 1, 2].map((i) => ({ label: "", value: "", tone: "neutral" as Tone, _k: i }))).map((item: any, i) => (
            <div key={`${item.label}-${i}`} className="min-w-0">
              <p className="truncate text-[11px] font-medium text-slate-400">{item.label || "\u00A0"}</p>
              <p className={`mt-0.5 truncate text-xs font-semibold tabular-nums md:text-sm ${valueTone[(item.tone as Tone) ?? "neutral"]}`}>{item.value || "\u00A0"}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
