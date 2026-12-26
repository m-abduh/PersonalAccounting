"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useAppData } from "@/lib/finance";
import { api } from "@/lib/api";
import { Card, CardHeader, CardBody, CardFooter, Field, InputReadonly, Select, Button } from "@/components/ui";
import { IconBrain, IconShieldCheck, IconClock } from "@tabler/icons-react";
import { useLocale, locales, localeNames, type Locale } from "@/lib/i18n";

const currencies = [
  { code: "IDR", label: "IDR (Rp)" },
  { code: "USD", label: "USD ($)" },
  { code: "EUR", label: "EUR (€)" },
  { code: "SGD", label: "SGD ($)" },
  { code: "MYR", label: "MYR (RM)" },
  { code: "JPY", label: "JPY (¥)" },
  { code: "GBP", label: "GBP (£)" },
  { code: "AUD", label: "AUD ($)" },
  { code: "SAR", label: "SAR" },
] as const;

const fiscalYearStarts = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dateFormats = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD", "DD MMM YYYY"];

type Prefs = {
  baseCurrency: string;
  timezone: string;
  fiscalYearStart: string;
  dateFormat: string;
  locale: Locale;
};

function detectTimezone() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const offsetMin = -new Date().getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMin);
  const hh = String(Math.floor(abs / 60)).padStart(2, "0");
  const mm = String(abs % 60).padStart(2, "0");
  const gmt = `GMT${sign}${hh}${mm === "00" ? "" : `:${mm}`}`;
  return { tz, label: `${tz} (${gmt})` };
}

