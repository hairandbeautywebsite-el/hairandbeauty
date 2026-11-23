import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  homeHead,
  hubContact,
  hubPages,
  pageHead,
  workstationCapacity,
  workstationPrices,
} from "@/lib/hub-content";

describe("public page content", () => {
  it("defines all eleven supporting pages with unique page metadata", () => {
    expect(Object.keys(hubPages)).toHaveLength(11);

    const titles = Object.values(hubPages).map((page) => page.metaTitle);
    expect(new Set(titles).size).toBe(titles.length);

    for (const page of Object.values(hubPages)) {
      expect(page.metaTitle.length).toBeGreaterThan(20);
      expect(page.description.length).toBeGreaterThan(80);
      expect(page.title.length).toBeGreaterThan(10);
    }

    expect(homeHead().meta).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ title: expect.stringContaining("Hair & Beauty Creative Hub") }),
        expect.objectContaining({ name: "description" }),
      ]),
    );
  });

  it("has a file-based route for every public page and a legacy branding redirect", () => {
    const routeFiles = [
      "index.tsx",
      "about.tsx",
      "services.tsx",
      "workstations.tsx",
      "training.tsx",
      "business-support.tsx",
      "branding.tsx",
      "mentorship.tsx",
      "partnerships.tsx",
      "health-safety.tsx",
      "faq.tsx",
      "contact.tsx",
    ];

    for (const file of routeFiles) {
      const source = readFileSync(resolve(process.cwd(), "src/routes", file), "utf8");
      expect(source, file).toContain("createFileRoute(");
    }

    const legacySource = readFileSync(
      resolve(process.cwd(), "src/routes/creative-studio.tsx"),
      "utf8",
    );
    expect(legacySource).toContain('redirect({ to: "/branding" })');
  });

  it("keeps the approved workstation capacity and prices", () => {
    expect(workstationCapacity).toBe(15);
    expect(workstationPrices.map(({ period, price }) => [period, price])).toEqual([
      ["Daily", 250],
      ["Weekly", 1200],
      ["Monthly", 4500],
    ]);
  });

  it("covers the complete hair and beauty service offer", () => {
    const services = hubPages.services;
    const serviceCopy =
      services.items?.map((item) => item.title + " " + item.description).join(" ") ?? "";

    for (const phrase of [
      "Braids",
      "twists",
      "cornrows",
      "washing",
      "treatments",
      "Colouring",
      "relaxing",
      "Dreadlock",
      "unplaiting",
      "Bridal",
      "graduations",
      "matric balls",
      "engagements",
      "Nails",
      "make-up",
    ]) {
      expect(serviceCopy.toLowerCase()).toContain(phrase.toLowerCase());
    }

    expect(services.sectionText).toContain("independent");
    expect(services.sectionText).toContain("confirms");
  });

  it("states the current QCTO accreditation status clearly", () => {
    const notice = hubPages.training.notice;
    expect(notice?.body).toContain("pursuing QCTO accreditation");
    expect(notice?.body).toContain("has not yet been obtained");
    expect(notice?.body).toContain("verify");
  });

  it("qualifies funding, mentorship and health-and-safety claims", () => {
    expect(hubPages.businessSupport.notice?.body).toContain(
      "does not promise or guarantee funding",
    );
    expect(hubPages.mentorship.notice?.body).toContain("depend on partner arrangements");
    const safetyCopy =
      hubPages.healthSafety.items?.map((item) => item.title + " " + item.description).join(" ") ??
      "";
    expect(safetyCopy).toContain("hazard assessments");
    expect(safetyCopy).toContain("Fire extinguishers");
    expect(safetyCopy).toContain("exit signage");
    expect(safetyCopy).toContain("OHS guidance");
    expect(safetyCopy).toContain("installation");
  });

  it("answers the six required customer and practitioner questions", () => {
    const faqs = hubPages.faq.faqs ?? [];
    expect(faqs).toHaveLength(6);

    const faqCopy = faqs
      .map((item) => item.question + " " + item.answer)
      .join(" ")
      .toLowerCase();
    for (const phrase of [
      "one day",
      "registered business",
      "own business name",
      "qcto-accredited",
      "funding",
      "preferred date",
      "confirmed appointment",
    ]) {
      expect(faqCopy).toContain(phrase);
    }
  });

  it("uses the confirmed Hub contact details and opening hours", () => {
    expect(hubContact.operator).toBe("Ngebe Holdings (Pty) Ltd");
    expect(hubContact.email).toBe("info@cseh.co.za");
    expect(hubContact.phone).toBe("082 547 6265");
    expect(hubContact.whatsapp).toBe("067 787 2568");
    expect(hubContact.address).toContain("66 Belgravia Crescent");
    expect(hubContact.hours).toBe("08:00–18:00");
    expect(hubContact.hoursNote).toContain("Closed Sundays");
    expect(hubContact.mapHref).toContain("google.com/maps");
  });

  it("generates page-specific metadata", () => {
    const result = pageHead("creativeStudio");
    expect(result.meta).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          property: "og:title",
          content: hubPages.creativeStudio.metaTitle,
        }),
        expect.objectContaining({ name: "robots", content: "index,follow" }),
      ]),
    );
  });
});
