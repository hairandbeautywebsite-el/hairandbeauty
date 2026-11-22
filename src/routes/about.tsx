import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/about")({
  head: () => pageHead("about"),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="about" />
    </HubLayout>
  );
}
