"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { settingsProfile } from "@/components/data";
import { Card, CardHeader, CardBody, CardFooter, Field, InputReadonly, Select, Button } from "@/components/ui";
import { IconBrain, IconShieldCheck, IconClock } from "@tabler/icons-react";
import { useLocale, locales, localeNames, type Locale } from "@/lib/i18n";

const currencies = [
  "IDR - Indonesian Rupiah (Rp)",
  "USD - US Dollar ($)",
  "EUR - Euro (€)",
  "SGD - Singapore Dollar (S$)",
  "MYR - Malaysian Ringgit (RM)",
  "JPY - Japanese Yen (¥)",
  "GBP - British Pound (£)",
  "AUD - Australian Dollar (A$)",
  "SAR - Saudi Riyal (SAR)",
];

const fiscalYearStarts = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dateFormats = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD", "DD MMM YYYY"];

export default function SettingsPage() {
  const { m, locale, setLocale } = useLocale();
  const [timezone, setTimezone] = useState("...");

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const offsetMin = -new Date().getTimezoneOffset();
    const sign = offsetMin >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMin);
    const hh = String(Math.floor(abs / 60)).padStart(2, "0");
    const mm = String(abs % 60).padStart(2, "0");
    const gmt = `GMT${sign}${hh}${mm === "00" ? "" : `:${mm}`}`;
    setTimezone(`${tz} (${gmt})`);
  }, []);

  return (
    <AppShell active="/settings" title={m.settings.title} subtitle={m.settings.subtitle}>
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title={m.settings.profile} subtitle={m.settings.personalInfo} />
          <CardBody className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-base font-semibold text-teal-800 ring-1 ring-inset ring-teal-200">IM</div>
              <div>
                <p className="text-xs font-semibold text-slate-900 md:text-sm">{settingsProfile.name}</p>
                <p className="text-xs text-slate-500 md:text-sm">{settingsProfile.email}</p>
                <p className="mt-1 text-xs text-slate-400 md:text-sm">{m.settings.freePlan} · {m.settings.personalWorkspace}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={m.settings.fullName}><InputReadonly value={settingsProfile.name} /></Field>
              <Field label={m.settings.emailAddress}><InputReadonly value={settingsProfile.email} /></Field>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title={m.settings.workspace} subtitle={m.settings.currentWorkspace} />
          <CardBody className="space-y-4">
            {[
              [m.settings.workspaceName, settingsProfile.workspace],
              [m.settings.plan, m.settings.freePlan],
              [m.settings.members, "1"],
              [m.common.status, m.common.active],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 text-xs md:text-sm">
                <span className="text-slate-500">{k}</span>
                <span className={`font-medium ${k === m.common.status ? "text-emerald-700" : "text-slate-900"}`}>{v}</span>
              </div>
            ))}
          </CardBody>
          <CardFooter><Button className="w-full">{m.common.manageWorkspace}</Button></CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader title={m.settings.preferences} subtitle={m.settings.regionalSettings} />
        <CardBody>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Field label={m.settings.defaultCurrency}>
              <Select defaultValue={currencies[0]}>
                {currencies.map((v) => <option key={v} value={v}>{v}</option>)}
              </Select>
            </Field>
            <Field label={m.settings.timezone}>
              <InputReadonly value={timezone} />
              <p className="mt-1.5 text-[11px] text-slate-400 md:text-xs">{m.settings.timezoneAuto}</p>
            </Field>
            <Field label={m.settings.fiscalYearStart}>
              <Select defaultValue={settingsProfile.fiscalYearStart}>
                {fiscalYearStarts.map((v) => <option key={v} value={v}>{v}</option>)}
              </Select>
            </Field>
            <Field label={m.settings.dateFormat}>
              <Select defaultValue={settingsProfile.dateFormat}>
                {dateFormats.map((v) => <option key={v} value={v}>{v}</option>)}
              </Select>
            </Field>
            <Field label={m.settings.language}>
              <Select value={locale} onChange={(e) => setLocale(e.target.value as Locale)}>
                {locales.map((code) => (
                  <option key={code} value={code}>{localeNames[code]}</option>
                ))}
              </Select>
            </Field>
          </div>
        </CardBody>
        <CardFooter className="flex items-center justify-end gap-3">
          <Button>{m.common.cancel}</Button>
          <Button variant="primary">{m.common.saveChanges}</Button>
        </CardFooter>
      </Card>

      <Card>
        <div className="border-b border-slate-200 px-5 py-4 sm:flex sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xs font-bold text-teal-700 shadow-sm md:text-sm">
              <IconBrain size={16} stroke={1.8} />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.settings.aiConsultant}</h2>
              <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.settings.aiConsultantDesc}</p>
            </div>
          </div>
          <div className="mt-3 sm:mt-0">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input type="checkbox" className="rounded border-slate-300 text-teal-600 focus:ring-teal-500" defaultChecked />
              <span className="text-xs font-medium text-slate-700 md:text-sm">{m.settings.allowAiAnalysis}</span>
            </label>
          </div>
        </div>
        <CardBody>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="flex items-center gap-3">
              <IconClock size={16} stroke={1.8} className="text-slate-500" />
              <div>
                <p className="text-xs font-medium text-slate-900 md:text-sm">{m.settings.analysisSchedule}</p>
                <p className="mt-0.5 text-xs text-slate-500 md:text-sm">{m.settings.monthlyFirstRelease}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <IconShieldCheck size={16} stroke={1.8} className="text-slate-500" />
              <div>
                <p className="text-xs font-medium text-slate-900 md:text-sm">{m.settings.sendDataToAi}</p>
                <p className="mt-0.5 text-xs text-slate-500 md:text-sm">{m.settings.sendDataNote}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-amber-500" />
              <div>
                <p className="text-xs font-medium text-slate-900 md:text-sm">{m.settings.aiStatus}</p>
                <p className="mt-0.5 text-xs text-amber-700 md:text-sm">{m.settings.aiStatusReady}</p>
              </div>
            </div>
          </div>
        </CardBody>
        <CardFooter>
          <p className="text-xs text-slate-500 md:text-sm">{m.settings.aiDisclaimer}</p>
        </CardFooter>
      </Card>

      <Card className="border-rose-200">
        <div className="border-b border-rose-100 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{m.settings.dangerZone}</h2>
          <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.settings.dangerNote}</p>
        </div>
        <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-900 md:text-sm">{m.settings.exportWorkspaceData}</p>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">{m.settings.exportWorkspaceDataNote}</p>
          </div>
          <Button>{m.common.exportData}</Button>
        </CardBody>
      </Card>
    </AppShell>
  );
}
