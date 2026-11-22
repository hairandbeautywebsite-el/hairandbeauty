import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("contact"),
  component: ContactRoute,
});

function ContactRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="contact" />
    </HubLayout>
  );
}
