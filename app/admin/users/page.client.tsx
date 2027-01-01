"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Input, Select, Button, Modal, Field } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";
import { formatCurrency } from "@/components/format";
import type { AdminUser } from "@/lib/admin/types";

const empty = { name: "", email: "", plan: "Free Trial", status: "active" as "active"|"inactive", country: "ID" };

export default function UsersPage() {
  const [rows, setRows] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const [saving, setSaving] = useState(false);

  async function load() {
    try { setLoading(true); setError(null); setRows(await adminApi.users()); }
    catch(e:any){ setError(e?.message || "Failed to load users"); }
    finally { setLoading(false); }
  }
  useEffect(()=>{ void load(); },[]);

  const filtered = useMemo(() => rows.filter((u) => {
    const hay = (u.name + " " + u.email + " " + u.plan).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || u.status === status);
  }), [rows, q, status]);

  async function save() {
    if (!draft.name.trim() || !draft.email.trim()) return;
    setSaving(true);
    try {
      // Users are created via real auth; admin "add user" creates a manual order/subscription-less placeholder by creating order? no.
      // Keep simple: create via dev-login-like flow not exposed; instead show helpful message.
      alert("Users are created through Google sign-in. Use the user detail page to manage plan/status.");
      setOpen(false);
    } finally { setSaving(false); }
  }

  async function toggleStatus(u: AdminUser) {
    try {
      await adminApi.updateUser(u.id, { status: u.status === "active" ? "INACTIVE" : "ACTIVE" });
      setRows((p)=>p.map(r=>r.id===u.id?{...r, status: r.status === "active" ? "inactive" : "active"}:r));
    } catch(e:any){ alert(e?.message || "Failed to update user"); }
  }

  return (
    <>
      <PageHeader title="All Users" subtitle="Manage and review registered users." action={<Button variant="secondary" onClick={() => void load()}>Refresh</Button>} />
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"active",label:"Active"},{value:"inactive",label:"Inactive"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Name</Th><Th>Email</Th><Th>Plan</Th><Th>Status</Th><Th>Joined</Th><Th>Spend</Th><Th align="right"> </Th></tr></TableHead><TableBody>
          {loading ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">Loading...</td></tr> : filtered.map((u) => (
            <tr key={u.id} className="text-slate-700">
              <Td className="font-medium text-slate-900">{u.name}</Td>
              <Td className="text-slate-500">{u.email}</Td>
              <Td>{u.plan}</Td>
              <Td><button type="button" onClick={()=>void toggleStatus(u)}><Badge tone={u.status === "active" ? "success" : "neutral"}>{u.status}</Badge></button></Td>
              <Td className="text-slate-500">{u.joinedAt}</Td>
              <Td>{formatCurrency(u.spend)}</Td>
              <Td align="right"><Link href={`/admin/users/${u.id}`} className="text-sm font-medium text-teal-700 hover:text-teal-800">View</Link></Td>
            </tr>
          ))}
          {!loading && filtered.length === 0 ? <tr><td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">No users found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add user" description="Create a new user record." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={()=>void save()} disabled={saving}>Save user</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" required><Input value={draft.name} onChange={(e)=>setDraft({...draft,name:e.target.value})} /></Field>
          <Field label="Email" required><Input type="email" value={draft.email} onChange={(e)=>setDraft({...draft,email:e.target.value})} /></Field>
          <Field label="Plan"><Select value={draft.plan} onChange={(e)=>setDraft({...draft,plan:e.target.value})}><option>Free Trial</option><option>1 Month</option><option>3 Months</option><option>6 Months</option><option>1 Year</option></Select></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as AdminUser["status"]})}><option value="active">Active</option><option value="inactive">Inactive</option></Select></Field>
          <Field label="Country"><Input value={draft.country} onChange={(e)=>setDraft({...draft,country:e.target.value})} placeholder="ID" /></Field>
        </div>
      </Modal>
    </>
  );
}
