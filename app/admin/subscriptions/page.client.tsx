"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Select, Button, Modal, Field } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";
import type { AdminSubscription, AdminPlan, AdminUser } from "@/lib/admin/types";

const empty = { userId: "", planId: "", status: "active" as "active"|"inactive", startDate: new Date().toISOString().slice(0,10), endDate: "", autoRenew: false };

export default function SubscriptionsPage() {
  const [rows, setRows] = useState<AdminSubscription[]>([]);
  const [plans, setPlans] = useState<AdminPlan[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState(""); const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const [saving, setSaving] = useState(false);

  async function load() {
    try { setLoading(true); setError(null); const [s,p,u]=await Promise.all([adminApi.subscriptions(), adminApi.plans(), adminApi.users()]); setRows(s); setPlans(p); setUsers(u); }
    catch(e:any){ setError(e?.message || "Failed to load subscriptions"); }
    finally { setLoading(false); }
  }
  useEffect(()=>{ void load(); },[]);

  const filtered = useMemo(() => rows.filter((s) => {
    const hay = (s.customer + " " + s.email + " " + s.plan).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || s.status === status);
  }), [rows, q, status]);

  async function save() {
    if (!draft.userId || !draft.planId) return;
    setSaving(true);
    try {
      const created = await adminApi.createSubscription({ userId: draft.userId, planId: draft.planId, status: draft.status === "active" ? "ACTIVE" : "INACTIVE", startDate: draft.startDate, endDate: draft.endDate || null, autoRenew: draft.autoRenew });
      setRows((p)=>[created,...p]); setDraft(empty); setOpen(false);
    } catch(e:any){ alert(e?.message || "Failed to create subscription"); }
    finally { setSaving(false); }
  }

  async function toggle(id: string, current: "active"|"inactive") {
    try { const updated = await adminApi.updateSubscription(id, { status: current === "active" ? "INACTIVE" : "ACTIVE" }); setRows((p)=>p.map(r=>r.id===id?updated:r)); }
    catch(e:any){ alert(e?.message || "Failed to update subscription"); }
  }

  return (
    <>
      <PageHeader title="All Subscriptions" subtitle="Subscription periods, status, and renewal settings." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add subscription</Button>} />
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customer..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"active",label:"Active"},{value:"inactive",label:"Inactive"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Customer</Th><Th>Plan</Th><Th>Status</Th><Th>Start</Th><Th>End</Th><Th>Auto renew</Th><Th>Action</Th></tr></TableHead><TableBody>
          {loading ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">Loading...</td></tr> : filtered.map((s) => (<tr key={s.id} className="text-slate-700"><Td><div className="font-medium text-slate-900">{s.customer}</div><div className="text-xs text-slate-500">{s.email}</div></Td><Td>{s.plan}</Td><Td><Badge tone={s.status === "active" ? "success" : "neutral"}>{s.status}</Badge></Td><Td className="text-slate-500">{s.startDate}</Td><Td className="text-slate-500">{s.endDate}</Td><Td>{s.autoRenew ? "Yes" : "No"}</Td><Td><button type="button" onClick={()=>void toggle(s.id, s.status)} className="text-sm font-medium text-teal-700 hover:text-teal-800">{s.status === "active" ? "Deactivate" : "Activate"}</button></Td></tr>))}
          {!loading && filtered.length===0 ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">No subscriptions found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add subscription" description="Create a subscription record." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={()=>void save()} disabled={saving}>{saving?"Saving...":"Save subscription"}</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="User" required><Select value={draft.userId} onChange={(e)=>setDraft({...draft,userId:e.target.value})}><option value="">Select user</option>{users.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}</Select></Field>
          <Field label="Plan" required><Select value={draft.planId} onChange={(e)=>setDraft({...draft,planId:e.target.value})}><option value="">Select plan</option>{plans.map((p)=><option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as any})}><option value="active">Active</option><option value="inactive">Inactive</option></Select></Field>
          <Field label="Auto renew"><Select value={draft.autoRenew ? "yes" : "no"} onChange={(e)=>setDraft({...draft,autoRenew:e.target.value==="yes"})}><option value="yes">Yes</option><option value="no">No</option></Select></Field>
          <Field label="Start date"><Input type="date" value={draft.startDate} onChange={(e)=>setDraft({...draft,startDate:e.target.value})} /></Field>
          <Field label="End date"><Input type="date" value={draft.endDate} onChange={(e)=>setDraft({...draft,endDate:e.target.value})} /></Field>
        </div>
      </Modal>
    </>
  );
}
