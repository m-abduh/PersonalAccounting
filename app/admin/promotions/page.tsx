"use client";
import { useMemo, useState } from "react";
import { Card, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Button, Modal, Field, Input, Select } from "@/components/ui";
import { adminPromotions as seed } from "@/lib/admin/mock";
import type { AdminPromotion } from "@/lib/admin/types";

const empty: Omit<AdminPromotion, "id"> = { name: "", description: "", discount: "", status: "scheduled", startsAt: "2027-01-01", endsAt: "2027-01-31" };

export default function PromotionsPage() {
  const [rows, setRows] = useState<AdminPromotion[]>(seed);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(empty);
  const filtered = useMemo(() => rows.filter((p) => {
    const hay = (p.name + " " + p.discount + " " + p.description).toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && (status === "all" || p.status === status);
  }), [rows, q, status]);
  function save() {
    if (!draft.name.trim()) return;
    setRows((p) => [{ ...draft, id: "pr" + (p.length + 10) }, ...p]);
    setDraft(empty); setOpen(false);
  }
  return (
    <>
      <PageHeader title="Promo Campaigns" subtitle="Marketing campaigns and promotional offers." action={<Button variant="primary" onClick={() => { setDraft(empty); setOpen(true); }}>Add promotion</Button>} />
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search campaign..." className="sm:max-w-xs" />
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-48">
              {[{value:"all",label:"All statuses"},{value:"active",label:"Active"},{value:"scheduled",label:"Scheduled"},{value:"ended",label:"Ended"}].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </CardBody>
        <TableWrap><Table><TableHead><tr><Th>Name</Th><Th>Discount</Th><Th>Period</Th><Th>Status</Th><Th>Description</Th></tr></TableHead><TableBody>
          {filtered.map((p) => (<tr key={p.id} className="text-slate-700"><Td className="font-medium text-slate-900">{p.name}</Td><Td>{p.discount}</Td><Td className="text-slate-500">{p.startsAt} - {p.endsAt}</Td><Td><Badge tone={p.status === "active" ? "success" : p.status === "scheduled" ? "warning" : "neutral"}>{p.status}</Badge></Td><Td className="text-slate-500">{p.description}</Td></tr>))}
          {filtered.length === 0 ? <tr><td colSpan={5} className="px-5 py-8 text-center text-sm text-slate-500">No promotions found.</td></tr> : null}
        </TableBody></Table></TableWrap>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add promotion" description="Create a new promo campaign." footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Save promotion</Button></div>}>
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
