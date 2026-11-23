import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { isHubAdmin } from "@/lib/admin-authorization";

describe("enquiry and administrator security boundaries", () => {
  it("grants administrator access only to an explicit admin membership", () => {
    expect(isHubAdmin([{ role: "admin" }])).toBe(true);
    expect(isHubAdmin([{ role: "member" }])).toBe(false);
    expect(isHubAdmin([])).toBe(false);
    expect(isHubAdmin([{ role: null }])).toBe(false);
  });

  it("keeps enquiry and settings tables unavailable to public database roles", () => {
    const migration = readFileSync(
      resolve(process.cwd(), "supabase/migrations/202611230001_hub_enquiries_admin.sql"),
      "utf8",
    );

    for (const table of ["enquiries", "hub_admin_users", "hub_settings"]) {
      expect(migration).toContain("alter table public." + table + " enable row level security");
      expect(migration).toContain("alter table public." + table + " force row level security");
      expect(migration).toContain(
        "revoke all on table public." + table + " from public, anon, authenticated",
      );
      expect(migration).toContain("grant all on table public." + table + " to service_role");
    }

    expect(migration).toContain(
      "grant execute on function public.create_public_enquiry(jsonb, text, text) to service_role",
    );
    expect(migration).toContain(
      "revoke all on function public.create_public_enquiry(jsonb, text, text) from public, anon, authenticated",
    );
  });

  it("does not expose a public read function for enquiry records", () => {
    const functions = readFileSync(
      resolve(process.cwd(), "src/lib/hub-backend.functions.ts"),
      "utf8",
    );
    expect(functions).toContain("getHubAdminDashboardFn");
    expect(functions).toContain("getHubAdminSessionFn");
    expect(functions).not.toContain("getPublicEnquiries");
  });
});
