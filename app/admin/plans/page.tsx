"use client";
import { useMemo, useState } from "react";
import { Button, PageHeader, Modal, Field, Input, Select, ActionMenu } from "@/components/ui";
import { PricingCards, type PricingPlan } from "@/components/marketing";

const seed: PricingPlan[] = [
  { name: "Free Trial", price: "$0", period: "/ 15 days", note: "15 days", desc: "Try all features free for 15 days.", popular: false, monthly: null, cta: "Choose plan" },
  { name: "1 Month", price: "$8", period: "/ 1 month", note: "Billed monthly", desc: "Flexible monthly plan.", popular: false, monthly: "$8", cta: "Choose plan" },
  { name: "3 Months", price: "$21", period: "/ 3 months", note: "Billed every 3 months", desc: "Build a consistent habit.", popular: false, monthly: "$7", cta: "Choose plan" },
  { name: "6 Months", price: "$36", period: "/ 6 months", note: "Billed every 6 months", desc: "More time to see real progress.", popular: true, badge: "Most popular", monthly: "$6", cta: "Choose plan" },
  { name: "1 Year", price: "$60", period: "/ 12 months", note: "Billed yearly", desc: "Best value for committed tracking.", popular: false, badge: "Best value", monthly: "$5", cta: "Choose plan" },
];
const defaultBullets = ["Track accounts & balances", "Record income & expenses", "Budgets & spending insights", "All features included"];

type Draft = { name: string; price: string; period: string; note: string; desc: string; monthly: string; popular: string; badge: string; features: string };
const empty: Draft = { name: "", price: "$0", period: "/ month", note: "", desc: "", monthly: "", popular: "no", badge: "", features: defaultBullets.join(", ") };
const toDraft = (p: PricingPlan): Draft => ({ name: p.name, price: p.price, period: p.period, note: p.note, desc: p.desc, monthly: p.monthly || "", popular: p.popular ? "yes" : "no", badge: p.badge || "", features: "" });
const fromDraft = (draft: Draft, prev?: PricingPlan): PricingPlan => ({
  name: draft.name.trim(),
  price: draft.price.trim() || "$0",
  period: draft.period.trim() || "/ month",
  note: draft.note.trim() || draft.period.trim(),
  desc: draft.desc.trim() || "-",
  popular: draft.popular === "yes",
  badge: draft.badge.trim() || undefined,
  monthly: draft.monthly.trim() || null,
  cta: prev?.cta || "Choose plan",
});

export default function PlansPage() {
  const [rows, setRows] = useState<PricingPlan[]>(seed);
  const [open, setOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<Draft>(empty);
  const [planFeatures, setPlanFeatures] = useState<Record<string, string[]>>({});
  const getFeatures = (p: PricingPlan) => planFeatures[p.name] ?? defaultBullets;

  function openAdd() { setEditIndex(null); setDraft(empty); setOpen(true); }
  function openEdit(i: number) { const p = rows[i]; setEditIndex(i); setDraft({ ...toDraft(p), features: getFeatures(p).join(", ") }); setOpen(true); }
  function remove(i: number) { const name = rows[i]?.name; setRows((p) => p.filter((_, idx) => idx !== i)); if (name) setPlanFeatures((m) => { const n = { ...m }; delete n[name]; return n; }); }
  function save() {
    if (!draft.name.trim()) return;
    const features = draft.features.split(",").map((f) => f.trim()).filter(Boolean);
    const next = fromDraft(draft, editIndex === null ? undefined : rows[editIndex]);
    if (editIndex === null) setRows((p) => [...p, next]);
    else {
      const oldName = rows[editIndex].name;
      setRows((p) => p.map((r, i) => (i === editIndex ? next : r)));
      if (oldName !== next.name) setPlanFeatures((m) => { const n = { ...m }; delete n[oldName]; return n; });
    }
    setPlanFeatures((m) => ({ ...m, [next.name]: features.length ? features : defaultBullets }));
    setDraft(empty); setEditIndex(null); setOpen(false);
  }

  return (
    <>
      <PageHeader
        title="Pricing Plans"
        subtitle="Plans offered by Personal Accounting."
        action={<Button variant="primary" onClick={openAdd}>Add plan</Button>}
      />
      <PricingCards
        plans={rows}
        bullets={defaultBullets}
        bulletsByPlan={planFeatures}
        ctaDisabled
        renderPlanAction={(plan, index) => (
          <ActionMenu
            label="Plan actions"
            items={[
              { label: "Edit", onClick: () => openEdit(index) },
              { label: "Delete", tone: "danger", onClick: () => remove(index) },
            ]}
          />
        )}
      />

      <Modal open={open} onClose={() => setOpen(false)} title={editIndex === null ? "Add plan" : "Edit plan"} description={editIndex === null ? "Create a new pricing plan." : "Update this pricing plan."} footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>{editIndex === null ? "Save plan" : "Update plan"}</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Plan name" required><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. 2 Months" /></Field>
          <Field label="Price"><Input value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="$10" /></Field>
          <Field label="Period"><Input value={draft.period} onChange={(e) => setDraft({ ...draft, period: e.target.value })} placeholder="/ 2 months" /></Field>
          <Field label="Billing note"><Input value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} placeholder="Billed every 2 months" /></Field>
          <Field label="Monthly equivalent"><Input value={draft.monthly} onChange={(e) => setDraft({ ...draft, monthly: e.target.value })} placeholder="$5" /></Field>
          <Field label="Badge"><Input value={draft.badge} onChange={(e) => setDraft({ ...draft, badge: e.target.value })} placeholder="Best value" /></Field>
          <Field label="Popular"><Select value={draft.popular} onChange={(e) => setDraft({ ...draft, popular: e.target.value })}><option value="no">No</option><option value="yes">Yes</option></Select></Field>
          <Field label="Description" className="sm:col-span-2"><Input value={draft.desc} onChange={(e) => setDraft({ ...draft, desc: e.target.value })} placeholder="Short plan description" /></Field>
          <Field label="Features (comma separated)" className="sm:col-span-2"><Input value={draft.features} onChange={(e) => setDraft({ ...draft, features: e.target.value })} placeholder="All features, Monthly billing, Cancel anytime" /></Field>
        </div>
      </Modal>
    </>
  );
}
