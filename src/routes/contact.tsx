import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { HubLayout, HubPage } from "@/components/hub-site";
import { enquiryTypeSchema } from "@/lib/enquiry-schema";
import { pageHead } from "@/lib/hub-content";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({
    type: enquiryTypeSchema.optional(),
  }),
  head: () => pageHead("contact"),
  component: ContactRoute,
});

function ContactRoute() {
  const { type } = Route.useSearch();

  return (
    <HubLayout>
      <HubPage pageKey="contact" initialEnquiryType={type} />
    </HubLayout>
  );
}
