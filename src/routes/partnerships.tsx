import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/partnerships")({
  head: () => pageHead("partnerships"),
  component: PartnershipsRoute,
});

function PartnershipsRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="partnerships" />
    </HubLayout>
  );
}