export default function SettingsPage() {
  const { m, locale, setLocale } = useLocale();
  const { user, refresh } = useAppData();
  const [detected, setDetected] = useState({ tz: "", label: "..." });
  const [form, setForm] = useState<Prefs>({
    baseCurrency: "IDR",
    timezone: "Asia/Jakarta",
    fiscalYearStart: "January",
    dateFormat: "DD/MM/YYYY",
    locale: "en",
  });
  const [saved, setSaved] = useState<Prefs | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [aiStatus, setAiStatus] = useState<{ configured: boolean; provider: string } | null>(null);

  useEffect(() => {
    setDetected(detectTimezone());
  }, []);

  useEffect(() => {
    const v = localStorage.getItem("pa_ai_enabled");
    setAiEnabled(v !== "false");
  }, []);

  useEffect(() => {
    let cancelled = false;
    api.get<{ configured: boolean; provider: string }>("/ai/status")
      .then((res) => { if (!cancelled) setAiStatus(res); })
      .catch(() => { if (!cancelled) setAiStatus({ configured: false, provider: "groq" }); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!user) return;
    const next: Prefs = {
      baseCurrency: user.baseCurrency || "IDR",
      timezone: detected.tz || user.timezone || "Asia/Jakarta",
      fiscalYearStart: user.fiscalYearStart || "January",
      dateFormat: user.dateFormat || "DD/MM/YYYY",
      locale: (user.locale === "id" ? "id" : "en") as Locale,
    };
    setForm(next);
    setSaved(next);
    setLocale(next.locale);
  }, [user, detected.tz, setLocale]);

  const settingsProfile = {
    name: user?.name || "",
    email: user?.email || "",
    workspace: user?.workspaceName || "Personal",
  };
  const avatarUrl = user?.avatarUrl;
  const avatarInitials = (settingsProfile.name || settingsProfile.email || "U").split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]).join("").toUpperCase();

  const dirty = useMemo(() => {
    if (!saved) return false;
    return (
      form.baseCurrency !== saved.baseCurrency ||
      form.timezone !== saved.timezone ||
      form.fiscalYearStart !== saved.fiscalYearStart ||
      form.dateFormat !== saved.dateFormat ||
      form.locale !== saved.locale
    );
  }, [form, saved]);

  const currencyOptions = useMemo(() => {
    if (currencies.some((c) => c.code === form.baseCurrency)) return currencies;
    return [{ code: form.baseCurrency, label: form.baseCurrency }, ...currencies];
  }, [form.baseCurrency]);

  function setField<K extends keyof Prefs>(key: K, value: Prefs[K]) {
    setNotice(null);
    setError(null);
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "locale") setLocale(value as Locale);
  }

  function onCancel() {
    if (!saved) return;
    setError(null);
    setNotice(null);
    setForm(saved);
    setLocale(saved.locale);
  }

  async function onSave() {
    if (!dirty || saving || !saved) return;
    try {
      setSaving(true);
      setError(null);
      setNotice(null);
      const payload: Partial<Prefs> = {};
      if (form.baseCurrency !== saved.baseCurrency) payload.baseCurrency = form.baseCurrency;
      const tz = form.timezone || detected.tz || "UTC";
      if (tz !== saved.timezone) payload.timezone = tz;
      if (form.fiscalYearStart !== saved.fiscalYearStart) payload.fiscalYearStart = form.fiscalYearStart;
      if (form.dateFormat !== saved.dateFormat) payload.dateFormat = form.dateFormat;
      if (form.locale !== saved.locale) payload.locale = form.locale;
      if (Object.keys(payload).length === 0) {
        setSaved({ ...form, timezone: tz });
        setNotice(locale === "id" ? "Tidak ada perubahan." : "No changes to save.");
        return;
      }
      await api.patch("/users/me", payload);
      await refresh();
      setSaved({ ...form, timezone: tz });
      setNotice(locale === "id" ? "Preferensi disimpan." : "Preferences saved.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save preferences");
    } finally {
      setSaving(false);
    }
  }

  const timezoneLabel = detected.label !== "..." ? detected.label : (form.timezone || "...");

  return (
    <AppShell active="/settings" title={m.settings.title} subtitle={m.settings.subtitle}>
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title={m.settings.profile} subtitle={m.settings.personalInfo} />
          <CardBody className="space-y-6">
            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <img src={avatarUrl} alt={settingsProfile.name || "User"} referrerPolicy="no-referrer" className="h-14 w-14 rounded-full object-cover ring-1 ring-inset ring-teal-200" />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-base font-semibold text-teal-800 ring-1 ring-inset ring-teal-200">{avatarInitials}</div>
              )}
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
              <Select value={form.baseCurrency} onChange={(e) => setField("baseCurrency", e.target.value)}>
                {currencyOptions.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
              </Select>
            </Field>
            <Field label={m.settings.timezone}>
              <InputReadonly value={timezoneLabel} />
              <p className="mt-1.5 text-[11px] text-slate-400 md:text-xs">{m.settings.timezoneAuto}</p>
            </Field>
            <Field label={m.settings.fiscalYearStart}>
              <Select value={form.fiscalYearStart} onChange={(e) => setField("fiscalYearStart", e.target.value)}>
                {fiscalYearStarts.map((v) => <option key={v} value={v}>{v}</option>)}
              </Select>
            </Field>
            <Field label={m.settings.dateFormat}>
              <Select value={form.dateFormat} onChange={(e) => setField("dateFormat", e.target.value)}>
                {dateFormats.map((v) => <option key={v} value={v}>{v}</option>)}
              </Select>
            </Field>
            <Field label={m.settings.language}>
              <Select value={form.locale} onChange={(e) => setField("locale", e.target.value as Locale)}>
                {locales.map((code) => (
                  <option key={code} value={code}>{localeNames[code]}</option>
                ))}
              </Select>
            </Field>
          </div>
          {error ? <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}
          {notice ? <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{notice}</p> : null}
        </CardBody>
        <CardFooter className="flex items-center justify-end gap-3">
          {dirty ? <Button type="button" onClick={onCancel} disabled={saving}>{m.common.cancel}</Button> : null}
          <Button type="button" variant="primary" onClick={onSave} disabled={!dirty || saving || !user}>
            {saving ? (locale === "id" ? "Menyimpan..." : "Saving...") : m.common.saveChanges}
          </Button>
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
              <input
                type="checkbox"
                className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                checked={aiEnabled}
                onChange={(e) => {
                  const v = e.target.checked;
                  setAiEnabled(v);
                  localStorage.setItem("pa_ai_enabled", v ? "true" : "false");
                }}
              />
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
              <div className={`h-2 w-2 rounded-full ${aiStatus?.configured ? "bg-emerald-500" : "bg-amber-500"}`} />
              <div>
                <p className="text-xs font-medium text-slate-900 md:text-sm">{m.settings.aiStatus}</p>
                <p className={`mt-0.5 text-xs md:text-sm ${aiStatus?.configured ? "text-emerald-700" : "text-amber-700"}`}>
                  {aiStatus?.configured
                    ? (locale === "id" ? "Terhubung ke Groq" : "Connected to Groq")
                    : (locale === "id" ? "Groq belum dikonfigurasi (fallback otomatis aktif)" : "Groq not configured (automatic fallback active)")}
                </p>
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
