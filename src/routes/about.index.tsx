import { createFileRoute } from "@tanstack/react-router";

import { HubPage } from "@/components/hub-site";

export const Route = createFileRoute("/about/")({
  component: AboutIndexRoute,
});

function AboutIndexRoute() {
  return <HubPage pageKey="about" />;
}
