import { AppShell } from "@/components/AppShell";
import { settingsProfile } from "@/components/data";
import { AIInsightCard } from "@/components/AIInsightCard";
import { IconBrain, IconShieldCheck, IconClock } from "@tabler/icons-react";

export default function SettingsPage() {
  return (
    <AppShell active="/settings" title="Settings" subtitle="Profile, workspace, and application preferences">
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold sm:text-lg text-slate-900">Profile</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Personal information (placeholder)</p>
          </div>
          <div className="space-y-6 p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-base font-semibold text-teal-800 ring-1 ring-inset ring-teal-200">
                IM
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-slate-900">{settingsProfile.name}</p>
                <p className="text-xs md:text-sm text-slate-500">{settingsProfile.email}</p>
                <p className="mt-1 text-xs md:text-sm text-slate-400">Free plan · Personal workspace</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs md:text-sm font-medium text-slate-600">Full name</span>
                <input readOnly value={settingsProfile.name} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-base text-slate-800" />
              </label>
              <label className="block">
                <span className="text-xs md:text-sm font-medium text-slate-600">Email address</span>
                <input readOnly value={settingsProfile.email} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-base text-slate-800" />
              </label>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold sm:text-lg text-slate-900">Workspace</h2>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Current workspace</p>
          </div>
          <div className="space-y-4 p-5">
            {[
              ["Workspace name", settingsProfile.workspace],
              ["Plan", "Free"],
              ["Members", "1"],
              ["Status", "Active"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 text-xs md:text-sm">
                <span className="text-slate-500">{k}</span>
                <span className={`font-medium ${v === "Active" ? "text-emerald-700" : "text-slate-900"}`}>{v}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 px-5 py-4">
            <button className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50">
              Manage workspace
            </button>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">Preferences</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">Regional and display settings (placeholder)</p>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
          {[
            ["Default currency", settingsProfile.currency],
            ["Timezone", settingsProfile.timezone],
            ["Fiscal year start", settingsProfile.fiscalYearStart],
            ["Date format", settingsProfile.dateFormat],
            ["Number format", settingsProfile.numberFormat],
            ["Language", "English"],
          ].map(([label, value]) => (
            <label key={label} className="block">
              <span className="text-xs md:text-sm font-medium text-slate-600">{label}</span>
              <input readOnly value={value} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-base text-slate-800" />
            </label>
          ))}
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 px-5 py-4">
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button className="rounded-lg bg-teal-700 px-4 py-2 text-xs md:text-sm font-medium text-white hover:bg-teal-800">Save changes</button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xs md:text-sm font-bold text-teal-700 shadow-sm">
              <IconBrain size={16} stroke={1.8} />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold sm:text-lg text-slate-900">AI Financial Consultant</h2>
              <p className="mt-1 text-xs md:text-sm text-slate-500">Analisis bulanan dan temuan otomatis dari data transaksi</p>
            </div>
          </div>
          <div className="mt-3 sm:mt-0">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-300 text-teal-600 focus:ring-teal-500" defaultChecked />
              <span className="text-xs md:text-sm font-medium text-slate-700">Izinkan analisis AI</span>
            </label>
          </div>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
          <div className="flex items-center gap-3">
            <IconClock size={16} stroke={1.8} className="text-slate-500" />
            <div>
              <p className="text-xs md:text-sm font-medium text-slate-900">Jadwal analisis</p>
              <p className="mt-0.5 text-xs md:text-sm text-slate-500">Setiap bulan (rilis pertama)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <IconShieldCheck size={16} stroke={1.8} className="text-slate-500" />
            <div>
              <p className="text-xs md:text-sm font-medium text-slate-900">Kirim data ke AI</p>
              <p className="mt-0.5 text-xs md:text-sm text-slate-500">Hanya ringkasan tanpa nama &amp; nomor rekening</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-amber-500" />
            <div>
              <p className="text-xs md:text-sm font-medium text-slate-900">Status</p>
              <p className="mt-0.5 text-xs md:text-sm text-amber-700">Siap digunakan (placeholder)</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 px-5 py-4">
          <p className="text-xs md:text-sm text-slate-500">Data hanya dikirim setelah Anda menyetujui. AI bukan pengganti penasihat keuangan resmi.</p>
        </div>
      </section>

      <section className="rounded-2xl border border-rose-200 bg-white shadow-sm">
        <div className="border-b border-rose-100 px-5 py-4">
          <h2 className="text-base font-semibold sm:text-lg text-slate-900">Danger zone</h2>
          <p className="mt-1 text-xs md:text-sm text-slate-500">Sensitive actions (placeholder, no action)</p>
        </div>
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs md:text-sm font-medium text-slate-900">Export workspace data</p>
            <p className="mt-1 text-xs md:text-sm text-slate-500">Download your accounts, transactions, and reports.</p>
          </div>
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-xs md:text-sm font-medium text-slate-700 hover:bg-slate-50">Export data</button>
        </div>
      </section>
    </AppShell>
  );
}


