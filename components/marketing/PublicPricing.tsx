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
  const autoCheckoutHandled = useRef(false);

  useEffect(() => {
    billingApi.plans().then((rows) => {
      const planState = (user as any)?.planState as
        | { trialUsed?: boolean; hasEverPaid?: boolean; currentPlanSlug?: string | null; currentPlanActive?: boolean; scheduledPaidSlug?: string | null; highestPaidDurationDays?: number; activeOrScheduledPaidSlugs?: string[] }
        | undefined;
      const currentSlug = planState?.currentPlanSlug ?? user?.currentPlan?.slug ?? null;
      const currentActive = !!planState?.currentPlanActive;
      const trialUsed = !!planState?.trialUsed || (!!user && !!currentSlug); // if any current plan exists, trial was at least started
      const hasEverPaid = !!planState?.hasEverPaid;
      const scheduledPaidSlug = planState?.scheduledPaidSlug ?? null;
      const highestPaidDays = planState?.highestPaidDurationDays ?? 0;
      const activeOrScheduledPaidSlugs = new Set(planState?.activeOrScheduledPaidSlugs ?? []);

      setPlans(rows.map((p) => {
        const isTrial = p.slug === "free-trial" || p.price <= 0;
        let state: PricingPlan["state"] = "available";
        let cta = p.price === 0 ? m.marketing.startTrial : m.marketing.choosePlan;
        let disabledReason: string | undefined;

        if (currentSlug && p.slug === currentSlug && currentActive) {
          state = "current";
          cta = "Current plan";
          disabledReason = "You are currently on this plan.";
        } else if (scheduledPaidSlug && p.slug === scheduledPaidSlug) {
          state = "scheduled";
          cta = "Scheduled";
          disabledReason = "This paid plan will start after your current plan ends.";
        } else if (isTrial) {
          if (user || trialUsed) {
            state = "used";
            cta = "Trial used";
            disabledReason = "Free trial is only available once for new accounts.";
          } else {
            cta = m.marketing.startTrial;
          }
        } else {
          // paid plans
          if (activeOrScheduledPaidSlugs.has(p.slug) || (scheduledPaidSlug && p.slug === scheduledPaidSlug) || (currentActive && currentSlug === p.slug)) {
            state = (scheduledPaidSlug && p.slug === scheduledPaidSlug && !(currentActive && currentSlug === p.slug)) ? "scheduled" : "current";
            cta = state === "scheduled" ? "Scheduled" : "Current plan";
            disabledReason = state === "scheduled" ? "This paid plan will start after your current plan ends." : "You are currently on this plan.";
          } else if (hasEverPaid && p.durationDays < highestPaidDays) {
            state = "locked";
            cta = "Not available";
            disabledReason = "Downgrade is not available.";
          }
          if (!user) {
            // before signup: paid plans are selectable but will route to login then checkout
            if (state === "available") cta = m.marketing.choosePlan;
          }
        }

        return {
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
          cta,
          paddlePriceId: p.paddlePriceId,
          features: p.features || [],
          isTrial,
          state,
          disabledReason,
        };
      }));
    }).catch(() => setPlans([])).finally(() => setLoading(false));
  }, [m.marketing.startTrial, m.marketing.choosePlan, user]);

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

  useEffect(() => {
    if (autoCheckoutHandled.current || loading || userLoading || !user || plans.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const checkoutPlan = params.get("checkoutPlan");
    if (!checkoutPlan) return;
    const plan = plans.find((p) => p.slug === checkoutPlan || p.name === checkoutPlan);
    if (!plan) return;
    if (plan.state === "current" || plan.state === "active" || plan.state === "scheduled" || plan.state === "used" || plan.state === "locked") return;
    if (plan.isTrial || plan.price === "$0") return;
    autoCheckoutHandled.current = true;
    const clean = new URL(window.location.href);
    clean.searchParams.delete("checkoutPlan");
    window.history.replaceState({}, "", clean.toString());
    void openPaddleCheckout(plan);
  }, [loading, userLoading, user, plans]);

  async function ensurePaddle() {
    const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    if (!token) return null;
    if (window.Paddle?.Initialized) { paddleReady.current = true; return window.Paddle; }
    if (window.Paddle && paddleReady.current) return window.Paddle;
    await new Promise<void>((resolve) => {
      const existing = document.querySelector('script[data-paddle="true"]') as HTMLScriptElement | null;
      const init = () => {
        try {
          const env = process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox";
          if (env === "sandbox") window.Paddle?.Environment?.set("sandbox");
          if (!window.Paddle?.Initialized) window.Paddle?.Initialize?.({ token });
          paddleReady.current = true;
        } catch { /* ignore */ }
        resolve();
      };
      if (existing) {
        if (window.Paddle) { init(); return; }
        existing.addEventListener("load", init, { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
      s.async = true;
      s.dataset.paddle = "true";
      s.onload = init;
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
    return window.Paddle?.Initialized ? window.Paddle : null;
  }

  async function openPaddleCheckout(plan: PricingPlan) {
    if (!plan.paddlePriceId) {
      alert("This plan is not available for checkout yet (missing Paddle price ID).");
      return;
    }
    const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    if (!token) {
      alert("Paddle checkout is not configured (missing NEXT_PUBLIC_PADDLE_CLIENT_TOKEN).");
      return;
    }
    const paddle = await ensurePaddle();
    if (!paddle) {
      alert("Paddle checkout is not ready. Please try again.");
      return;
    }
    setBusyPlan(plan.id ?? plan.name);
    try {
      paddle.Checkout.open({
        items: [{ priceId: plan.paddlePriceId, quantity: 1 }],
        ...(user?.email ? { customer: { email: user.email } } : {}),
        customData: { planSlug: plan.slug || plan.name, userId: user?.id || null },
        settings: { displayMode: "overlay", theme: "light", successUrl: `${window.location.origin}/checkout/success` },
      });
    } finally {
      setBusyPlan(null);
    }
  }

  async function onSelectPlan(plan: PricingPlan) {
    if (userLoading) return;
    if (plan.state === "current" || plan.state === "active" || plan.state === "scheduled" || plan.state === "used" || plan.state === "locked") return;
    const planKey = plan.slug || plan.name;
    const isTrial = !!plan.isTrial || plan.price === "$0";

    if (!user) {
      if (isTrial) {
        window.location.href = "/login";
        return;
      }
      const next = `/plan?checkoutPlan=${encodeURIComponent(planKey)}`;
      window.location.href = `/login?next=${encodeURIComponent(next)}`;
      return;
    }

    // logged in
    if (isTrial) {
      window.location.href = "/dashboard";
      return;
    }
    await openPaddleCheckout(plan);
  }

  if (loading) return <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Loading plans...</div>;
  if (!plans.length) return <PricingCards className="mt-12" />;
  return <PricingCards className="mt-12" plans={plans} onSelectPlan={onSelectPlan} busyPlan={busyPlan} />;
}
