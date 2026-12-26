"use client";

import { useEffect, useMemo, useState } from "react";
import { IconSparkles } from "@tabler/icons-react";
import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";

type Insight = { label: string; value: string; tone?: "good" | "warn" | "neutral" };
type AIAdvisorProps = { title?: string; subtitle?: string; summary?: string; insights?: Insight[]; context?: string };
type AiResult = { summary: string; insights: Insight[]; source?: string; model?: string | null; configured?: boolean; cached?: boolean; fingerprint?: string };

const cache = new Map<string, AiResult>();
const SUMMARY_FORMAT = "v2-html";

function isEnabled() {
  if (typeof window === "undefined") return true;
  return localStorage.getItem("pa_ai_enabled") !== "false";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeSummaryHtml(input: string) {
  if (!input) return "";
  const allowed = new Set(["strong", "b", "em", "i", "code", "br", "span", "p"]);
  const allowedColors = new Set(["#059669", "#dc2626", "#d97706", "#0f766e", "#334155", "#475569"]);
  let out = "";
  const tagRe = /<\/?([a-z0-9]+)(\s[^>]*?)?\s*\/?>/gi;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(input)) !== null) {
    out += escapeHtml(input.slice(last, m.index));
    const raw = m[0];
    const tag = (m[1] || "").toLowerCase();
    const attrs = m[2] || "";
    const closing = raw.startsWith("</");
    const selfClosing = raw.endsWith("/>") || tag === "br";
    if (allowed.has(tag)) {
      if (tag === "br") {
        out += "<br/>";
      } else if (closing) {
        out += `</${tag === "b" ? "strong" : tag === "i" ? "em" : tag}>`;
      } else {
        let safeAttrs = "";
        if (tag === "span") {
          const styleMatch = attrs.match(/style\s*=\s*["']([^"']*)["']/i);
          const colorMatch = styleMatch?.[1]?.match(/color\s*:\s*(#[0-9a-fA-F]{6})/i);
          const color = colorMatch?.[1]?.toLowerCase();
          if (color && allowedColors.has(color)) safeAttrs = ` style="color:${color}"`;
        }
        const normalized = tag === "b" ? "strong" : tag === "i" ? "em" : tag;
        out += `<${normalized}${safeAttrs}>${selfClosing && normalized !== "br" ? `</${normalized}>` : ""}`;
      }
    } else {
      out += escapeHtml(raw);
    }
    last = m.index + raw.length;
  }
  out += escapeHtml(input.slice(last));
  return out.replace(/\n/g, "<br/>");
}

function toParagraphHtml(input: string) {
  const parts = input
    .split(/<br\s*\/?>\s*<br\s*\/?>|\n\s*\n/gi)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return `<p>${parts[0]}</p>`;
  return parts.map((p) => `<p>${p}</p>`).join("");
}

export function AIAdvisor({ title, summary, context }: AIAdvisorProps) {
  const { m, locale } = useLocale();
  const { dataVersion, user } = useAppData();
  const heading = title ?? m.settings.aiConsultant;
  const cacheKey = context ? `${SUMMARY_FORMAT}|${context}|${locale}|${user?.baseCurrency || ""}` : null;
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
          const key = `${SUMMARY_FORMAT}|${context}|${locale}|${user.baseCurrency || ""}`;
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

  const fallback = !context && summary ? { summary, insights: [] as Insight[] } : null;
  const shown = live ?? fallback;
  const shownSummary = shown?.summary || (loading
    ? (locale === "id" ? "Menganalisis data keuangan..." : "Analyzing your finances...")
    : (locale === "id" ? "Aktifkan insight AI di Settings untuk melihat analisis." : "Enable AI insights in Settings to see analysis."));
  const safeHtml = useMemo(() => {
    const cleaned = sanitizeSummaryHtml(shownSummary);
    if (/<p[\s>]/i.test(cleaned)) return cleaned;
    return toParagraphHtml(cleaned);
  }, [shownSummary]);
  const statusLabel = loading ? (locale === "id" ? "Menganalisis" : "Analyzing") : (live ? (locale === "id" ? "Update terbaru" : "Updated") : null);

  return (
    <section className="rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50/70 via-white to-white p-4 shadow-sm md:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm ring-4 ring-teal-50">
          <IconSparkles size={18} stroke={1.8} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-semibold text-slate-900 md:text-base">{heading}</h2>
            {statusLabel ? <span className="inline-flex rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-inset ring-slate-200 md:text-xs">{statusLabel}</span> : null}
          </div>
          <div
            className="mt-2 space-y-2 text-sm leading-6 text-slate-600 [&_p]:m-0 [&_strong]:font-semibold [&_em]:text-slate-700 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.92em] [&_code]:text-slate-800"
            dangerouslySetInnerHTML={{ __html: safeHtml }}
          />
        </div>
      </div>
    </section>
  );
}
