import { z } from "zod";

export const enquiryTypeSchema = z.enum([
  "service",
  "workstation_rental",
  "training",
  "business_support",
  "branding_content",
  "mentorship_market_access",
  "partnership",
  "health_safety",
  "general_contact",
]);

export type EnquiryType = z.infer<typeof enquiryTypeSchema>;

export const enquiryTypeLabels: Record<EnquiryType, string> = {
  service: "Hair and beauty service",
  workstation_rental: "Workstation rental",
  training: "Training and skills development",
  business_support: "Business support",
  branding_content: "Branding and content",
  mentorship_market_access: "Mentorship and market access",
  partnership: "Partnership",
  health_safety: "Health and safety",
  general_contact: "General contact",
};

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

export const enquirySubmissionSchema = z
  .object({
    enquiry_type: enquiryTypeSchema,
    full_name: z.string().trim().min(2).max(120),
    phone: optionalText(40),
    email: z.string().trim().max(254).email().or(z.literal("")).default(""),
    business_name: optionalText(160),
    service_category: optionalText(180),
    preferred_date: z
      .string()
      .trim()
      .max(10)
      .regex(/^$|^\d{4}-\d{2}-\d{2}$/)
      .refine((value) => {
        if (!value) return true;
        const date = new Date(value + "T00:00:00.000Z");
        return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
      })
      .optional()
      .default(""),
    rental_period: z.enum(["", "Daily", "Weekly", "Monthly"]).optional().default(""),
    experience: optionalText(1200),
    organisation_name: optionalText(180),
    message: z.string().trim().min(10).max(3000),
    metadata: z.record(z.string(), z.string().max(500)).optional().default({}),
    privacy_acknowledged: z.literal(true, {
      errorMap: () => ({ message: "Please acknowledge how your details will be used." }),
    }),
    website: z.string().max(0).optional().default(""),
    submitted_at: z.number().int().positive(),
    idempotency_key: z.string().uuid(),
  })
  .superRefine((value, context) => {
    if (!value.phone && !value.email) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Provide a phone number or email address so the Hub can respond.",
        path: ["phone"],
      });
    }

    if (value.enquiry_type === "service" && !value.service_category) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Choose the service you are enquiring about.",
        path: ["service_category"],
      });
    }

    if (value.enquiry_type === "workstation_rental" && !value.rental_period) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Choose a workstation rental period.",
        path: ["rental_period"],
      });
    }

    if (value.enquiry_type === "partnership" && !value.organisation_name) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter the organisation or business name.",
        path: ["organisation_name"],
      });
    }
  });

export type EnquirySubmission = z.infer<typeof enquirySubmissionSchema>;

export const enquiryStatusSchema = z.enum(["New", "In progress", "Responded", "Closed"]);
export type EnquiryStatus = z.infer<typeof enquiryStatusSchema>;

export const adminLoginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(200),
});

export const adminFilterSchema = z.object({
  search: z.string().trim().max(100).optional().default(""),
  enquiry_type: enquiryTypeSchema.optional(),
  status: enquiryStatusSchema.optional(),
  offset: z.number().int().min(0).max(100000).optional().default(0),
});

export const adminUpdateEnquirySchema = z.object({
  id: z.string().uuid(),
  status: enquiryStatusSchema,
  internal_notes: z.string().trim().max(5000),
});

export const hubSettingsSchema = z
  .object({
    contact: z.object({
      businessName: z.string().trim().min(2).max(160),
      operator: z.string().trim().min(2).max(160),
      email: z.string().trim().email().max(254),
      phone: z.string().trim().min(5).max(40),
      whatsapp: z.string().trim().min(5).max(40),
      address: z.string().trim().min(5).max(300),
      hours: z.string().trim().min(3).max(100),
      hoursNote: z.string().trim().min(3).max(160),
      mapHref: z
        .string()
        .url()
        .max(500)
        .refine((value) => {
          try {
            return new URL(value).protocol === "https:";
          } catch {
            return false;
          }
        }),
    }),
    workstations: z.object({
      capacity: z.number().int().min(1).max(100),
      prices: z
        .array(
          z.object({
            period: z.enum(["Daily", "Weekly", "Monthly"]),
            price: z.number().int().min(0).max(1000000),
          }),
        )
        .length(3),
    }),
    faqs: z
      .array(
        z.object({
          question: z.string().trim().min(5).max(240),
          answer: z.string().trim().min(10).max(2000),
        }),
      )
      .length(6),
  })
  .superRefine((settings, context) => {
    const periods = settings.workstations.prices.map((item) => item.period);
    if (new Set(periods).size !== 3) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter one price for each rental period: Daily, Weekly and Monthly.",
        path: ["workstations", "prices"],
      });
    }
  });

export type HubSettings = z.infer<typeof hubSettingsSchema>;
