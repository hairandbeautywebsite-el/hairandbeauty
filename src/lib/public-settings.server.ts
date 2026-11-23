import { defaultHubSettings } from "@/lib/hub-settings";
import { hubSettingsSchema } from "@/lib/enquiry-schema";

export async function loadPublicHubSettings() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) return defaultHubSettings;

  try {
    const response = await fetch(url + "/rest/v1/hub_settings?select=settings&id=eq.true", {
      headers: {
        apikey: serviceRoleKey,
        Authorization: "Bearer " + serviceRoleKey,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) throw new Error("Public settings request failed.");
    const rows = (await response.json()) as Array<{ settings?: unknown }>;
    const parsed = hubSettingsSchema.safeParse(rows[0]?.settings);
    if (!parsed.success) throw new Error("Public settings did not match the expected schema.");
    return parsed.data;
  } catch {
    console.error("Hub settings could not be loaded; the published defaults are being used.");
    return defaultHubSettings;
  }
}
