"use client";

import { useEffect, useMemo, useState } from "react";
import { Button, PageHeader, Modal, Field, Input, Select, ActionMenu } from "@/components/ui";
import { PricingCards, type PricingPlan } from "@/components/marketing";
import { adminApi } from "@/lib/admin/api";
import type { AdminPlan } from "@/lib/admin/types";

const defaultBullets = ["Track accounts & balances", "Record income & expenses", "Budgets & spending insights", "All features included"];

type Draft = { name: string; price: string; currency: string; durationDays: string; durationLabel: string; description: string; features: string; active: string; popular: string; badge: string; paddleProductId: string; paddlePriceId: string; sortOrder: string };
const empty: Draft = { name: "", price: "0", currency: "USD", durationDays: "30", durationLabel: "1 month", description: "", features: defaultBullets.join(", "), active: "true", popular: "false", badge: "", paddleProductId: "", paddlePriceId: "", sortOrder: "0" };

function fmtPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD", maximumFractionDigits: 0 }).format(price || 0);
}
function periodLabel(days: number, label: string) {
  if (days === 15) return "/ 15 days";
  if (days === 30) return "/ 1 month";
  if (days === 90) return "/ 3 months";
  if (days === 180) return "/ 6 months";
  if (days === 365) return "/ 12 months";
  return label ? `/ ${label}` : "";
}
function toCard(p: AdminPlan): PricingPlan {
  const monthly = p.durationDays > 0 && p.price > 0 ? fmtPrice(Math.round((p.price / (p.durationDays / 30)) * 100) / 100, p.currency || "USD") : null;
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: fmtPrice(p.price, p.currency || "USD"),
    period: periodLabel(p.durationDays, p.durationLabel),
    note: p.durationLabel,
    desc: p.description || "-",
    popular: !!p.popular,
    badge: p.badge || undefined,
    monthly,
    cta: p.price === 0 ? "Start free trial" : "Choose plan",
    paddlePriceId: p.paddlePriceId,
    features: p.features?.length ? p.features : defaultBullets,
  };
}
function toDraft(p: AdminPlan): Draft {
  return {
    name: p.name,
    price: String(p.price ?? 0),
    currency: p.currency || "USD",
    durationDays: String(p.durationDays ?? 30),
    durationLabel: p.durationLabel || "",
    description: p.description || "",
    features: (p.features?.length ? p.features : defaultBullets).join(", "),
    active: p.active ? "true" : "false",
    popular: p.popular ? "true" : "false",
    badge: p.badge || "",
    paddleProductId: p.paddleProductId || "",
    paddlePriceId: p.paddlePriceId || "",
    sortOrder: String(p.sortOrder ?? 0),
  };
}

