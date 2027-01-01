"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Button, Field, Select, Modal } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";
import type { AdminCoupon } from "@/lib/admin/types";

const empty: AdminCoupon = { id: "", code: "", type: "percent", value: 10, uses: 0, maxUses: 100, status: "active", expiresAt: "" };

export default function CouponsPage() {
  const [rows, setRows] = useState<AdminCoupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState<AdminCoupon>(empty);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load(){ try{ setLoading(true); setError(null); setRows(await adminApi.coupons()); } catch(e:any){ setError(e?.message||"Failed to load coupons"); } finally{ setLoading(false);} }
  useEffect(()=>{ void load(); },[]);

  const filtered = rows.filter((r) => !q || r.code.toLowerCase().includes(q.toLowerCase()));
  async function save() {
    if (!draft.code.trim()) return;
    setSaving(true);
    try {
      const created = await adminApi.createCoupon({ code: draft.code, type: draft.type === "percent" ? "PERCENT" : "FIXED", value: Number(draft.value||0), uses: Number(draft.uses||0), maxUses: Number(draft.maxUses||1), status: draft.status === "active" ? "ACTIVE" : "INACTIVE", expiresAt: draft.expiresAt || null });
      setRows((prev) => [created, ...prev]); setDraft(empty); setOpen(false);
    } catch(e:any){ alert(e?.message||"Failed to create coupon"); } finally { setSaving(false); }
  }
  async function toggle(r: AdminCoupon) {
    try { const updated = await adminApi.updateCoupon(r.id, { status: r.status === "active" ? "INACTIVE" : "ACTIVE" }); setRows((p)=>p.map(x=>x.id===r.id?updated:x)); }
    catch(e:any){ alert(e?.message||"Failed to update coupon"); }
  }

  return (
    <>
      <PageHeader title="Discount Coupons" subtitle="Manage discount codes." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add coupon</Button>} />
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <Card>
        <CardBody><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search code..." className="sm:max-w-xs" /></CardBody>
        <TableWrap><Table><TableHead><tr><Th>Code</Th><Th>Type</Th><Th>Value</Th><Th>Usage</Th><Th>Expires</Th><Th>Status</Th><Th>Action</Th></tr></TableHead><TableBody>
          {loading ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">Loading...</td></tr> : filtered.map((r) => (<tr key={r.id} className="text-slate-700"><Td className="font-medium text-slate-900">{r.code}</Td><Td className="capitalize">{r.type}</Td><Td>{r.type === "percent" ? r.value + "%" : "$" + r.value}</Td><Td>{r.uses} / {r.maxUses}</Td><Td className="text-slate-500">{r.expiresAt || "-"}</Td><Td><Badge tone={r.status === "active" ? "success" : "neutral"}>{r.status}</Badge></Td><Td><button type="button" onClick={() => void toggle(r)} className="text-sm font-medium text-teal-700 hover:text-teal-800">{r.status === "active" ? "Disable" : "Enable"}</button></Td></tr>))}
          {!loading && filtered.length === 0 ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">No coupons found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add coupon" description="Create a new discount code." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={()=>void save()} disabled={saving}>{saving?"Saving...":"Create coupon"}</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Code" required><Input value={draft.code} onChange={(e)=>setDraft({...draft,code:e.target.value})} placeholder="SAVE10" /></Field>
          <Field label="Type"><Select value={draft.type} onChange={(e)=>setDraft({...draft,type:e.target.value as AdminCoupon["type"]})}><option value="percent">Percent</option><option value="fixed">Fixed ($)</option></Select></Field>
          <Field label="Value"><Input type="number" min={0} value={draft.value} onChange={(e)=>setDraft({...draft,value:Number(e.target.value)})} /></Field>
          <Field label="Max uses"><Input type="number" min={0} value={draft.maxUses} onChange={(e)=>setDraft({...draft,maxUses:Number(e.target.value)})} /></Field>
          <Field label="Expires"><Input type="date" value={draft.expiresAt} onChange={(e)=>setDraft({...draft,expiresAt:e.target.value})} /></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as AdminCoupon["status"]})}><option value="active">Active</option><option value="inactive">Inactive</option></Select></Field>
        </div>
      </Modal>
    </>
  );
}
