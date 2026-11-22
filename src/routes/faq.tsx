import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("faq"),
  component: FaqRoute,
});

function FaqRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="faq" />
    </HubLayout>
  );
}
