import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/creative-studio")({
  head: () => pageHead("creativeStudio"),
  component: CreativeStudioRoute,
});

function CreativeStudioRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="creativeStudio" />
    </HubLayout>
  );
}
