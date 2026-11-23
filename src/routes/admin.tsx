import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  adminFilterSchema,
  enquiryStatusSchema,
  enquiryTypeLabels,
  hubSettingsSchema,
  type EnquiryStatus,
  type EnquiryType,
  type HubSettings,
} from "@/lib/enquiry-schema";
import {
  getHubAdminDashboardFn,
  getHubAdminSessionFn,
  saveHubSettingsFn,
  signInHubAdminFn,
  signOutHubAdminFn,
  updateHubEnquiryFn,
} from "@/lib/hub-backend.functions";

type AdminEnquiry = {
  id: string;
  enquiry_type: EnquiryType;
  full_name: string;
  phone: string;
  email: string;
  business_name: string;
  service_category: string;
  preferred_date: string | null;
  rental_period: string;
  experience: string;
  organisation_name: string;
  message: string;
  metadata: Record<string, unknown>;
  status: EnquiryStatus;
  internal_notes: string;
  email_notification_status: string;
  created_at: string;
  updated_at: string;
};

type AdminDashboard = {
  adminEmail: string;
  enquiries: AdminEnquiry[];
  hasMore: boolean;
  nextOffset: number | null;
  settings: HubSettings;
};

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Hub Administration | Hair & Beauty Creative Hub" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  loader: async () => {
    const session = await getHubAdminSessionFn();
    if (!session.authenticated) return { session, dashboard: null };
    const dashboard = await getHubAdminDashboardFn({ data: {} });
    return { session, dashboard };
  },
  component: AdminRoute,
});

