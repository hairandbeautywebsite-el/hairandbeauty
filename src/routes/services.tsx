import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/services")({
  head: () => pageHead("services"),
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="services" />
    </HubLayout>
  );
}
