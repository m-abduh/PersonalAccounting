"use client";

import { useEffect, useRef, useState } from "react";
import { PricingCards, type PricingPlan } from "@/components/marketing";
import { billingApi } from "@/lib/billing/api";
import { useLocale } from "@/lib/i18n";
import { useAppData } from "@/lib/data-context";

declare global { interface Window { Paddle?: any; } }

function fmtPrice(price: number, currency: string) {
  if (!price) return "$0";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD", maximumFractionDigits: 0 }).format(price);
}
function periodLabel(days: number, fallback: string) {
  if (days === 15) return "/ 15 days";
  if (days === 30) return "/ 1 month";
  if (days === 90) return "/ 3 months";
  if (days === 180) return "/ 6 months";
  if (days === 365) return "/ 12 months";
  return fallback ? `/ ${fallback}` : "";
}

export function PublicPricing() {
  const { m } = useLocale();
  const { user, loading: userLoading } = useAppData();
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyPlan, setBusyPlan] = useState<string | null>(null);
  const paddleReady = useRef(false);

  useEffect(() => {
    billingApi.plans().then((rows) => {
      setPlans(rows.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        price: fmtPrice(p.price, p.currency),
        period: periodLabel(p.durationDays, p.durationLabel),
        note: p.durationLabel,
        desc: p.description || "",
        popular: !!p.popular,
        badge: p.badge || undefined,
        monthly: p.durationDays > 0 && p.price > 0 ? fmtPrice(Math.round((p.price / (p.durationDays / 30)) * 100) / 100, p.currency) : null,
        cta: p.price === 0 ? m.marketing.startTrial : m.marketing.choosePlan,
        paddlePriceId: p.paddlePriceId,
        features: p.features || [],
      })));
    }).catch(() => setPlans([])).finally(() => setLoading(false));
  }, [m.marketing.startTrial, m.marketing.choosePlan]);

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    if (!token) return;
    if (window.Paddle?.Initialized) { paddleReady.current = true; return; }
    const existing = document.querySelector('script[data-paddle="true"]') as HTMLScriptElement | null;
    const init = () => {
      try {
        const env = process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox";
        if (env === "sandbox") window.Paddle?.Environment?.set("sandbox");
        window.Paddle?.Initialize?.({ token });
        paddleReady.current = true;
      } catch { /* ignore */ }
    };
    if (existing) { existing.addEventListener("load", init); if (window.Paddle) init(); return; }
    const s = document.createElement("script");
    s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    s.async = true;
    s.dataset.paddle = "true";
    s.onload = init;
    document.head.appendChild(s);
  }, []);

  async function onSelectPlan(plan: PricingPlan) {
    if (userLoading) return;
    const planKey = plan.slug || plan.name;
    if (!user) {
      const next = `/dashboard?checkoutPlan=${encodeURIComponent(planKey)}`;
      window.location.href = `/login?next=${encodeURIComponent(next)}`;
      return;
    }
    if (!plan.paddlePriceId || plan.price === "$0") {
      window.location.href = "/dashboard";
      return;
    }
    const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    if (!token || !window.Paddle) {
      alert("Paddle checkout is not configured. Please contact support.");
      return;
    }
    setBusyPlan(plan.id ?? plan.name);
    try {
      window.Paddle.Checkout.open({
        items: [{ priceId: plan.paddlePriceId, quantity: 1 }],
        customer: user.email ? { email: user.email } : undefined,
        customData: { planSlug: plan.slug || plan.name, userId: user.id },
        settings: { displayMode: "overlay", theme: "light", successUrl: `${window.location.origin}/dashboard?checkout=success` },
      });
    } finally {
      setBusyPlan(null);
    }
  }

  if (loading) return <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Loading plans...</div>;
  if (!plans.length) return <PricingCards className="mt-12" />;
  return <PricingCards className="mt-12" plans={plans} onSelectPlan={onSelectPlan} busyPlan={busyPlan} />;
}