function AdminRoute() {
  const data = Route.useLoaderData();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(data.dashboard);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [pageOffset, setPageOffset] = useState(0);
  const [settingsJson, setSettingsJson] = useState(
    data.dashboard ? JSON.stringify(data.dashboard.settings, null, 2) : "",
  );
  const [settingsMessage, setSettingsMessage] = useState("");

  useEffect(() => {
    setDashboard(data.dashboard);
    setSettingsJson(data.dashboard ? JSON.stringify(data.dashboard.settings, null, 2) : "");
  }, [data.dashboard]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setLoginError("");
    try {
      await signInHubAdminFn({ data: { email, password } });
      setPassword("");
      await router.invalidate();
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Sign-in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleFilter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const filters = adminFilterSchema.parse({
        search,
        enquiry_type: filterType || undefined,
        status: filterStatus || undefined,
        offset: 0,
      });
      const result = await getHubAdminDashboardFn({ data: filters });
      setDashboard(result);
      setPageOffset(0);
      setSettingsJson(JSON.stringify(result.settings, null, 2));
    } catch (error) {
      setSettingsMessage(
        error instanceof Error ? error.message : "The enquiry list could not be refreshed.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function loadPage(offset: number) {
    setBusy(true);
    setSettingsMessage("");
    try {
      const filters = adminFilterSchema.parse({
        search,
        enquiry_type: filterType || undefined,
        status: filterStatus || undefined,
        offset,
      });
      const result = await getHubAdminDashboardFn({ data: filters });
      setDashboard(result);
      setPageOffset(offset);
      setSettingsJson(JSON.stringify(result.settings, null, 2));
    } catch (error) {
      setSettingsMessage(
        error instanceof Error ? error.message : "The enquiry page could not be loaded.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleSettingsSave() {
    setSettingsMessage("");
    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(settingsJson) as unknown;
    } catch {
      setSettingsMessage("Settings are not valid JSON. Correct the formatting and try again.");
      return;
    }

    const parsed = hubSettingsSchema.safeParse(parsedJson);
    if (!parsed.success) {
      setSettingsMessage(parsed.error.issues[0]?.message ?? "Check the settings and try again.");
      return;
    }

    setBusy(true);
    try {
      const result = await saveHubSettingsFn({ data: parsed.data });
      setSettingsJson(JSON.stringify(result.settings, null, 2));
      setSettingsMessage("Business settings saved.");
    } catch (error) {
      setSettingsMessage(error instanceof Error ? error.message : "Settings could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await signOutHubAdminFn();
      setDashboard(null);
      await router.invalidate();
    } finally {
      setBusy(false);
    }
  }

  if (!data.session.authenticated) {
    return (
      <main className="min-h-screen bg-lavender-soft px-4 py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
          <p className="eyebrow">Private workspace</p>
          <h1 className="mt-3 font-display text-3xl text-primary">Hub administration</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Sign in with an administrator account provisioned by the Hub. Public customer and
            practitioner accounts are not available.
          </p>
          <form onSubmit={handleLogin} className="mt-7 grid gap-5">
            <label className="grid gap-2 text-sm font-medium" htmlFor="admin-email">
              Administrator email
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="hub-form-control"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium" htmlFor="admin-password">
              Password
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="hub-form-control"
              />
            </label>
            {loginError ? (
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
              >
                {loginError}
              </p>
            ) : null}
            <Button type="submit" disabled={busy}>
              {busy ? "Signing in…" : "Sign in"}
            </Button>
          </form>
          <a
            href="/"
            className="mt-6 inline-block text-sm font-semibold text-primary hover:underline"
          >
            Return to the public website
          </a>
        </div>
      </main>
    );
  }

  const enquiries = dashboard?.enquiries ?? [];
  const counts = {
    new: enquiries.filter((item) => item.status === "New").length,
    progress: enquiries.filter((item) => item.status === "In progress").length,
    responded: enquiries.filter((item) => item.status === "Responded").length,
    closed: enquiries.filter((item) => item.status === "Closed").length,
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-border bg-white">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <p className="eyebrow">Private workspace</p>
            <h1 className="mt-1 font-display text-3xl text-primary">Hub administration</h1>
            <p className="mt-1 text-sm text-muted-foreground">Signed in as {data.session.email}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <a href="/">View public website</a>
            </Button>
            <Button variant="outline" onClick={handleLogout} disabled={busy}>
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="site-container grid gap-8 py-8">
        <section
          aria-label="Enquiry status overview"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          <Metric label="New" value={counts.new} />
          <Metric label="In progress" value={counts.progress} />
          <Metric label="Responded" value={counts.responded} />
          <Metric label="Closed" value={counts.closed} />
          <p className="text-xs text-muted-foreground sm:col-span-2 xl:col-span-4">
            Status totals reflect the currently displayed page of matching enquiries.
          </p>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Enquiry inbox</p>
              <h2 className="mt-2 text-2xl text-foreground">Recent enquiries</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Showing up to 100 matching records, newest first.
              </p>
            </div>
          </div>
          <form
            onSubmit={handleFilter}
            className="mt-6 grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_auto]"
          >
            <label className="grid gap-1 text-xs font-semibold text-muted-foreground">
              Search name, phone or email
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="hub-form-control"
                maxLength={100}
              />
            </label>
            <label className="grid gap-1 text-xs font-semibold text-muted-foreground">
              Enquiry type
              <select
                value={filterType}
                onChange={(event) => setFilterType(event.target.value)}
                className="hub-form-control"
              >
                <option value="">All types</option>
                {Object.entries(enquiryTypeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-xs font-semibold text-muted-foreground">
              Status
              <select
                value={filterStatus}
                onChange={(event) => setFilterStatus(event.target.value)}
                className="hub-form-control"
              >
                <option value="">All statuses</option>
                {enquiryStatusSchema.options.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" disabled={busy} className="self-end">
              Apply filters
            </Button>
          </form>

          <div className="mt-6 grid gap-4">
            {enquiries.length ? (
              enquiries.map((enquiry) => (
                <EnquiryCard
                  key={enquiry.id}
                  enquiry={enquiry}
                  onSaved={() => router.invalidate()}
                />
              ))
            ) : (
              <p className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
                No enquiries match these filters.
              </p>
            )}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={busy || pageOffset === 0}
              onClick={() => loadPage(Math.max(0, pageOffset - 100))}
            >
              Previous page
            </Button>
            <span className="text-xs text-muted-foreground">
              Page {Math.floor(pageOffset / 100) + 1}
            </span>
            <Button
              type="button"
              variant="outline"
              disabled={busy || !dashboard?.hasMore}
              onClick={() => loadPage(pageOffset + 100)}
            >
              Next page
            </Button>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
          <p className="eyebrow">Business configuration</p>
          <h2 className="mt-2 text-2xl text-foreground">Contact, hours, rental and FAQs</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Edit the structured settings below. The server validates the contact details,
            workstation capacity, all three rental prices and the six FAQ entries before saving.
          </p>
          <label className="mt-5 grid gap-2 text-sm font-medium" htmlFor="hub-settings-json">
            Hub settings (JSON)
            <textarea
              id="hub-settings-json"
              value={settingsJson}
              onChange={(event) => setSettingsJson(event.target.value)}
              rows={24}
              spellCheck={false}
              className="hub-form-control min-h-[30rem] resize-y py-3 font-mono text-xs leading-6"
            />
          </label>
          {settingsMessage ? (
            <p role="status" className="mt-3 text-sm text-muted-foreground">
              {settingsMessage}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setSettingsJson(JSON.stringify(dashboard?.settings ?? {}, null, 2))}
            >
              Reset editor
            </Button>
            <Button onClick={handleSettingsSave} disabled={busy}>
              Save business settings
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <article className="rounded-xl border border-border bg-white p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-4xl text-primary">{value}</p>
    </article>
  );
}

function EnquiryCard({
  enquiry,
  onSaved,
}: {
  enquiry: AdminEnquiry;
  onSaved: () => void | Promise<void>;
}) {
  const [status, setStatus] = useState<EnquiryStatus>(enquiry.status);
  const [notes, setNotes] = useState(enquiry.internal_notes);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function save() {
    setSaving(true);
    setMessage("");
    try {
      await updateHubEnquiryFn({
        data: {
          id: enquiry.id,
          status: enquiryStatusSchema.parse(status),
          internal_notes: notes,
        },
      });
      setMessage("Saved.");
      await onSaved();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The enquiry could not be updated.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="rounded-xl border border-border p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground">{enquiry.full_name}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {enquiryTypeLabels[enquiry.enquiry_type]} ·{" "}
            {new Date(enquiry.created_at).toLocaleString("en-ZA")}
          </p>
        </div>
        <span className="rounded-full bg-lavender-soft px-3 py-1 text-xs font-semibold text-primary">
          {enquiry.email_notification_status === "sent"
            ? "Email notified"
            : "Email " + enquiry.email_notification_status}
        </span>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
        {enquiry.phone ? <p>Phone: {enquiry.phone}</p> : null}
        {enquiry.email ? <p>Email: {enquiry.email}</p> : null}
        {enquiry.business_name ? <p>Business: {enquiry.business_name}</p> : null}
        {enquiry.organisation_name ? <p>Organisation: {enquiry.organisation_name}</p> : null}
        {enquiry.service_category ? <p>Service / interest: {enquiry.service_category}</p> : null}
        {enquiry.preferred_date ? <p>Preferred date: {enquiry.preferred_date}</p> : null}
        {enquiry.rental_period ? <p>Rental period: {enquiry.rental_period}</p> : null}
      </div>
      <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground">
        {enquiry.message}
      </p>
      {enquiry.experience ? (
        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
          Experience: {enquiry.experience}
        </p>
      ) : null}
      <div className="mt-5 grid gap-3 border-t border-border pt-4 md:grid-cols-[12rem_1fr_auto] md:items-end">
        <label className="grid gap-1 text-xs font-semibold text-muted-foreground">
          Status
          <select
            value={status}
            onChange={(event) => setStatus(enquiryStatusSchema.parse(event.target.value))}
            className="hub-form-control"
          >
            {enquiryStatusSchema.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold text-muted-foreground">
          Internal notes (visible to administrators only)
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={2}
            maxLength={5000}
            className="hub-form-control min-h-20 resize-y py-2"
          />
        </label>
        <Button onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save update"}
        </Button>
      </div>
      {message ? (
        <p role="status" className="mt-2 text-xs text-muted-foreground">
          {message}
        </p>
      ) : null}
    </article>
  );
}
