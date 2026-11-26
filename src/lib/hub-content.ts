export type PageKey =
  | "about"
  | "services"
  | "workstations"
  | "training"
  | "businessSupport"
  | "creativeStudio"
  | "mentorship"
  | "partnerships"
  | "healthSafety"
  | "faq"
  | "contact";

export type HubItem = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

export type HubPageContent = {
  navLabel: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  sectionTitle: string;
  sectionText: string;
  image?: string;
  imageAlt?: string;
  model?: string;
  modelAlt?: string;
  layout: "editorial" | "gallery" | "grid" | "pricing" | "list" | "faq" | "contact";
  items?: HubItem[];
  faqs?: { question: string; answer: string }[];
  notice?: { title: string; body: string };
  ctaLabel?: string;
  ctaText?: string;
};

export const hubContact = {
  businessName: "Hair & Beauty Creative Hub",
  operator: "Ngebe Holdings (Pty) Ltd",
  email: "info@cseh.co.za",
  phone: "082 547 6265",
  phoneHref: "tel:+27825476265",
  whatsapp: "067 787 2568",
  whatsappHref: "https://wa.me/27677872568",
  address: "66 Belgravia Crescent, Belgravia, East London (KuGompo), Eastern Cape, South Africa",
  addressLines: [
    "66 Belgravia Crescent",
    "Belgravia, East London (KuGompo)",
    "Eastern Cape, South Africa",
  ],
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=66%20Belgravia%20Crescent%2C%20Belgravia%2C%20East%20London%2C%20Eastern%20Cape%2C%20South%20Africa",
  hours: "08:00–18:00",
  hoursNote: "Monday to Saturday · Closed Sundays",
} as const;

export const workstationCapacity = 15;

export const workstationPrices = [
  { period: "Daily", price: 250, note: "A flexible day in a professional salon environment." },
  { period: "Weekly", price: 1200, note: "A full week to serve clients and build momentum." },
  { period: "Monthly", price: 4500, note: "A consistent base for your independent business." },
] as const;

