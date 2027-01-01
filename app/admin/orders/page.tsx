"use client";
import { useMemo, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Select, Button, Modal, Field } from "@/components/ui";
import { adminOrders as seed } from "@/lib/admin/mock";
import { formatCurrency } from "@/components/format";
import type { AdminOrder } from "@/lib/admin/types";

const empty: Omit<AdminOrder, "id" | "createdAt"> = { orderNo: "", customer: "", email: "", plan: "1 Month", amount: 8, status: "pending", method: "Credit Card" };

export default function OrdersPage() {
  const [rows, setRows] = useState<AdminOrder[]>(seed);
  const [q, setQ] = useState(""); const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const filtered = useMemo(() => rows.filter((o) => {
    const hay = (o.orderNo + " " + o.customer + " " + o.email).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || o.status === status);
  }), [rows, q, status]);
  function save() {
    if (!draft.customer.trim()) return;
    const now = new Date();
    const stamp = now.toISOString().slice(0,16).replace("T"," ");
    const no = draft.orderNo.trim() || `ORD-${now.getFullYear()}${String(now.getMonth()+1).padStart(2,"0")}${String(now.getDate()).padStart(2,"0")}-${String(rows.length+20).padStart(3,"0")}`;
    setRows((p) => [{ ...draft, id: "o" + (p.length + 10), orderNo: no, createdAt: stamp }, ...p]);
    setDraft(empty); setOpen(false);
  }
  return (
    <>
      <PageHeader title="Order List" subtitle="Order records and payment status." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add order</Button>} />
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order or customer..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"paid",label:"Paid"},{value:"pending",label:"Pending"},{value:"failed",label:"Failed"},{value:"refunded",label:"Refunded"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Order no</Th><Th>Customer</Th><Th>Plan</Th><Th>Amount</Th><Th>Method</Th><Th>Status</Th><Th>Date</Th></tr></TableHead><TableBody>
          {filtered.map((o) => (<tr key={o.id} className="text-slate-700"><Td className="font-medium text-slate-900">{o.orderNo}</Td><Td><div>{o.customer}</div><div className="text-xs text-slate-500">{o.email}</div></Td><Td>{o.plan}</Td><Td>{formatCurrency(o.amount)}</Td><Td>{o.method}</Td><Td><Badge tone={o.status === "paid" ? "success" : o.status === "pending" ? "warning" : o.status === "failed" ? "danger" : "violet"}>{o.status}</Badge></Td><Td className="text-slate-500">{o.createdAt}</Td></tr>))}
          {filtered.length===0 ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">No orders found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add order" description="Record a new order." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Save order</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Order no"><Input value={draft.orderNo} onChange={(e)=>setDraft({...draft,orderNo:e.target.value})} placeholder="Auto-generated if empty" /></Field>
          <Field label="Customer name" required><Input value={draft.customer} onChange={(e)=>setDraft({...draft,customer:e.target.value})} /></Field>
          <Field label="Email"><Input type="email" value={draft.email} onChange={(e)=>setDraft({...draft,email:e.target.value})} /></Field>
          <Field label="Plan"><Select value={draft.plan} onChange={(e)=>setDraft({...draft,plan:e.target.value})}><option>Free Trial</option><option>1 Month</option><option>3 Months</option><option>6 Months</option><option>1 Year</option></Select></Field>
          <Field label="Amount (USD)"><Input type="number" min={0} value={draft.amount} onChange={(e)=>setDraft({...draft,amount:Number(e.target.value)})} /></Field>
          <Field label="Method"><Select value={draft.method} onChange={(e)=>setDraft({...draft,method:e.target.value})}><option>Credit Card</option><option>Bank Transfer</option><option>E-Wallet</option></Select></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as AdminOrder["status"]})}><option value="paid">Paid</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option></Select></Field>
        </div>
      </Modal>
    </>
  );
}
