import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/workstations")({
  head: () => pageHead("workstations"),
  component: WorkstationsRoute,
});

function WorkstationsRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="workstations" />
    </HubLayout>
  );
}