export const hubPages: Record<PageKey, HubPageContent> = {
  about: {
    navLabel: "About",
    eyebrow: "About the Hub",
    title: "A shared space for independent talent.",
    metaTitle: "About the Hub | Hair & Beauty Creative Hub, East London",
    description:
      "Learn how Hair & Beauty Creative Hub brings shared salon facilities, practical training and business-development support together in Belgravia, East London.",
    sectionTitle: "Beauty skill deserves room to grow.",
    sectionText:
      "Hair & Beauty Creative Hub is a shared salon and business-development space operated by Ngebe Holdings (Pty) Ltd. It responds to a familiar challenge for independent beauty professionals: good technical skill is only one part of building a sustainable business. Access to suitable workspace, equipment, business guidance, networks and customers can be just as important. The Hub brings these areas together in one place so practitioners can focus on their craft while exploring the next step in their business.",
    image: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png",
    imageAlt: "Hair & Beauty Purple Gold Collection",
    layout: "editorial",
    items: [
      {
        title: "Practical learning",
        description:
          "Workshops and shared knowledge that help practitioners strengthen techniques, client care and day-to-day professional practice.",
      },
      {
        title: "Shared facilities",
        description:
          "A salon environment with styling stations, mirrors, wash facilities and shared equipment for independent practitioners.",
      },
      {
        title: "Business foundations",
        description:
          "Guidance on registration, compliance, pricing, record-keeping, business profiles and planning.",
      },
      {
        title: "Mentorship and networks",
        description:
          "Connections, peer learning and opportunities to engage with people across the wider creative and beauty industries.",
      },
      {
        title: "Branding and market access",
        description:
          "Support to present a business clearly, promote its work and explore relevant partnerships and markets.",
      },
      {
        title: "Health and safety",
        description:
          "Practical guidance on hygiene, workplace hazards, emergency readiness and safer salon routines.",
      },
    ],
    ctaLabel: "Explore ways to work with the Hub",
    ctaText:
      "Whether you are an independent practitioner, a learner or a potential partner, start with a conversation about your goals.",
  },
  services: {
    navLabel: "Services",
    eyebrow: "Hair and beauty services",
    title: "Find the right professional for your moment.",
    metaTitle: "Find a Hair & Beauty Professional | Hair & Beauty Creative Hub, East London",
    description:
      "Explore hair styling, braids, loc care, hair treatments, nails, make-up and occasion styling through independent practitioners connected with the Hub in East London.",
    sectionTitle: "Care, craft and personal style.",
    sectionText:
      "The Hub helps customers connect with suitable independent hair and beauty practitioners who work from the shared salon. Practitioners operate independently; the Hub does not represent every practitioner as an employee or claim to perform every service itself. Tell us what you need and your preferred date so we can help direct your enquiry. The practitioner will confirm their availability, service details and price.",
    image: "/Luxury%20Purple%20and%20Gold%20Lipstick%20Duo-3.png",
    imageAlt: "Luxury purple and gold lipstick duo",
    layout: "gallery",
    items: [
      {
        title: "Braids and protective styling",
        description:
          "Braids, twists, cornrows and other protective styles, with a consultation about the look and care routine you want.",
        image: "/images/braiding-session.webp",
        imageAlt: "Close view of a braiding session",
      },
      {
        title: "Styling, washing and treatments",
        description:
          "Hair styling, washing, treatments and everyday hair-care services, based on your hair needs and the practitioner's offering.",
        image: "/images/hub-hero.webp",
        imageAlt: "Hair professional working with a client",
      },
      {
        title: "Colouring and relaxing",
        description:
          "Colour and relaxing services, with consultation about hair condition, desired results and appropriate aftercare.",
        image: "/Luxurious%20Modern%20Salon%20Showcase-5.png",
        imageAlt: "Professional salon workspace",
      },
      {
        title: "Locs and maintenance",
        description:
          "Dreadlock styling and maintenance, plus undoing or unplaiting services where a practitioner offers them.",
        image: "/images/hub-hero.webp",
        imageAlt: "Hair styling in progress",
      },
      {
        title: "Nails and make-up",
        description:
          "Nail services and make-up for everyday wear, celebrations, photographs and special occasions.",
        image: "/images/nail-artistry.webp",
        imageAlt: "Nail professional working on a client's nails",
      },
      {
        title: "Bridal and occasion styling",
        description:
          "Hairstyles for bridal events, graduations, matric balls, engagements and other important occasions.",
        image: "/images/training-workshop.webp",
        imageAlt: "Beauty professionals preparing a client",
      },
    ],
    ctaLabel: "Enquire about a service",
    ctaText:
      "Share the service you have in mind, your preferred date and the best way to reach you. An enquiry is not a confirmed appointment.",
  },
  workstations: {
    navLabel: "Workstations",
    eyebrow: "Workstation rental",
    title: "Run your own brand in a professional salon environment.",
    metaTitle: "Salon Workstation Rental & Prices | Hair & Beauty Creative Hub, East London",
    description:
      "Explore daily, weekly and monthly salon workstation rental at Hair & Beauty Creative Hub in Belgravia, East London. Capacity: 15 workstations.",
    sectionTitle: "A professional base for your independent business.",
    sectionText:
      "The Hub has capacity for 15 workstations. Rent a place to serve your clients in a managed shared-salon environment while continuing to operate under your own business name. Rental is subject to availability and a workstation agreement; submitting an enquiry does not reserve or allocate a station.",
    image: "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png",
    imageAlt: "Elegant pink and gold makeup set",
    model: "/lipstick.glb",
    modelAlt: "A rotating 3D lipstick product model",
    layout: "pricing",
    items: [
      {
        title: "Styling stations and mirrors",
        description: "A dedicated salon workstation with a mirror and styling area.",
      },
      {
        title: "Shared wash facilities",
        description:
          "Access to shared wash facilities and salon equipment, subject to the workstation agreement.",
      },
      {
        title: "Managed shared environment",
        description:
          "A professional setting supported by shared expectations for cleanliness, customer care, safety and conduct.",
      },
      {
        title: "Connection and collaboration",
        description:
          "Work alongside other independent practitioners and explore opportunities to learn and collaborate.",
      },
      {
        title: "Business-development support",
        description:
          "Access selected training and business-support opportunities offered by the Hub.",
      },
      {
        title: "Your own business identity",
        description:
          "Continue building your own brand and serving clients under your independent business name.",
      },
    ],
    ctaLabel: "Ask about workstation rental",
    ctaText:
      "Tell us which rental period you are considering, what services you offer and a little about your experience. We will respond about availability and next steps.",
  },
  training: {
    navLabel: "Training",
    eyebrow: "Training and skills development",
    title: "Learn practical skills in the beauty industry",
    metaTitle: "Beauty Industry Training | Hair & Beauty Creative Hub, East London",
    description:
      "Explore practical hair and beauty skills, professional salon practice and business learning at Hair & Beauty Creative Hub in East London.",
    sectionTitle: "Practical skills for your next step",
    sectionText:
      "Explore practical learning across hair care, safe salon practice, client service, salon operations, business skills and compliance awareness.",
    image: "/Luxurious%20Modern%20Hair%20Salon%20Interior-2.png",
    imageAlt: "Warm, contemporary luxury hair salon interior",
    layout: "grid",
    items: [
      {
        title: "Hair preparation and care",
        description: "Learn the foundations of hair preparation, relaxing, styling and cutting techniques, alongside hair and scalp care. Explore how to assess hair needs, prepare clients and select an appropriate care routine.",
        image: "/images/braiding-session.webp",
        imageAlt: "A hair professional working on a client's hair",
      },
      {
        title: "Hygiene and safe practice",
        description: "Build consistent salon hygiene habits through tool cleaning, sanitation routines, product handling and safe service practices. Understand how good preparation protects both clients and practitioners.",
        image: "/images/shared-salon.webp",
        imageAlt: "A contemporary luxury salon interior",
      },
      {
        title: "Client service",
        description: "Develop consultation and communication skills, strengthen customer care and learn how to build professional client relationships. Practice listening to client needs and setting clear service expectations.",
        image: "/images/training-workshop.webp",
        imageAlt: "A practical beauty training session",
      },
      {
        title: "Salon operations",
        description: "Explore the day-to-day running of a salon, including workflow, organisation, appointment planning and record-keeping. Learn how clear processes support a reliable client experience.",
        image: "/images/hub-hero.webp",
        imageAlt: "A beauty professional at work",
      },
      {
        title: "Pricing and business skills",
        description: "Understand the basics of pricing services, identifying costs, managing business finances and planning for growth. Connect practical business decisions with the value of your time and skills.",
        image: "/images/nail-artistry.webp",
        imageAlt: "Beauty service detail in a salon",
      },
      {
        title: "Compliance awareness",
        description: "Build awareness of common business responsibilities and why it is important to check current legal, regulatory and professional requirements before offering services.",
        image: "/images/shared-salon.webp",
        imageAlt: "A clean professional salon workspace",
      },
    ],
  },
  businessSupport: {
    navLabel: "Business support",
    eyebrow: "Business development",
    title: "Build the business behind your craft.",
    metaTitle: "Beauty Business Support | Hair & Beauty Creative Hub, East London",
    description:
      "Explore practical business-development guidance for beauty professionals, including registration, pricing, planning, marketing and funding readiness.",
    sectionTitle: "Practical guidance for the next business step.",
    sectionText:
      "Business support is shaped around the needs of each practitioner. The Hub can provide guidance and help people understand where to seek further assistance; it does not replace professional legal, tax, accounting or regulatory advice.",
    image: "/IMG-20261123-WA3158.jpg",
    imageAlt: "Beauty business support",
    layout: "grid",
    items: [
      {
        title: "Business registration guidance",
        description:
          "Understand common business-registration steps and where to find the relevant official information.",
      },
      {
        title: "Planning and business profiles",
        description:
          "Develop a business profile, outline goals and prepare a practical business plan.",
      },
      {
        title: "Pricing and basic finances",
        description:
          "Work through service pricing, cost awareness, basic financial management and record-keeping.",
      },
      {
        title: "Marketing and promotion",
        description: "Clarify your offer and explore practical ways to communicate with customers.",
      },
      {
        title: "Compliance and salon practice",
        description:
          "Build awareness of relevant operating responsibilities, hygiene and workplace safety.",
      },
      {
        title: "Funding readiness",
        description:
          "Organise business information and supporting documents that may be requested by funders or partners.",
      },
    ],
    notice: {
      title: "No funding or contract guarantee",
      body: "The Hub does not provide funding and does not promise or guarantee funding, grants, contracts or a successful application outcome. Funding and commercial opportunities remain subject to the relevant organisation's criteria and decisions.",
    },
    ctaLabel: "Discuss business support",
    ctaText:
      "Describe where your business is now and what you want to work towards. Support can then be discussed in relation to your needs.",
  },
  creativeStudio: {
    navLabel: "Branding",
    eyebrow: "Branding and creative support",
    title: "Make your business easier to recognise and remember.",
    metaTitle: "Branding & Content Support | Hair & Beauty Creative Hub, East London",
    description:
      "Explore brand positioning, business profiles, promotional content and social-media planning for independent hair and beauty businesses.",
    sectionTitle: "Present your work with clarity and purpose.",
    sectionText:
      "A clear brand helps customers understand what you offer and what makes your work distinct. The Hub can help practitioners shape their positioning, present their services and plan more consistent communications. The scope of each project is agreed before work begins.",
    image: "/IMG-20261123-WA4698.jpg",
    imageAlt: "Branding and content",
    layout: "grid",
    items: [
      {
        title: "Brand positioning",
        description:
          "Clarify your audience, services, values and the qualities that distinguish your business.",
      },
      {
        title: "Business profiles",
        description:
          "Prepare a concise business profile that introduces your work, experience and offer.",
      },
      {
        title: "Promotional content",
        description:
          "Plan and create suitable promotional copy and content around your services and work.",
      },
      {
        title: "Social-media planning",
        description:
          "Build a realistic content plan and a consistent way to communicate with customers.",
      },
      {
        title: "Social-media management",
        description:
          "Discuss ongoing planning and management support where the scope and capacity are agreed.",
      },
      {
        title: "Creative collaborations",
        description:
          "Explore connections with product brands, photographers, fashion professionals and event organisers.",
      },
    ],
    ctaLabel: "Discuss branding and content",
    ctaText:
      "Share what you want your business to communicate and the kind of support you are considering.",
  },
  mentorship: {
    navLabel: "Mentorship",
    eyebrow: "Mentorship and market access",
    title: "Turn experience and connections into new possibilities.",
    metaTitle: "Mentorship & Market Access | Hair & Beauty Creative Hub, East London",
    description:
      "Explore mentorship, exhibitions, pop-up markets, demonstrations, industry discussions and creative-industry connections through the Hub.",
    sectionTitle: "Learn, participate and build useful connections.",
    sectionText:
      "The Hub aims to connect practitioners with people, spaces and experiences that can support professional development. Depending on partner arrangements, this may include mentorship, exhibitions, pop-up markets, product demonstrations, industry discussions, event styling and referrals to suitable employment or workplace-experience opportunities.",
    image: "/IMG-20261123-WA6292.jpg",
    imageAlt: "Mentorship and market access",
    layout: "grid",
    items: [
      {
        title: "Mentorship and peer learning",
        description: "Learn from experienced practitioners and exchange knowledge with peers.",
      },
      {
        title: "Exhibitions and pop-up markets",
        description: "Explore opportunities to showcase services and products to new audiences.",
      },
      {
        title: "Product demonstrations",
        description:
          "Take part in demonstrations and learning sessions where partners make them available.",
      },
      {
        title: "Industry discussions",
        description:
          "Connect with people working across beauty, fashion, photography, theatre and entertainment.",
      },
      {
        title: "Event styling",
        description: "Explore suitable event-styling opportunities and collaborative briefs.",
      },
      {
        title: "Workplace exposure and referrals",
        description:
          "Where appropriate, receive referrals to relevant employment or workplace-experience opportunities.",
      },
    ],
    notice: {
      title: "Opportunities depend on availability",
      body: "Mentorship placements, exhibitions, markets, referrals and other opportunities depend on partner arrangements, selection criteria and availability. An enquiry does not guarantee a placement, job or market opportunity.",
    },
    ctaLabel: "Ask about mentorship",
    ctaText:
      "Tell us about your experience, interests and the type of opportunity you want to explore.",
  },
  partnerships: {
    navLabel: "Partnerships",
    eyebrow: "Work with the Hub",
    title: "Create more room for beauty talent to thrive.",
    metaTitle: "Partnerships | Hair & Beauty Creative Hub, East London",
    description:
      "Explore partnerships with training institutions, beauty brands, businesses and development organisations to support skills and enterprise in the beauty sector.",
    sectionTitle: "Bring expertise, resources and opportunity together.",
    sectionText:
      "The Hub welcomes conversations with training institutions, beauty-product brands, businesses, development agencies and relevant organisations or individuals. Partnership ideas can be shaped around practical learning, enterprise development and access to wider networks.",
    image: "/IMG-20261123-WA8662.jpg",
    imageAlt: "Hub partnerships",
    layout: "grid",
    items: [
      {
        title: "Training institutions",
        description:
          "Explore practical learning, demonstrations, workplace exposure and skills-development collaborations.",
      },
      {
        title: "Beauty product brands",
        description:
          "Discuss product demonstrations, professional education, samples and appropriate brand engagement.",
      },
      {
        title: "Businesses and suppliers",
        description:
          "Explore equipment, services, events and other practical ways to support the Hub and its practitioners.",
      },
      {
        title: "Development agencies",
        description:
          "Discuss enterprise-development initiatives, mentorship and support for emerging businesses.",
      },
      {
        title: "Creative-industry partners",
        description:
          "Connect with photographers, fashion professionals, event organisers and other creative collaborators.",
      },
      {
        title: "Market-access partners",
        description:
          "Explore exhibitions, pop-up markets, referrals and other ways to introduce practitioners to customers.",
      },
    ],
    ctaLabel: "Start a partnership conversation",
    ctaText:
      "Introduce your organisation, outline the opportunity you have in mind and tell us how you would like to collaborate.",
  },
  healthSafety: {
    navLabel: "Health & safety",
    eyebrow: "Workplace health and safety",
    title: "Make safe practice part of the professional standard.",
    metaTitle: "Salon Health & Safety Support | Hair & Beauty Creative Hub, East London",
    description:
      "Explore salon health and safety support, including hazard assessments, hygiene guidance, emergency signage, safety equipment and practical documentation.",
    sectionTitle: "Practical support for safer workplaces.",
    sectionText:
      "The Hub offers health and safety support for salon and beauty-work environments. The scope may include identifying common workplace risks, improving hygiene routines, preparing practical checklists and sourcing suitable safety equipment. Requirements differ by workplace and activity; specific legal duties should be confirmed with an appropriately qualified adviser or relevant authority.",
    image: "/images/shared-salon.webp",
    imageAlt: "Clean and organised salon workstations",
    layout: "list",
    items: [
      {
        title: "Workplace hazard assessments",
        description:
          "Identify common hazards in salon work areas and discuss practical risk-reduction measures.",
      },
      {
        title: "Hygiene and sanitation guidance",
        description: "Develop cleaning, disinfection, tool-handling and shared-workspace routines.",
      },
      {
        title: "Fire extinguishers and safety equipment",
        description:
          "Discuss suitable fire extinguishers and other safety equipment for the workplace.",
      },
      {
        title: "Emergency and exit signage",
        description:
          "Support the identification and placement of appropriate fire, emergency and exit signage.",
      },
      {
        title: "OHS guidance and documentation",
        description:
          "Prepare practical safety documents, checklists and workplace guidance for review.",
      },
      {
        title: "Equipment supply and installation",
        description:
          "Enquire about sourcing and installation of suitable safety equipment, subject to assessment and availability.",
      },
    ],
    ctaLabel: "Enquire about health and safety",
    ctaText:
      "Describe the type of workplace and the support or equipment you are looking for so that the scope can be discussed.",
  },
  faq: {
    navLabel: "FAQs",
    eyebrow: "Frequently asked questions",
    title: "The details, made clearer.",
    metaTitle: "Frequently Asked Questions | Hair & Beauty Creative Hub, East London",
    description:
      "Answers about salon workstation rental, independent practitioners, business registration, training accreditation, funding support and service enquiries.",
    sectionTitle: "Before you get started.",
    sectionText:
      "These answers explain the Hub's current offer. Availability, individual service details and the scope of support are confirmed through an enquiry.",
    layout: "faq",
    faqs: [
      {
        question: "Can I rent a workstation for just one day?",
        answer:
          "Yes. A daily rental option is listed at R250. Weekly rental is R1,200 and monthly rental is R4,500. All rental is subject to availability and a workstation agreement; an enquiry does not reserve a station or take payment.",
      },
      {
        question: "Do I need a registered business to enquire about a workstation?",
        answer:
          "You can enquire even if you are still working through your business setup. Practitioners using the Hub operate independently under their own business names. The Hub can offer business-registration guidance, but you remain responsible for confirming and meeting the requirements that apply to your business and services.",
      },
      {
        question: "Can I operate under my own business name?",
        answer:
          "Yes. The workstation model is intended for independent practitioners to continue building and operating their own brands. Rental is subject to the workstation agreement and shared standards for cleanliness, customer care, safety and professional conduct.",
      },
      {
        question: "Are the Hub's courses QCTO-accredited?",
        answer:
          "Ngebe Holdings is pursuing QCTO accreditation; it has not yet been obtained. Workshops and masterclasses should not be assumed to be accredited qualifications. Before enrolling in a formal programme, ask for the named provider and verify the provider's current accreditation and the status of that specific programme.",
      },
      {
        question: "Does the Hub provide funding for my business?",
        answer:
          "The Hub can discuss business planning and funding-readiness support, such as organising business information and supporting documents. It does not promise or guarantee funding, grants, contracts or a successful application. Any funding decision is made by the relevant funder.",
      },
      {
        question: "How do I enquire about a hair or beauty service?",
        answer:
          "Tell us which service you need, your preferred date and how to contact you. The Hub can help connect you with a suitable independent practitioner. That practitioner confirms the service, price and availability. Your enquiry is not a confirmed appointment.",
      },
    ],
  },
  contact: {
    navLabel: "Contact",
    eyebrow: "Contact the Hub",
    title: "Tell us what you would like to make happen.",
    metaTitle: "Contact | Hair & Beauty Creative Hub, Belgravia, East London",
    description:
      "Contact Hair & Beauty Creative Hub, operated by Ngebe Holdings (Pty) Ltd, at 66 Belgravia Crescent, Belgravia, East London (KuGompo).",
    sectionTitle: "Start with a conversation.",
    sectionText:
      "Contact the Hub about hair and beauty services, workstation rental, training, business development, branding, mentorship, health and safety or a potential partnership.",
    image: "/images/hub-hero.webp",
    imageAlt: "Nail artistry at the Hub",
    layout: "contact",
    ctaLabel: "Contact the Hub",
    ctaText: "The Hub is open Monday to Saturday, 08:00–18:00, and closed on Sundays.",
  },
};

export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: hubContact.operator },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: hubContact.businessName },
      { property: "og:locale", content: "en_ZA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  };
}

export function pageHead(pageKey: PageKey) {
  const page = hubPages[pageKey];
  return pageMeta(page.metaTitle, page.description);
}

export function homeHead() {
  return pageMeta(
    "Hair & Beauty Creative Hub | Work, Learn & Grow in East London",
    "A shared salon and business-development hub in Belgravia, East London. Find hair and beauty services, rent a workstation, build skills and grow your beauty business.",
  );
}
