import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/branding")({
  head: () => pageHead("creativeStudio"),
  component: BrandingRoute,
});

function BrandingRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="creativeStudio" />
    </HubLayout>
  );
}
