"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardBody, PageHeader, Button } from "@/components/ui";
import { adminApi } from "@/lib/admin/api";

export default function SettingsPage() {
  const [maintenance, setMaintenance] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { adminApi.settings().then((s)=>setMaintenance(!!s.maintenance)).catch((e:any)=>setError(e?.message||"Failed to load settings")).finally(()=>setLoading(false)); }, []);

  async function save() {
    setSaving(true); setError(null);
    try { const s = await adminApi.updateSettings({ maintenance }); setMaintenance(!!s.maintenance); setSaved(true); setTimeout(() => setSaved(false), 2000); }
    catch(e:any){ setError(e?.message||"Failed to save settings"); }
    finally { setSaving(false); }
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Application-level settings." action={<Button variant="primary" onClick={()=>void save()} disabled={saving || loading}>{saving?"Saving...":"Save settings"}</Button>} />
      {saved ? <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Settings saved.</div> : null}
      {error ? <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <div className="max-w-2xl">
        <Card>
          <CardHeader title="Access control" subtitle="Account access and availability." />
          <CardBody><div className="space-y-4">
            <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-slate-800">Maintenance mode</p>
                <p className="text-xs text-slate-500">Show maintenance notice to users.</p>
              </div>
              <input type="checkbox" checked={maintenance} disabled={loading} onChange={(e) => { setMaintenance(e.target.checked); setSaved(false); }} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
            </label>
          </div></CardBody>
        </Card>
      </div>
    </>
  );
}
