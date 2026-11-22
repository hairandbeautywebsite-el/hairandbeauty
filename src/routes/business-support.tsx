import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/business-support")({
  head: () => pageHead("businessSupport"),
  component: BusinessSupportRoute,
});

function BusinessSupportRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="businessSupport" />
    </HubLayout>
  );
}
