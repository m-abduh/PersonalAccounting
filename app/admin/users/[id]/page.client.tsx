"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import { Card, CardHeader, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Button, Modal, Field, Textarea, Select } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";
const usd = (v:number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Number(v||0));
import type { AdminOrder, AdminSubscription, AdminUser, AdminPlan } from "@/lib/admin/types";

type Note = { id: string; text: string; at: string };

export default function UserDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id as string;
  const [user, setUser] = useState<AdminUser | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [subs, setSubs] = useState<AdminSubscription[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [plans, setPlans] = useState<AdminPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [planId, setPlanId] = useState("");

  async function load() {
    if (!id) return;
    try {
      setLoading(true); setError(null);
      const [detail, planRows] = await Promise.all([adminApi.user(id), adminApi.plans()]);
      setUser(detail.user); setOrders(detail.orders); setSubs(detail.subscriptions); setNotes(detail.notes); setPlans(planRows);
      setPlanId((detail.user as any).planId || "");
    } catch (e: any) { setError(e?.message || "Failed to load user"); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, [id]);

  async function saveNote() {
    const t = text.trim();
    if (!t || !id) return;
    setSavingNote(true);
    try { const note = await adminApi.addUserNote(id, t); setNotes((p: Note[]) => [note as Note, ...p]); setText(""); setOpen(false); }
    catch(e:any){ alert(e?.message || "Failed to save note"); }
    finally { setSavingNote(false); }
  }

  async function changePlan(nextPlanId: string) {
    if (!id) return;
    try {
      await adminApi.updateUser(id, { planId: nextPlanId || null, status: "ACTIVE" });
      await load();
    } catch(e:any){ alert(e?.message || "Failed to update plan"); }
  }

  async function toggleStatus() {
    if (!id || !user) return;
    try { await adminApi.updateUser(id, { status: user.status === "active" ? "INACTIVE" : "ACTIVE" }); await load(); }
    catch(e:any){ alert(e?.message || "Failed to update status"); }
  }

  if (loading) return <div className="text-sm text-slate-500">Loading user...</div>;
  if (error || !user) {
    return <div><PageHeader title="User not found" subtitle={error || "The requested user does not exist."} /><Link href="/admin/users" className="mt-4 inline-block text-sm font-medium text-teal-700">Back to users</Link></div>;
  }

  return (
    <>
      <Link href="/admin/users" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"><IconArrowLeft size={16} />Back to users</Link>
      <PageHeader title={user.name} subtitle={user.email} action={<div className="flex items-center gap-2"><button type="button" onClick={()=>void toggleStatus()}><Badge tone={user.status === "active" ? "success" : "neutral"}>{user.status}</Badge></button><Button variant="primary" onClick={() => setOpen(true)}>Add note</Button></div>} />
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader title="Profile" />
          <CardBody><dl className="space-y-3 text-sm">
            {[ ["Name", user.name], ["Email", user.email], ["Plan", user.plan], ["Joined", user.joinedAt], ["Total spend", usd(user.spend)] ].map(([k,v]) => (
              <div key={String(k)} className="flex items-center justify-between gap-4"><dt className="text-slate-500">{k}</dt><dd className="font-medium text-slate-900">{v}</dd></div>
            ))}
            <div className="pt-2">
              <div className="text-slate-500 mb-1.5">Change plan</div>
              <div className="flex gap-2">
                <Select value={planId} onChange={(e)=>setPlanId(e.target.value)} className="w-full">
                  <option value="">Select plan</option>
                  {plans.map((p)=><option key={p.id} value={p.id}>{p.name}</option>)}
                </Select>
                <Button variant="secondary" onClick={()=>void changePlan(planId)}>Apply</Button>
              </div>
            </div>
          </dl></CardBody>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="Subscriptions" />
          <TableWrap><Table><TableHead><tr><Th>Plan</Th><Th>Status</Th><Th>Start</Th><Th>End</Th><Th>Auto renew</Th></tr></TableHead><TableBody>
            {subs.length ? subs.map((s) => (<tr key={s.id} className="text-slate-700"><Td className="font-medium text-slate-900">{s.plan}</Td><Td><Badge tone={s.status === "active" ? "success" : "neutral"}>{s.status}</Badge></Td><Td className="text-slate-500">{s.startDate}</Td><Td className="text-slate-500">{s.endDate}</Td><Td>{s.autoRenew ? "Yes" : "No"}</Td></tr>)) : <tr><td colSpan={5} className="px-5 py-6 text-center text-sm text-slate-500">No subscriptions.</td></tr>}
          </TableBody></Table></TableWrap>
        </Card>
      </div>

      {notes.length > 0 ? (
        <Card>
          <CardHeader title="Notes" subtitle="Admin notes." />
          <CardBody><ul className="space-y-3">{notes.map((n) => <li key={n.id} className="rounded-xl border border-slate-200 px-4 py-3"><p className="text-sm text-slate-800">{n.text}</p><p className="mt-1 text-xs text-slate-500">{n.at}</p></li>)}</ul></CardBody>
        </Card>
      ) : null}

      <div>
        <Card>
          <CardHeader title="Orders" />
          <TableWrap><Table><TableHead><tr><Th>Order</Th><Th>Plan</Th><Th>Amount</Th><Th>Status</Th><Th>Date</Th></tr></TableHead><TableBody>
            {orders.length ? orders.map((o) => (<tr key={o.id} className="text-slate-700"><Td className="font-medium text-slate-900">{o.orderNo}</Td><Td>{o.plan}</Td><Td>{usd(o.amount)}</Td><Td><Badge tone={o.status === "paid" ? "success" : o.status === "pending" ? "warning" : o.status === "failed" ? "danger" : "violet"}>{o.status}</Badge></Td><Td className="text-slate-500">{o.createdAt}</Td></tr>)) : <tr><td colSpan={5} className="px-5 py-6 text-center text-sm text-slate-500">No orders.</td></tr>}
          </TableBody></Table></TableWrap>
        </Card>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add note" description={`Add a note for ${user.name}.`} footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={()=>void saveNote()} disabled={savingNote}>{savingNote?"Saving...":"Save note"}</Button></div>}>
        <Field label="Note" required><Textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a note..." /></Field>
      </Modal>
    </>
  );
}
