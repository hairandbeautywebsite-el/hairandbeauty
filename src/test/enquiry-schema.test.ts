import { describe, expect, it } from "vitest";

import {
  enquirySubmissionSchema,
  enquiryTypeSchema,
  type EnquirySubmission,
} from "@/lib/enquiry-schema";

function validSubmission(overrides: Partial<EnquirySubmission> = {}): EnquirySubmission {
  return {
    enquiry_type: "general_contact",
    full_name: "Test Visitor",
    phone: "082 123 4567",
    email: "",
    business_name: "",
    service_category: "",
    preferred_date: "",
    rental_period: "",
    experience: "",
    organisation_name: "",
    message: "I would like to know more about the Hub.",
    metadata: {},
    privacy_acknowledged: true,
    website: "",
    submitted_at: Date.now() - 5000,
    idempotency_key: "7b0a2a38-2d5c-4c0a-9d68-3e5f2a4c6b8d",
    ...overrides,
  };
}

describe("enquiry submission validation", () => {
  it("supports all nine enquiry categories", () => {
    expect(enquiryTypeSchema.options).toHaveLength(9);
    for (const enquiryType of enquiryTypeSchema.options) {
      const result = enquirySubmissionSchema.safeParse(
        validSubmission({
          enquiry_type: enquiryType,
          service_category: enquiryType === "service" ? "Braiding" : "",
          rental_period: enquiryType === "workstation_rental" ? "Daily" : "",
          organisation_name: enquiryType === "partnership" ? "Example Organisation" : "",
        }),
      );
      expect(result.success, enquiryType).toBe(true);
    }
  });

  it("requires privacy acknowledgement and a contact method", () => {
    expect(
      enquirySubmissionSchema.safeParse(
        validSubmission({ privacy_acknowledged: false as true }),
      ).success,
    ).toBe(false);
    expect(
      enquirySubmissionSchema.safeParse(validSubmission({ phone: "", email: "" })).success,
    ).toBe(false);
  });

  it("requires service, rental and partnership details for their enquiry types", () => {
    expect(
      enquirySubmissionSchema.safeParse(validSubmission({ enquiry_type: "service" })).success,
    ).toBe(false);
    expect(
      enquirySubmissionSchema.safeParse(
        validSubmission({ enquiry_type: "workstation_rental" }),
      ).success,
    ).toBe(false);
    expect(
      enquirySubmissionSchema.safeParse(validSubmission({ enquiry_type: "partnership" })).success,
    ).toBe(false);
  });

  it("rejects the spam honeypot and malformed contact data", () => {
    expect(
      enquirySubmissionSchema.safeParse(validSubmission({ website: "spam link" })).success,
    ).toBe(false);
    expect(
      enquirySubmissionSchema.safeParse(validSubmission({ email: "not-an-email", phone: "" }))
        .success,
    ).toBe(false);
  });

  it("accepts a correctly formed workstation enquiry", () => {
    const parsed = enquirySubmissionSchema.parse(
      validSubmission({
        enquiry_type: "workstation_rental",
        rental_period: "Monthly",
        service_category: "Braiding and styling",
        experience: "Three years of independent practice.",
      }),
    );
    expect(parsed.rental_period).toBe("Monthly");
  });
});
