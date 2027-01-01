"use client";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import { Card, CardHeader, CardBody, TableWrap, Table, TableHead, TableBody, Th, Td, Badge, PageHeader, Button, Modal, Field, Input, Textarea } from "@/components/ui";
import { adminUsers, adminOrders, adminSubscriptions } from "@/lib/admin/mock";
import { formatCurrency } from "@/components/format";

type Note = { id: string; text: string; at: string };

export default function UserDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const user = adminUsers.find((u) => u.id === id);
  const orders = useMemo(() => adminOrders.filter((o) => o.email === user?.email), [user?.email]);
  const subs = useMemo(() => adminSubscriptions.filter((s) => s.email === user?.email), [user?.email]);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  if (!user) {
    return <div><PageHeader title="User not found" subtitle="The requested user does not exist." /><Link href="/admin/users" className="mt-4 inline-block text-sm font-medium text-teal-700">Back to users</Link></div>;
  }

  function save() {
    const t = text.trim();
    if (!t) return;
    setNotes((p) => [{ id: String(Date.now()), text: t, at: new Date().toISOString().slice(0, 16).replace("T", " ") }, ...p]);
    setText(""); setOpen(false);
  }

  return (
    <>
      <Link href="/admin/users" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"><IconArrowLeft size={16} />Back to users</Link>
      <PageHeader title={user.name} subtitle={user.email} action={<div className="flex items-center gap-2"><Badge tone={user.status === "active" ? "success" : "neutral"}>{user.status}</Badge><Button variant="primary" onClick={() => setOpen(true)}>Add note</Button></div>} />
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader title="Profile" />
          <CardBody><dl className="space-y-3 text-sm">
            {[ ["Name", user.name], ["Email", user.email], ["Plan", user.plan], ["Country", user.country], ["Joined", user.joinedAt], ["Total spend", formatCurrency(user.spend)] ].map(([k,v]) => (
              <div key={String(k)} className="flex items-center justify-between gap-4"><dt className="text-slate-500">{k}</dt><dd className="font-medium text-slate-900">{v}</dd></div>
            ))}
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
          <CardHeader title="Notes" subtitle="Local demo notes." />
          <CardBody><ul className="space-y-3">{notes.map((n) => <li key={n.id} className="rounded-xl border border-slate-200 px-4 py-3"><p className="text-sm text-slate-800">{n.text}</p><p className="mt-1 text-xs text-slate-500">{n.at}</p></li>)}</ul></CardBody>
        </Card>
      ) : null}

      <div>
        <Card>
          <CardHeader title="Orders" />
          <TableWrap><Table><TableHead><tr><Th>Order</Th><Th>Plan</Th><Th>Amount</Th><Th>Status</Th><Th>Date</Th></tr></TableHead><TableBody>
            {orders.length ? orders.map((o) => (<tr key={o.id} className="text-slate-700"><Td className="font-medium text-slate-900">{o.orderNo}</Td><Td>{o.plan}</Td><Td>{formatCurrency(o.amount)}</Td><Td><Badge tone={o.status === "paid" ? "success" : o.status === "pending" ? "warning" : o.status === "failed" ? "danger" : "violet"}>{o.status}</Badge></Td><Td className="text-slate-500">{o.createdAt}</Td></tr>)) : <tr><td colSpan={5} className="px-5 py-6 text-center text-sm text-slate-500">No orders.</td></tr>}
          </TableBody></Table></TableWrap>
        </Card>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add note" description={`Add a note for ${user.name}.`} footer={<div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Save note</Button></div>}>
        <Field label="Note" required><Textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a note..." /></Field>
      </Modal>
    </>
  );
}
