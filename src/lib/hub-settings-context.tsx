import { createContext, useContext, type ReactNode } from "react";

import { defaultHubSettings } from "@/lib/hub-settings";
import type { HubSettings } from "@/lib/enquiry-schema";

export const HubSettingsContext = createContext<HubSettings>(defaultHubSettings);

export function HubSettingsProvider({
  value,
  children,
}: {
  value: HubSettings;
  children: ReactNode;
}) {
  return <HubSettingsContext.Provider value={value}>{children}</HubSettingsContext.Provider>;
}

export function useHubSettings(): HubSettings {
  return useContext(HubSettingsContext);
}
