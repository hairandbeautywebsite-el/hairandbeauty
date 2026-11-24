import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  enquirySubmissionSchema,
  enquiryTypeLabels,
  enquiryTypeSchema,
  type EnquiryType,
} from "@/lib/enquiry-schema";
import { submitPublicEnquiryFn } from "@/lib/hub-backend.functions";

const serviceOptions = [
  "Styling",
  "Braids, twists and cornrows",
  "Washing, treatments and hair care",
  "Colouring and relaxing",
  "Undoing and unplaiting",
  "Dreadlocks and maintenance",
  "Bridal, graduation, matric ball or engagement styling",
  "Nails",
  "Make-up",
  "Other hair or beauty service",
];

function newIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  throw new Error("This browser cannot securely submit the form. Please contact the Hub directly.");
}

export function EnquiryForm({
  initialType = "general_contact",
  initialRentalPeriod = "",
  showTabs = false,
  requireBothContact = false,
}: {
  initialType?: EnquiryType;
  initialRentalPeriod?: "Daily" | "Weekly" | "Monthly" | "";
  showTabs?: boolean;
  requireBothContact?: boolean;
}) {
  const [type, setType] = useState<EnquiryType>(initialType);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    setType(initialType);
  }, [initialType]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    let key = idempotencyKey;

    try {
      if (!key) {
        key = newIdempotencyKey();
        setIdempotencyKey(key);
      }

      const submission = {
        enquiry_type: type,
        full_name: String(formData.get("full_name") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        business_name: String(formData.get("business_name") ?? ""),
        service_category: String(formData.get("service_category") ?? ""),
        preferred_date: String(formData.get("preferred_date") ?? ""),
        rental_period: String(formData.get("rental_period") ?? ""),
        experience: String(formData.get("experience") ?? ""),
        organisation_name: String(formData.get("organisation_name") ?? ""),
        message: String(formData.get("message") ?? ""),
        metadata: { enquiry_interest: String(formData.get("enquiry_interest") ?? "") },
        privacy_acknowledged: formData.get("privacy_acknowledged") === "on",
        website: String(formData.get("website") ?? ""),
        submitted_at: startedAt,
        idempotency_key: key,
      };

      const parsed = enquirySubmissionSchema.safeParse(submission);
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Please check the form details.");
        return;
      }

      setSubmitting(true);
      const result = await submitPublicEnquiryFn({ data: parsed.data });
      if (!result.success) throw new Error("The enquiry could not be saved. Please try again.");

      setSuccess(
        result.duplicate
          ? "This enquiry has already been received. The Hub will follow up using the details provided."
          : "Your enquiry has been received. The Hub will follow up using the details provided.",
      );
      form.reset();
      setIdempotencyKey("");
      setStartedAt(Date.now());
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The enquiry could not be sent. Please try again or contact the Hub directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const showInquiry = type === "general_contact";
  const showService = type === "service";
  const showTraining = type === "training";
  const showWorkstation = type === "workstation_rental";
  const showPartnership = type === "partnership";

  return (
    <form onSubmit={handleSubmit} className="hub-contact-form">
      <div>
        <p className="eyebrow">Send an enquiry</p>
        <h3 className="mt-2 text-2xl text-foreground">How can the Hub help?</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Share a few details. The Hub will review your enquiry and contact you to discuss the next
          step. Service availability, practitioner arrangements and prices are confirmed separately.
        </p>
      </div>

      {showTabs ? (
        <div className="hub-enquiry-tabs" role="tablist" aria-label="Choose enquiry type">
          {([
            ["general_contact", "Inquiry"],
            ["workstation_rental", "Workstation"],
            ["service", "Service"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={type === value}
              className={`hub-enquiry-tab ${type === value ? "is-active" : ""}`}
              onClick={() => setType(value)}
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}
      {!showTabs ? (
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-type">
          Enquiry type
          <select
            id="enquiry-type"
            name="enquiry_type"
            required
            value={type}
            onChange={(event) => setType(enquiryTypeSchema.parse(event.target.value))}
            className="hub-form-control"
          >
            {Object.entries(enquiryTypeLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-name">
          Full name
          <input
            id="enquiry-name"
            name="full_name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            className="hub-form-control"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-phone">
          Phone number
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            maxLength={40}
            required={requireBothContact}
            autoComplete="tel"
            className="hub-form-control"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-email">
        Email address
        <input
          id="enquiry-email"
          name="email"
          type="email"
          maxLength={254}
          required={requireBothContact}
          autoComplete="email"
          className="hub-form-control"
        />
      </label>
      <p className="-mt-3 text-xs text-muted-foreground">
        {requireBothContact ? "Please provide both an email address and phone number." : "Provide at least one contact method: a phone number or email address."}
      </p>

      {showInquiry ? (
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-interest">
          What would you like help with?
          <select id="enquiry-interest" name="enquiry_interest" className="hub-form-control" defaultValue="">
            <option value="" disabled>Choose an area</option>
            <option value="General information">General information</option>
            <option value="Hair and beauty services">Hair and beauty services</option>
            <option value="Workstation rental">Workstation rental</option>
            <option value="Training and skills development">Training and skills development</option>
            <option value="Business support">Business support</option>
            <option value="Partnerships">Partnerships</option>
            <option value="Other">Other</option>
          </select>
        </label>
      ) : null}

      <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-business">
        Business name <span className="font-normal text-muted-foreground">(optional)</span>
        <input
          id="enquiry-business"
          name="business_name"
          maxLength={160}
          autoComplete="organization"
          className="hub-form-control"
        />
      </label>

      {showService ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <label
            className="grid gap-2 text-sm font-medium text-foreground"
            htmlFor="enquiry-service"
          >
            Service required
            <select
              id="enquiry-service"
              name="service_category"
              required
              defaultValue=""
              className="hub-form-control"
            >
              <option value="" disabled>
                Choose a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-date">
            Preferred date
            <input
              id="enquiry-date"
              name="preferred_date"
              type="date"
              className="hub-form-control"
            />
          </label>
        </div>
      ) : null}

      {showWorkstation ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <label
              className="grid gap-2 text-sm font-medium text-foreground"
              htmlFor="enquiry-rental"
            >
              Rental period
              <select
                id="enquiry-rental"
                name="rental_period"
                required
                defaultValue={initialRentalPeriod}
                className="hub-form-control"
              >
                <option value="" disabled>
                  Choose a rental period
                </option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </label>
            <label
              className="grid gap-2 text-sm font-medium text-foreground"
              htmlFor="enquiry-offer"
            >
              Services you offer
              <input
                id="enquiry-offer"
                name="service_category"
                maxLength={180}
                placeholder="For example, braiding and styling"
                className="hub-form-control"
              />
            </label>
          </div>
          <label
            className="grid gap-2 text-sm font-medium text-foreground"
            htmlFor="enquiry-experience"
          >
            Experience and background
            <textarea
              id="enquiry-experience"
              name="experience"
              rows={3}
              maxLength={1200}
              className="hub-form-control min-h-24 resize-y py-3"
            />
          </label>
        </>
      ) : null}

      {showTraining ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <label
            className="grid gap-2 text-sm font-medium text-foreground"
            htmlFor="enquiry-training"
          >
            Training topic
            <input
              id="enquiry-training"
              name="service_category"
              maxLength={180}
              placeholder="What would you like to learn?"
              className="hub-form-control"
            />
          </label>
          <label
            className="grid gap-2 text-sm font-medium text-foreground"
            htmlFor="enquiry-training-date"
          >
            Preferred date or period
            <input
              id="enquiry-training-date"
              name="preferred_date"
              type="date"
              className="hub-form-control"
            />
          </label>
        </div>
      ) : null}

      {showPartnership ? (
        <label
          className="grid gap-2 text-sm font-medium text-foreground"
          htmlFor="enquiry-organisation"
        >
          Organisation or business name
          <input
            id="enquiry-organisation"
            name="organisation_name"
            required
            maxLength={180}
            autoComplete="organization"
            className="hub-form-control"
          />
        </label>
      ) : null}

      <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="enquiry-message">
        Message
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={3000}
          className="hub-form-control min-h-32 resize-y py-3"
          placeholder="Tell us what you need, what you are interested in and any useful details."
        />
      </label>

      <div aria-hidden="true" className="absolute -left-[10000px] top-auto size-px overflow-hidden">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
        <input
          type="checkbox"
          name="privacy_acknowledged"
          required
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        <span>
          I acknowledge that the Hub will use the details I provide to respond to this enquiry.
        </span>
      </label>

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}
      {success ? (
        <p
          role="status"
          className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm text-foreground"
        >
          {success}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-muted-foreground">
          An enquiry is not a confirmed appointment or workstation reservation. The Hub will confirm
          availability and next steps with you.
        </p>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Sending enquiry…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
