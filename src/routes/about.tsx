import { createFileRoute, Outlet } from "@tanstack/react-router";

import { HubLayout } from "@/components/hub-site";

export const Route = createFileRoute("/about")({
  component: AboutLayoutRoute,
});

function AboutLayoutRoute() {
  return (
    <HubLayout>
      <Outlet />
    </HubLayout>
  );
}
