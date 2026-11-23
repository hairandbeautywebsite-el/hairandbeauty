import {
  hubContact,
  hubPages,
  workstationCapacity,
  workstationPrices,
} from "@/lib/hub-content";
import type { HubSettings } from "@/lib/enquiry-schema";

export const defaultHubSettings: HubSettings = {
  contact: {
    businessName: hubContact.businessName,
    operator: hubContact.operator,
    email: hubContact.email,
    phone: hubContact.phone,
    whatsapp: hubContact.whatsapp,
    address: hubContact.address,
    hours: hubContact.hours,
    hoursNote: hubContact.hoursNote,
    mapHref: hubContact.mapHref,
  },
  workstations: {
    capacity: workstationCapacity,
    prices: workstationPrices.map((option) => ({
      period: option.period as "Daily" | "Weekly" | "Monthly",
      price: option.price,
    })),
  },
  faqs: (hubPages.faq.faqs ?? []).map((item) => ({
    question: item.question,
    answer: item.answer,
  })),
};

export function contactLinks(settings: HubSettings) {
  const phone = settings.contact.phone.replace(/[^\d+]/g, "");
  const whatsappDigits = settings.contact.whatsapp.replace(/\D/g, "");
  const whatsappInternational = whatsappDigits.startsWith("0")
    ? "27" + whatsappDigits.slice(1)
    : whatsappDigits;

  return {
    ...settings.contact,
    phoneHref: "tel:" + phone,
    whatsappHref: "https://wa.me/" + whatsappInternational,
  };
}
