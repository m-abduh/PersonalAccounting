"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Button, Modal, Field, Input, Select } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";
import type { AdminPromotion } from "@/lib/admin/types";

const empty: Omit<AdminPromotion, "id"> = { name: "", description: "", discount: "", status: "scheduled", startsAt: "", endsAt: "" };

export default function PromotionsPage() {
  const [rows, setRows] = useState<AdminPromotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const [saving, setSaving] = useState(false);

  async function load(){ try{ setLoading(true); setError(null); setRows(await adminApi.promotions()); } catch(e:any){ setError(e?.message||"Failed to load promotions"); } finally { setLoading(false);} }
  useEffect(()=>{ void load(); },[]);

  const filtered = useMemo(() => rows.filter((p) => {
    const hay = (p.name + " " + p.discount + " " + p.description).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || p.status === status);
  }), [rows, q, status]);

  async function save() {
    if (!draft.name.trim()) return;
    setSaving(true);
    try {
      const created = await adminApi.createPromotion({ ...draft, status: draft.status.toUpperCase(), startsAt: draft.startsAt || null, endsAt: draft.endsAt || null });
      setRows((p) => [created, ...p]); setDraft(empty); setOpen(false);
    } catch(e:any){ alert(e?.message||"Failed to create promotion"); } finally { setSaving(false); }
  }

  async function remove(id: string) {
    if(!confirm("Delete this promotion?")) return;
    try { await adminApi.deletePromotion(id); setRows((p)=>p.filter(x=>x.id!==id)); } catch(e:any){ alert(e?.message||"Failed to delete promotion"); }
  }

  return (
    <>
      <PageHeader title="Promo Campaigns" subtitle="Marketing campaigns and promotional offers." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add promotion</Button>} />
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search campaign..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"active",label:"Active"},{value:"scheduled",label:"Scheduled"},{value:"ended",label:"Ended"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Name</Th><Th>Discount</Th><Th>Period</Th><Th>Status</Th><Th>Description</Th><Th>Action</Th></tr></TableHead><TableBody>
          {loading ? <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">Loading...</td></tr> : filtered.map((p) => (<tr key={p.id} className="text-slate-700"><Td className="font-medium text-slate-900">{p.name}</Td><Td>{p.discount}</Td><Td className="text-slate-500">{p.startsAt || "-"} - {p.endsAt || "-"}</Td><Td><Badge tone={p.status === "active" ? "success" : p.status === "scheduled" ? "warning" : "neutral"}>{p.status}</Badge></Td><Td className="text-slate-500">{p.description}</Td><Td><button type="button" onClick={()=>void remove(p.id)} className="text-sm font-medium text-rose-600 hover:text-rose-700">Delete</button></Td></tr>))}
          {!loading && filtered.length === 0 ? <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">No promotions found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add promotion" description="Create a new promo campaign." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={()=>void save()} disabled={saving}>{saving?"Saving...":"Save promotion"}</Button></div>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" required><Input value={draft.name} onChange={(e)=>setDraft({...draft,name:e.target.value})} placeholder="Campaign name" /></Field>
          <Field label="Discount"><Input value={draft.discount} onChange={(e)=>setDraft({...draft,discount:e.target.value})} placeholder="e.g. 20% off 1 Year" /></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e)=>setDraft({...draft,status:e.target.value as AdminPromotion["status"]})}><option value="active">Active</option><option value="scheduled">Scheduled</option><option value="ended">Ended</option></Select></Field>
          <Field label="Starts at"><Input type="date" value={draft.startsAt} onChange={(e)=>setDraft({...draft,startsAt:e.target.value})} /></Field>
          <Field label="Ends at"><Input type="date" value={draft.endsAt} onChange={(e)=>setDraft({...draft,endsAt:e.target.value})} /></Field>
          <Field label="Description" className="sm:col-span-2"><Input value={draft.description} onChange={(e)=>setDraft({...draft,description:e.target.value})} placeholder="Short description" /></Field>
        </div>
      </Modal>
    </>
  );
}
