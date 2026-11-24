import { getRequest, setResponseHeader } from "@tanstack/react-start/server";

import { isHubAdmin } from "./admin-authorization";
import {
  adminFilterSchema,
  adminUpdateEnquirySchema,
  enquirySubmissionSchema,
  hubSettingsSchema,
  type EnquirySubmission,
  type EnquiryStatus,
  type EnquiryType,
  type HubSettings,
} from "./enquiry-schema";
import { enquiryStatusOrder, parsePostgrestCount, type EnquiryStatusCounts } from "./admin-counts";
import { persistEnquiryThenNotify } from "./enquiry-workflow";

type SupabaseConfig = {
  url: string;
  anonKey: string;
  serviceRoleKey: string;
};

type AdminSession = {
  access_token: string;
  refresh_token: string;
  expires_at: number;
};

type AuthUser = {
  id: string;
  email?: string;
};

type EnquiryRow = {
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

const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
const ADMIN_COOKIE_NAME =
  process.env.NODE_ENV === "production" ? "__Host-hub-admin-session" : "hub-admin-session";

function getConfig(): SupabaseConfig {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !anonKey || !serviceRoleKey) {
    throw new Error(
      "The Hub enquiry service is not configured. Please use the published contact details.",
    );
  }

  return { url, anonKey, serviceRoleKey };
}

