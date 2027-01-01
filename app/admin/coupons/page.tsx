"use client";
import { useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Button, Field, Select, Modal } from "@/components/ui";
import { adminCoupons as seed } from "@/lib/admin/mock";
import type { AdminCoupon } from "@/lib/admin/types";

const empty: AdminCoupon = { id: "", code: "", type: "percent", value: 10, uses: 0, maxUses: 100, status: "active", expiresAt: "2027-01-31" };

export default function CouponsPage() {
  const [rows, setRows] = useState<AdminCoupon[]>(seed);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState<AdminCoupon>(empty);
  const [open, setOpen] = useState(false);

  const filtered = rows.filter((r) => !q || r.code.toLowerCase().includes(q.toLowerCase()));
  function save() {
    if (!draft.code.trim()) return;
    setRows((prev) => [{ ...draft, id: "c" + (prev.length + 10), code: draft.code.toUpperCase() }, ...prev]);
    setDraft(empty); setOpen(false);
  }
  function toggle(id: string) { setRows((prev) => prev.map((r) => r.id === id ? { ...r, status: r.status === "active" ? "inactive" : "active" } : r)); }

  return (
    <>
      <PageHeader title="Discount Coupons" subtitle="Manage discount codes (client-only demo)." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add coupon</Button>} />
      <Card>
        <CardBody><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search code..." className="sm:max-w-xs" /></CardBody>
        <TableWrap><Table><TableHead><tr><Th>Code</Th><Th>Type</Th><Th>Value</Th><Th>Usage</Th><Th>Expires</Th><Th>Status</Th><Th>Action</Th></tr></TableHead><TableBody>
          {filtered.map((r) => (<tr key={r.id} className="text-slate-700"><Td className="font-medium text-slate-900">{r.code}</Td><Td className="capitalize">{r.type}</Td><Td>{r.type === "percent" ? r.value + "%" : "$" + r.value}</Td><Td>{r.uses} / {r.maxUses}</Td><Td className="text-slate-500">{r.expiresAt}</Td><Td><Badge tone={r.status === "active" ? "success" : "neutral"}>{r.status}</Badge></Td><Td><button type="button" onClick={() => toggle(r.id)} className="text-sm font-medium text-teal-700 hover:text-teal-800">{r.status === "active" ? "Disable" : "Enable"}</button></Td></tr>))}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add coupon" description="Create a new discount code." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Create coupon</Button></div>}>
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
