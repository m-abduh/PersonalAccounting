"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Select, Button, Modal, Field } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";
const usd = (v:number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Number(v||0));
import type { AdminOrder, AdminPlan } from "@/lib/admin/types";

const empty = { orderNo: "", customer: "", email: "", planId: "", amount: 0, status: "pending" as AdminOrder["status"], method: "Manual" };

export default function OrdersPage() {
  const [rows, setRows] = useState<AdminOrder[]>([]);
  const [plans, setPlans] = useState<AdminPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState(""); const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const [saving, setSaving] = useState(false);

  async function load() {
    try { setLoading(true); setError(null); const [o,p] = await Promise.all([adminApi.orders(), adminApi.plans()]); setRows(o); setPlans(p); }
    catch(e:any){ setError(e?.message || "Failed to load orders"); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => rows.filter((o) => {
    const hay = (o.orderNo + " " + o.customer + " " + o.email).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || o.status === status);
  }), [rows, q, status]);

  async function save() {
    if (!draft.customer.trim() || !draft.email.trim()) return;
    setSaving(true);
    try {
      const created = await adminApi.createOrder({ customerName: draft.customer, customerEmail: draft.email, planId: draft.planId || null, amount: Number(draft.amount || 0), currency: "USD", status: String(draft.status).toUpperCase(), provider: "MANUAL" });
      setRows((p) => [created, ...p]); setDraft(empty); setOpen(false);
    } catch(e:any){ alert(e?.message || "Failed to create order"); }
    finally { setSaving(false); }
  }

  async function mark(id: string, next: AdminOrder['status']) {
    try { const updated = await adminApi.updateOrder(id, { status: String(next).toUpperCase() }); setRows((p) => p.map((r) => r.id === id ? updated : r)); }
    catch(e:any){ alert(e?.message || "Failed to update order"); }
  }

  return (
    <>
      <PageHeader title="Order List" subtitle="Order records and payment status." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add order</Button>} />
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order or customer..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"paid",label:"Paid"},{value:"pending",label:"Pending"},{value:"failed",label:"Failed"},{value:"refunded",label:"Refunded"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Order no</Th><Th>Customer</Th><Th>Plan</Th><Th>Amount</Th><Th>Method</Th><Th>Status</Th><Th>Date</Th><Th>Action</Th></tr></TableHead><TableBody>
          {loading ? <tr><td colSpan={8} className="px-5 py-8 text-center text-sm text-slate-500">Loading...</td></tr> : filtered.map((o) => (<tr key={o.id} className="text-slate-700"><Td className="font-medium text-slate-900">{o.orderNo}</Td><Td><div>{o.customer}</div><div className="text-xs text-slate-500">{o.email}</div></Td><Td>{o.plan}</Td><Td>{usd(o.amount)}</Td><Td>{o.method}</Td><Td><Badge tone={o.status === "paid" ? "success" : o.status === "pending" ? "warning" : o.status === "failed" ? "danger" : "violet"}>{o.status}</Badge></Td><Td className="text-slate-500">{o.createdAt}</Td><Td>{o.status !== "paid" ? <button type="button" onClick={() => void mark(o.id, "paid")} className="text-sm font-medium text-teal-700 hover:text-teal-800">Mark paid</button> : <span className="text-xs text-slate-400">-</span>}</Td></tr>))}
          {!loading && filtered.length===0 ? <tr><td colSpan={8} className="px-5 py-8 text-center text-sm text-slate-500">No orders found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add order" description="Record a new order." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => void save()} disabled={saving}>{saving?"Saving...":"Save order"}</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Order no"><Input value={draft.orderNo} onChange={(e)=>setDraft({...draft,orderNo:e.target.value})} placeholder="Auto-generated" /></Field>
          <Field label="Customer name" required><Input value={draft.customer} onChange={(e)=>setDraft({...draft,customer:e.target.value})} /></Field>
          <Field label="Email" required><Input type="email" value={draft.email} onChange={(e)=>setDraft({...draft,email:e.target.value})} /></Field>
          <Field label="Plan"><Select value={draft.planId} onChange={(e)=>{ const p=plans.find(x=>x.id===e.target.value); setDraft({...draft,planId:e.target.value, amount: p ? p.price : draft.amount}); }}><option value="">Select plan</option>{plans.map((p)=><option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>
          <Field label="Amount (USD)"><Input type="number" min={0} value={draft.amount} onChange={(e)=>setDraft({...draft,amount:Number(e.target.value)})} /></Field>
          <Field label="Method"><Select value={draft.method} onChange={(e)=>setDraft({...draft,method:e.target.value})}><option>Manual</option><option>Paddle</option></Select></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as AdminOrder["status"]})}><option value="paid">Paid</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option></Select></Field>
        </div>
      </Modal>
    </>
  );
}
