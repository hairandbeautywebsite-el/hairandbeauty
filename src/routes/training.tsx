import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/training")({
  head: () => pageHead("training"),
  component: TrainingRoute,
});

function TrainingRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="training" />
    </HubLayout>
  );
}
