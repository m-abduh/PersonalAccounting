"use client";
import { useState } from "react";
import { Card, CardHeader, CardBody, PageHeader, Button } from "@/components/ui";

export default function SettingsPage() {
  const [maintenance, setMaintenance] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <PageHeader title="Settings" subtitle="Application-level settings (client-only demo)." action={<Button variant="primary" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}>Save settings</Button>} />
      {saved ? <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Settings saved (local demo state).</div> : null}
      <div className="max-w-2xl">
        <Card>
          <CardHeader title="Access control" subtitle="Account access and availability." />
          <CardBody><div className="space-y-4">
            <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-slate-800">Maintenance mode</p>
                <p className="text-xs text-slate-500">Show maintenance notice to users.</p>
              </div>
              <input type="checkbox" checked={maintenance} onChange={(e) => { setMaintenance(e.target.checked); setSaved(false); }} className="h-4 w-4 rounded border-slate-300 text-teal-700" />
            </label>
          </div></CardBody>
        </Card>
      </div>
    </>
  );
}
