import { createFileRoute } from "@tanstack/react-router";

import { HubHome, HubLayout } from "@/components/hub-site";
import { homeHead } from "@/lib/hub-content";

export const Route = createFileRoute("/")({
  head: () => homeHead(),
  component: HomeRoute,
});

function HomeRoute() {
  return (
    <HubLayout>
      <HubHome />
    </HubLayout>
  );
}
