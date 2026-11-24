import { createFileRoute } from "@tanstack/react-router";

const features = [
  {
    title: "Home page",
    description:
      "Introduces the Hub, its shared-salon model and the primary paths to services, workstations, training and business support.",
    status: "incomplete",
  },
  {
    title: "About the Hub",
    description:
      "Explains Ngebe Holdings (Pty) Ltd, the Hub's purpose and its workspace, learning, business-development and industry-support focus areas.",
    status: "incomplete",
  },
  {
    title: "Hair and beauty services",
    description:
      "Presents hair styling, braids, twists, cornrows, treatments, colouring, relaxing, loc care, nails, make-up and occasion styling, with an enquiry path.",
    status: "incomplete",
  },
  {
    title: "Workstation rental",
    description:
      "Displays the 15-workstation capacity, shared facilities, professional standards and daily (R250), weekly (R1,200) and monthly (R4,500) rates.",
    status: "incomplete",
  },
  {
    title: "Workstation enquiry",
    description:
      "Collects the applicant's services, experience and preferred rental period, and explains that availability and the agreement are confirmed separately.",
    status: "incomplete",
  },
  {
    title: "Training and skills development",
    description:
      "Describes workshops, masterclasses and learning topics covering hair care, styling, hygiene, client service, salon operations and business skills.",
    status: "incomplete",
  },
  {
    title: "QCTO accreditation disclosure",
    description:
      "States that QCTO accreditation is being pursued, distinguishes workshops from accredited qualifications and directs visitors to verify programme status.",
    status: "incomplete",
  },
  {
    title: "Business support",
    description:
      "Covers business registration guidance, planning, profiles, pricing, basic finances, marketing, compliance and funding readiness without promising funding.",
    status: "incomplete",
  },
  {
    title: "Branding and content creation",
    description:
      "Presents brand positioning, business profiles, promotional content, social-media planning and management, and creative collaborations.",
    status: "incomplete",
  },
  {
    title: "Mentorship, placements and market access",
    description:
      "Explains mentorship, peer learning, exhibitions, pop-up markets, demonstrations, industry discussions, event styling and workplace referrals.",
    status: "incomplete",
  },
  {
    title: "Partner with us",
    description:
      "Identifies training institutions, product brands, businesses and development agencies, and provides a partnership enquiry path.",
    status: "incomplete",
  },
  {
    title: "Health and safety compliance",
    description:
      "Presents hazard assessments, hygiene guidance, fire and safety equipment, emergency signage, OHS guidance and documentation support.",
    status: "incomplete",
  },
  {
    title: "Frequently asked questions",
    description:
      "Answers the six specified questions about workstation rental, business registration, independent brands, accreditation, funding and service enquiries.",
    status: "incomplete",
  },
  {
    title: "Contact information",
    description:
      "Displays the Hub's address, telephone, WhatsApp, email, map link and Monday-to-Saturday operating hours.",
    status: "incomplete",
  },
  {
    title: "Site navigation and shared layout",
    description:
      "Provides navigation to all defined sections, consistent page layouts, footer links and quick call, WhatsApp and email actions.",
    status: "incomplete",
  },
  {
    title: "Enquiry journeys",
    description:
      "Supports customer service, workstation, training and partnership enquiries, with clear follow-up expectations and no false booking confirmation.",
    status: "incomplete",
  },
  {
    title: "Enquiry handling",
    description:
      "Validates submissions, records enquiries through the server workflow and applies privacy acknowledgement, anti-spam and duplicate-submission safeguards.",
    status: "incomplete",
  },
] as const;

const completedCount = features.filter((feature) => feature.status === "complete").length;
const progress = Math.round((completedCount / features.length) * 100);

export const Route = createFileRoute("/prod-readiness")({
  head: () => ({
    meta: [
      { title: "Production Readiness | Hair & Beauty Creative Hub" },
      {
        name: "description",
        content: "Implementation checklist for the Hair & Beauty Creative Hub website.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: ProductionReadinessPage,
});

function ProductionReadinessPage() {
  return (
    <main className="min-h-screen bg-[#f8f6fb] px-4 py-10 text-slate-900 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fuchsia-700">
            Hair &amp; Beauty Creative Hub
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Website Production Readiness
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Feature coverage against the committed README technical specification.
          </p>
        </header>

        <section
          aria-label="Implementation progress"
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-3 flex items-end justify-between gap-4">
            <span className="text-sm font-medium text-slate-700">Implementation progress</span>
            <span className="font-display text-3xl font-semibold tabular-nums text-fuchsia-800">
              {progress}%
            </span>
          </div>
          <div
            className="h-3 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Feature implementation progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-fuchsia-700 transition-[width]"
              style={{ width: progress + "%" }}
            />
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {completedCount} of {features.length} specification features implemented
          </p>
        </section>

        <section aria-labelledby="feature-checklist-title">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="feature-checklist-title" className="text-lg font-semibold">
              Feature checklist
            </h2>
            <span className="text-xs text-slate-500">{features.length} items</span>
          </div>

          <ul className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {features.map((feature, index) => {
              const complete = feature.status === "complete";
              return (
                <li
                  key={feature.title}
                  className={`flex gap-3 px-4 py-4 sm:gap-4 sm:px-5 ${index ? "border-t border-slate-100" : ""}`}
                >
                  <input
                    aria-label={feature.title + (complete ? " completed" : " incomplete")}
                    type="checkbox"
                    checked={complete}
                    readOnly
                    className="mt-1 size-4 shrink-0 accent-fuchsia-700"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <h3 className={`text-sm font-semibold ${complete ? "text-slate-500 line-through" : "text-slate-900"}`}>
                        {feature.title}
                      </h3>
                      <span
                        className={`text-xs font-semibold ${complete ? "text-emerald-700" : "text-rose-700"}`}
                      >
                        {complete ? "Completed" : "Incomplete"}
                      </span>
                    </div>
                    <p className={`mt-1 text-sm leading-6 ${complete ? "text-slate-400 line-through" : "text-slate-600"}`}>
                      {feature.description} {complete ? "✅" : "❌"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          This checklist tracks the features defined in README.md. Automated appointment booking,
          payments, customer accounts, practitioner portals and workstation inventory management
          are outside that specification's scope.
        </p>
      </div>
    </main>
  );
}
