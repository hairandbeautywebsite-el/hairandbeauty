import { createFileRoute } from "@tanstack/react-router";

import { HubLayout, HubPage } from "@/components/hub-site";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/mentorship")({
  head: () => pageHead("mentorship"),
  component: MentorshipRoute,
});

function MentorshipRoute() {
  return (
    <HubLayout>
      <HubPage pageKey="mentorship" />
    </HubLayout>
  );
}
