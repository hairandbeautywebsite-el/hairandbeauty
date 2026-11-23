import { createServerFn } from "@tanstack/react-start";

import {
  adminFilterSchema,
  adminLoginSchema,
  adminUpdateEnquirySchema,
  enquirySubmissionSchema,
  hubSettingsSchema,
} from "./enquiry-schema";
import {
  getHubAdminDashboard,
  getHubAdminSession,
  saveHubSettings,
  signInHubAdmin,
  signOutHubAdmin,
  submitPublicEnquiry,
  updateHubEnquiry,
} from "./hub-backend.server";

export const submitPublicEnquiryFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => enquirySubmissionSchema.parse(data))
  .handler(async ({ data }) => submitPublicEnquiry(data));

export const getHubAdminSessionFn = createServerFn({ method: "GET" }).handler(async () =>
  getHubAdminSession(),
);

export const signInHubAdminFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => adminLoginSchema.parse(data))
  .handler(async ({ data }) => signInHubAdmin(data.email, data.password));

export const signOutHubAdminFn = createServerFn({ method: "POST" }).handler(async () =>
  signOutHubAdmin(),
);

export const getHubAdminDashboardFn = createServerFn({ method: "GET" })
  .validator((data: unknown) => adminFilterSchema.parse(data ?? {}))
  .handler(async ({ data }) => getHubAdminDashboard(data));

export const updateHubEnquiryFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => adminUpdateEnquirySchema.parse(data))
  .handler(async ({ data }) => updateHubEnquiry(data));

export const saveHubSettingsFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => hubSettingsSchema.parse(data))
  .handler(async ({ data }) => saveHubSettings(data));
