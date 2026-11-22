import { createFileRoute } from "@tanstack/react-router";

import { HubHome, HubLayout } from "@/components/hub-site";

export const Route = createFileRoute("/")({
  component: HomeRoute,
});

function HomeRoute() {
  return (
    <HubLayout>
      <HubHome />
    </HubLayout>
  );
}
