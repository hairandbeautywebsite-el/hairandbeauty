import type { EnquiryStatus } from "./enquiry-schema";

export const enquiryStatusOrder = ["New", "In progress", "Responded", "Closed"] as const;

export type EnquiryStatusCounts = Record<EnquiryStatus, number>;

export function parsePostgrestCount(contentRange: string | null): number {
  const total = contentRange?.match(/\/(\d+)$/)?.[1];
  if (total === undefined) {
    throw new Error("The enquiry count response did not include an exact total.");
  }

  const count = Number(total);
  if (!Number.isSafeInteger(count)) {
    throw new Error("The enquiry count response included an invalid total.");
  }

  return count;
}