export default function PlansPage() {
  const [rows, setRows] = useState<AdminPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(empty);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  async function load() {
    try { setLoading(true); setError(null); setRows(await adminApi.plans()); }
    catch (e: any) { setError(e?.message || "Failed to load plans"); }
    finally { setLoading(false); }
  }
  async function syncPaddle() {
    try {
      setSyncing(true); setError(null); setSyncMsg(null);
      const res = await adminApi.syncPlansFromPaddle();
      setSyncMsg(res.message || `Synced from Paddle. Created ${res.created}, updated ${res.updated}.`);
      await load();
    } catch (e: any) {
      setError(e?.message || "Failed to sync from Paddle");
    } finally { setSyncing(false); }
  }
  useEffect(() => { void load(); }, []);

  const cards = useMemo(() => rows.map(toCard), [rows]);

  function openAdd() { setEditId(null); setDraft(empty); setOpen(true); }
  function openEdit(p: AdminPlan) { setEditId(p.id); setDraft(toDraft(p)); setOpen(true); }
  async function remove(id: string) {
    if (!confirm("Delete this plan?")) return;
    try { await adminApi.deletePlan(id); setRows((p) => p.filter((r) => r.id !== id)); }
    catch (e: any) { alert(e?.message || "Failed to delete plan"); }
  }
  async function save() {
    if (!draft.name.trim()) return;
    setSaving(true);
    const body = {
      name: draft.name.trim(),
      price: Number(draft.price || 0),
      currency: draft.currency.trim() || "USD",
      durationDays: Number(draft.durationDays || 30),
      durationLabel: draft.durationLabel.trim() || "1 month",
      description: draft.description.trim() || null,
      features: draft.features.split(",").map((f) => f.trim()).filter(Boolean),
      active: draft.active === "true",
      popular: draft.popular === "true",
      badge: draft.badge.trim() || null,
      paddleProductId: draft.paddleProductId.trim() || null,
      paddlePriceId: draft.paddlePriceId.trim() || null,
      sortOrder: Number(draft.sortOrder || 0),
    };
    try {
      if (!editId) {
        const created = await adminApi.createPlan(body);
        setRows((p) => [...p, created].sort((a,b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)));
      } else {
        const updated = await adminApi.updatePlan(editId, body);
        setRows((p) => p.map((r) => r.id === editId ? updated : r).sort((a,b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)));
      }
      setOpen(false); setEditId(null); setDraft(empty);
    } catch (e: any) { alert(e?.message || "Failed to save plan"); }
    finally { setSaving(false); }
  }

  return (
    <>
      <PageHeader
        title="Pricing Plans"
        subtitle="Plans offered by Personal Accounting. Sync from Paddle to import products/prices automatically."
        action={<div className="flex items-center gap-2"><Button variant="secondary" onClick={() => void syncPaddle()} disabled={syncing}>{syncing ? "Syncing..." : "Sync from Paddle"}</Button><Button variant="primary" onClick={openAdd}>Add plan</Button></div>}
      />
      {syncMsg ? <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{syncMsg}</div> : null}
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      {loading ? <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Loading plans...</div> : (
        <PricingCards
          plans={cards}
          bullets={defaultBullets}
          ctaDisabled
          renderPlanAction={(plan) => {
            const src = rows.find((r) => r.id === plan.id);
            if (!src) return null;
            return (
              <ActionMenu
                label="Plan actions"
                items={[
                  { label: "Edit", onClick: () => openEdit(src) },
                  { label: "Delete", tone: "danger", onClick: () => void remove(src.id) },
                ]}
              />
            );
          }}
        />
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={editId ? "Edit plan" : "Add plan"} description={editId ? "Update this pricing plan." : "Create a new pricing plan."} footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => void save()} disabled={saving}>{saving ? "Saving..." : (editId ? "Update plan" : "Save plan")}</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Plan name" required><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. 2 Months" /></Field>
          <Field label="Price"><Input type="number" min={0} value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="10" /></Field>
          <Field label="Currency"><Input value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })} placeholder="USD" /></Field>
          <Field label="Duration (days)"><Input type="number" min={1} value={draft.durationDays} onChange={(e) => setDraft({ ...draft, durationDays: e.target.value })} /></Field>
          <Field label="Duration label"><Input value={draft.durationLabel} onChange={(e) => setDraft({ ...draft, durationLabel: e.target.value })} placeholder="1 month" /></Field>
          <Field label="Sort order"><Input type="number" value={draft.sortOrder} onChange={(e) => setDraft({ ...draft, sortOrder: e.target.value })} /></Field>
          <Field label="Popular"><Select value={draft.popular} onChange={(e) => setDraft({ ...draft, popular: e.target.value })}><option value="false">No</option><option value="true">Yes</option></Select></Field>
          <Field label="Active"><Select value={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.value })}><option value="true">Active</option><option value="false">Inactive</option></Select></Field>
          <Field label="Badge"><Input value={draft.badge} onChange={(e) => setDraft({ ...draft, badge: e.target.value })} placeholder="Best value" /></Field>
          <Field label="Paddle price ID"><Input value={draft.paddlePriceId} onChange={(e) => setDraft({ ...draft, paddlePriceId: e.target.value })} placeholder="pri_..." /></Field>
          <Field label="Paddle product ID" className="sm:col-span-2"><Input value={draft.paddleProductId} onChange={(e) => setDraft({ ...draft, paddleProductId: e.target.value })} placeholder="pro_..." /></Field>
          <Field label="Description" className="sm:col-span-2"><Input value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Short plan description" /></Field>
          <Field label="Features (comma separated)" className="sm:col-span-2"><Input value={draft.features} onChange={(e) => setDraft({ ...draft, features: e.target.value })} placeholder="All features, Monthly billing, Cancel anytime" /></Field>
        </div>
      </Modal>
    </>
  );
}
