import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/health-safety")({
  head: () => pageHead("healthSafety"),
  component: HealthSafetyRoute,
});

function HealthSafetyRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="healthSafety" />
    </HubLayout>
  );
}
