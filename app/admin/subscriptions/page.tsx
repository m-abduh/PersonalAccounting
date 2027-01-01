"use client";
import { useMemo, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Select, Button, Modal, Field } from "@/components/ui";
import { adminSubscriptions as seed } from "@/lib/admin/mock";
import type { AdminSubscription } from "@/lib/admin/types";

const empty: Omit<AdminSubscription, "id"> = { customer: "", email: "", plan: "1 Month", status: "active", startDate: "2027-01-01", endDate: "2027-02-01", autoRenew: true };

export default function SubscriptionsPage() {
  const [rows, setRows] = useState<AdminSubscription[]>(seed);
  const [q, setQ] = useState(""); const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const filtered = useMemo(() => rows.filter((s) => {
    const hay = (s.customer + " " + s.email + " " + s.plan).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || s.status === status);
  }), [rows, q, status]);
  function save() {
    if (!draft.customer.trim()) return;
    setRows((p) => [{ ...draft, id: "s" + (p.length + 10) }, ...p]);
    setDraft(empty); setOpen(false);
  }
  return (
    <>
      <PageHeader title="All Subscriptions" subtitle="Subscription periods, status, and renewal settings." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add subscription</Button>} />
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customer..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"active",label:"Active"},{value:"inactive",label:"Inactive"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Customer</Th><Th>Plan</Th><Th>Status</Th><Th>Start</Th><Th>End</Th><Th>Auto renew</Th></tr></TableHead><TableBody>
          {filtered.map((s) => (<tr key={s.id} className="text-slate-700"><Td><div className="font-medium text-slate-900">{s.customer}</div><div className="text-xs text-slate-500">{s.email}</div></Td><Td>{s.plan}</Td><Td><Badge tone={s.status === "active" ? "success" : "neutral"}>{s.status}</Badge></Td><Td className="text-slate-500">{s.startDate}</Td><Td className="text-slate-500">{s.endDate}</Td><Td>{s.autoRenew ? "Yes" : "No"}</Td></tr>))}
          {filtered.length===0 ? <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">No subscriptions found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add subscription" description="Create a subscription record." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Save subscription</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Customer name" required><Input value={draft.customer} onChange={(e)=>setDraft({...draft,customer:e.target.value})} /></Field>
          <Field label="Email"><Input type="email" value={draft.email} onChange={(e)=>setDraft({...draft,email:e.target.value})} /></Field>
          <Field label="Plan"><Select value={draft.plan} onChange={(e)=>setDraft({...draft,plan:e.target.value})}><option>Free Trial</option><option>1 Month</option><option>3 Months</option><option>6 Months</option><option>1 Year</option></Select></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as AdminSubscription["status"]})}><option value="active">Active</option><option value="inactive">Inactive</option></Select></Field>
          <Field label="Start date"><Input type="date" value={draft.startDate} onChange={(e)=>setDraft({...draft,startDate:e.target.value})} /></Field>
          <Field label="End date"><Input type="date" value={draft.endDate} onChange={(e)=>setDraft({...draft,endDate:e.target.value})} /></Field>
          <Field label="Auto renew"><Select value={draft.autoRenew ? "yes" : "no"} onChange={(e)=>setDraft({...draft,autoRenew:e.target.value==="yes"})}><option value="yes">Yes</option><option value="no">No</option></Select></Field>
        </div>
      </Modal>
    </>
  );
}