async function restRequest<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PATCH";
    body?: unknown;
    prefer?: string;
  } = {},
): Promise<T> {
  const config = getConfig();
  const response = await fetch(config.url + "/rest/v1/" + path, {
    method: options.method ?? "GET",
    headers: {
      apikey: config.serviceRoleKey,
      Authorization: "Bearer " + config.serviceRoleKey,
      "Content-Type": "application/json",
      ...(options.prefer ? { Prefer: options.prefer } : {}),
    },
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  const responseText = await response.text();
  let payload: unknown = null;
  if (responseText) {
    try {
      payload = JSON.parse(responseText) as unknown;
    } catch {
      payload = responseText;
    }
  }

  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "message" in payload
        ? String((payload as { message: unknown }).message)
        : "Supabase request failed with status " + response.status;
    throw new Error(message);
  }

  return payload as T;
}

async function countEnquiriesByStatus(status: EnquiryStatus): Promise<number> {
  const config = getConfig();
  const query = new URLSearchParams({
    select: "id",
    status: "eq." + status,
  });
  const response = await fetch(config.url + "/rest/v1/enquiries?" + query.toString(), {
    method: "HEAD",
    headers: {
      apikey: config.serviceRoleKey,
      Authorization: "Bearer " + config.serviceRoleKey,
      Prefer: "count=exact",
      Range: "0-0",
      "Range-Unit": "items",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error("Could not retrieve Hub enquiry totals.");
  }

  return parsePostgrestCount(response.headers.get("content-range"));
}

function requestCookie(): string {
  const request = getRequest();
  return request.headers.get("cookie") ?? "";
}

function readAdminCookie(): AdminSession | null {
  const cookie = requestCookie()
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(ADMIN_COOKIE_NAME + "="));

  if (!cookie) return null;

  try {
    const value = decodeURIComponent(cookie.slice(ADMIN_COOKIE_NAME.length + 1));
    const parsed = JSON.parse(value) as Partial<AdminSession>;
    if (
      typeof parsed.access_token !== "string" ||
      typeof parsed.refresh_token !== "string" ||
      typeof parsed.expires_at !== "number"
    ) {
      return null;
    }
    return parsed as AdminSession;
  } catch {
    return null;
  }
}

function writeAdminCookie(session: AdminSession | null): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  const value = session ? encodeURIComponent(JSON.stringify(session)) : "";
  const maxAge = session ? SESSION_MAX_AGE : 0;
  setResponseHeader(
    "Set-Cookie",
    ADMIN_COOKIE_NAME +
      "=" +
      value +
      "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" +
      maxAge +
      secure,
  );
}

async function authRequest<T>(
  path: string,
  options: { method?: "GET" | "POST"; token?: string; body?: unknown } = {},
): Promise<{ ok: boolean; status: number; data: T | null }> {
  const config = getConfig();
  const response = await fetch(config.url + "/auth/v1/" + path, {
    method: options.method ?? "GET",
    headers: {
      apikey: config.anonKey,
      ...(options.token ? { Authorization: "Bearer " + options.token } : {}),
      ...(options.body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  const text = await response.text();
  let data: T | null = null;
  if (text) {
    try {
      data = JSON.parse(text) as T;
    } catch {
      data = null;
    }
  }

  return { ok: response.ok, status: response.status, data };
}

async function hasAdminMembership(userId: string): Promise<boolean> {
  const rows = await restRequest<Array<{ role: string }>>(
    "hub_admin_users?select=role&user_id=eq." + encodeURIComponent(userId),
  );
  return isHubAdmin(rows);
}

async function refreshAdminSession(session: AdminSession): Promise<AdminSession | null> {
  const refreshed = await authRequest<{
    access_token: string;
    refresh_token: string;
    expires_in: number;
  }>("token?grant_type=refresh_token", {
    method: "POST",
    body: { refresh_token: session.refresh_token },
  });

  if (!refreshed.ok || !refreshed.data?.access_token || !refreshed.data.refresh_token) {
    writeAdminCookie(null);
    return null;
  }

  const nextSession: AdminSession = {
    access_token: refreshed.data.access_token,
    refresh_token: refreshed.data.refresh_token,
    expires_at: Date.now() + refreshed.data.expires_in * 1000,
  };
  writeAdminCookie(nextSession);
  return nextSession;
}

async function currentAdmin(): Promise<{
  id: string;
  email: string;
  session: AdminSession;
} | null> {
  let session = readAdminCookie();
  if (!session) return null;

  if (session.expires_at <= Date.now() + 30000) {
    const refreshed = await refreshAdminSession(session);
    if (!refreshed) return null;
    session = refreshed;
  }

  const userResult = await authRequest<AuthUser>("user", { token: session.access_token });
  if (!userResult.ok || !userResult.data?.id) {
    writeAdminCookie(null);
    return null;
  }

  const user = userResult.data;
  if (!(await hasAdminMembership(user.id))) {
    writeAdminCookie(null);
    return null;
  }

  return { id: user.id, email: user.email ?? "", session };
}

async function requireAdmin(): Promise<{ id: string; email: string; session: AdminSession }> {
  const admin = await currentAdmin();
  if (!admin) throw new Error("Admin authentication is required.");
  return admin;
}

function setPrivateResponseHeaders(): void {
  setResponseHeader("Cache-Control", "private, no-store, max-age=0");
  setResponseHeader("Vary", "Cookie, Authorization");
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function hashClientIp(ip: string): Promise<string> {
  const secret = process.env.ENQUIRY_IP_HASH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "The enquiry service is temporarily unavailable. Please contact the Hub directly.",
    );
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function requestFingerprint(data: EnquirySubmission): Promise<string> {
  return sha256(
    JSON.stringify({
      enquiry_type: data.enquiry_type,
      full_name: data.full_name,
      phone: data.phone,
      email: data.email,
      business_name: data.business_name,
      service_category: data.service_category,
      preferred_date: data.preferred_date,
      rental_period: data.rental_period,
      experience: data.experience,
      organisation_name: data.organisation_name,
      message: data.message,
      metadata: data.metadata,
    }),
  );
}

function notificationText(id: string, data: EnquirySubmission): string {
  return [
    "A new Hair & Beauty Creative Hub enquiry has been received.",
    "",
    "Reference: " + id,
    "Type: " + data.enquiry_type,
    "Name: " + data.full_name,
    "Phone: " + (data.phone || "Not provided"),
    "Email: " + (data.email || "Not provided"),
    "Business: " + (data.business_name || "Not provided"),
    "Organisation: " + (data.organisation_name || "Not provided"),
    "Service / interest: " + (data.service_category || "Not provided"),
    "Preferred date: " + (data.preferred_date || "Not provided"),
    "Rental period: " + (data.rental_period || "Not applicable"),
    "Experience: " + (data.experience || "Not provided"),
    "",
    "Message:",
    data.message,
  ].join("\n");
}

async function sendEnquiryNotification(id: string, data: EnquirySubmission): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const recipients = (process.env.ENQUIRY_TO_EMAIL ?? "info@cseh.co.za")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  if (!apiKey || !from || recipients.length === 0) {
    throw new Error("notification_not_configured");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: recipients,
      subject: "New Hair & Beauty Creative Hub enquiry",
      text: notificationText(id, data),
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error("notification_provider_error");
}

async function markNotification(id: string, status: "sent" | "failed"): Promise<void> {
  await restRequest("enquiries?id=eq." + encodeURIComponent(id), {
    method: "PATCH",
    body: {
      email_notification_status: status,
      email_notification_error: status === "failed" ? "notification_delivery_failed" : null,
    },
    prefer: "return=minimal",
  });
}

export async function submitPublicEnquiry(input: EnquirySubmission) {
  const data = enquirySubmissionSchema.parse(input);
  if (data.website) throw new Error("The enquiry could not be accepted.");
  if (Date.now() - data.submitted_at < 1500 || data.submitted_at > Date.now() + 60000) {
    throw new Error("Please take a moment to review the form and submit it again.");
  }

  const request = getRequest();
  const forwardedIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const ipHash = await hashClientIp(forwardedIp);
  const fingerprint = await requestFingerprint(data);

  const result = await persistEnquiryThenNotify(data, {
    persist: async (submission) => {
      try {
        return await restRequest<{ id: string; duplicate: boolean }>("rpc/create_public_enquiry", {
          method: "POST",
          body: {
            p_enquiry: {
              enquiry_type: submission.enquiry_type,
              full_name: submission.full_name,
              phone: submission.phone,
              email: submission.email,
              business_name: submission.business_name,
              service_category: submission.service_category,
              preferred_date: submission.preferred_date || null,
              rental_period: submission.rental_period,
              experience: submission.experience,
              organisation_name: submission.organisation_name,
              message: submission.message,
              metadata: submission.metadata,
              idempotency_key: submission.idempotency_key,
            },
            p_ip_hash: ipHash,
            p_request_fingerprint: fingerprint,
          },
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : "";
        if (message.includes("rate_limited")) {
          throw new Error(
            "Too many enquiries have been sent from this connection. Please try again later.",
          );
        }
        if (message.includes("idempotency_conflict")) {
          throw new Error(
            "This submission could not be confirmed. Please refresh the form and try again.",
          );
        }
        throw new Error(
          "The enquiry could not be saved. Please try again or contact the Hub directly.",
        );
      }
    },
    notify: sendEnquiryNotification,
    markNotification,
    onNotificationFailure: (_error, id) => {
      console.error("Email notification delivery failed for enquiry " + id);
    },
  });

  return {
    success: true,
    id: result.id,
    duplicate: result.duplicate,
    notification: result.notification,
  };
}

export async function signInHubAdmin(email: string, password: string) {
  const auth = await authRequest<{
    access_token: string;
    refresh_token: string;
    expires_in: number;
  }>("token?grant_type=password", {
    method: "POST",
    body: { email, password },
  });

  if (!auth.ok || !auth.data?.access_token || !auth.data.refresh_token) {
    throw new Error(
      "Sign-in failed. Check your credentials and confirm that admin access has been provisioned.",
    );
  }

  const session: AdminSession = {
    access_token: auth.data.access_token,
    refresh_token: auth.data.refresh_token,
    expires_at: Date.now() + auth.data.expires_in * 1000,
  };
  const userResult = await authRequest<AuthUser>("user", { token: session.access_token });
  if (!userResult.ok || !userResult.data?.id) {
    throw new Error("Sign-in failed. Check your credentials and try again.");
  }

  if (!(await hasAdminMembership(userResult.data.id))) {
    throw new Error("Sign-in failed. This account has not been granted Hub administrator access.");
  }

  writeAdminCookie(session);
  setPrivateResponseHeaders();
  return { authenticated: true, email: userResult.data.email ?? "" };
}

export async function getHubAdminSession() {
  setPrivateResponseHeaders();
  const admin = await currentAdmin();
  return admin ? { authenticated: true, email: admin.email } : { authenticated: false, email: "" };
}

export async function signOutHubAdmin() {
  const session = readAdminCookie();
  if (session) {
    await authRequest("logout", { method: "POST", token: session.access_token }).catch(() => null);
  }
  writeAdminCookie(null);
  setPrivateResponseHeaders();
  return { success: true };
}

export async function getHubAdminDashboard(filtersInput: unknown) {
  const admin = await requireAdmin();
  setPrivateResponseHeaders();
  const filters = adminFilterSchema.parse(filtersInput ?? {});
  const query = new URLSearchParams({
    select:
      "id,enquiry_type,full_name,phone,email,business_name,service_category,preferred_date,rental_period,experience,organisation_name,message,metadata,status,internal_notes,email_notification_status,created_at,updated_at",
    order: "created_at.desc",
    limit: "101",
    offset: String(filters.offset),
  });

  const search = filters.search.replace(/[^\p{L}\p{N}@.+\-\s]/gu, "").trim();
  if (search) {
    query.set(
      "or",
      "(full_name.ilike.*" +
        search +
        "*,email.ilike.*" +
        search +
        "*,phone.ilike.*" +
        search +
        "*)",
    );
  }
  if (filters.enquiry_type) query.set("enquiry_type", "eq." + filters.enquiry_type);
  if (filters.status) query.set("status", "eq." + filters.status);

  const [enquiries, settingsRows, statusCountEntries] = await Promise.all([
    restRequest<EnquiryRow[]>("enquiries?" + query.toString()),
    restRequest<Array<{ settings: unknown }>>("hub_settings?select=settings&id=eq.true"),
    Promise.all(
      enquiryStatusOrder.map(
        async (status) => [status, await countEnquiriesByStatus(status)] as const,
      ),
    ),
  ]);

  const settingsRow = settingsRows[0];
  if (!settingsRow) throw new Error("Hub settings have not been initialised.");
  const hasMore = enquiries.length > 100;
  const counts = Object.fromEntries(statusCountEntries) as EnquiryStatusCounts;

  return {
    adminEmail: admin.email,
    enquiries: enquiries.slice(0, 100),
    counts,
    hasMore,
    nextOffset: hasMore ? filters.offset + 100 : null,
    settings: hubSettingsSchema.parse(settingsRow.settings) as HubSettings,
  };
}

export async function updateHubEnquiry(input: unknown) {
  const admin = await requireAdmin();
  setPrivateResponseHeaders();
  const data = adminUpdateEnquirySchema.parse(input);
  const updated = await restRequest<Array<{ id: string }>>(
    "enquiries?id=eq." + encodeURIComponent(data.id),
    {
      method: "PATCH",
      body: {
        status: data.status,
        internal_notes: data.internal_notes,
      },
      prefer: "return=representation",
    },
  );
  const updatedRow = updated[0];
  if (!updatedRow) throw new Error("The enquiry was not found or could not be updated.");
  return { success: true, id: updatedRow.id, updatedBy: admin.email };
}

export async function saveHubSettings(input: unknown) {
  const admin = await requireAdmin();
  setPrivateResponseHeaders();
  const settings = hubSettingsSchema.parse(input);
  const saved = await restRequest<Array<{ settings: HubSettings }>>("hub_settings?on_conflict=id", {
    method: "POST",
    body: {
      id: true,
      settings,
      updated_by: admin.id,
    },
    prefer: "resolution=merge-duplicates,return=representation",
  });
  const savedRow = saved[0];
  if (!savedRow) throw new Error("Hub settings could not be saved.");
  return { success: true, settings: savedRow.settings };
}
