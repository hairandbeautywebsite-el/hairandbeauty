import { createServerFn } from "@tanstack/react-start";

import { loadPublicHubSettings } from "./public-settings.server";

export const getPublicHubSettingsFn = createServerFn({ method: "GET" }).handler(async () =>
  loadPublicHubSettings(),
);
