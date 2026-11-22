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
  layout: "editorial" | "gallery" | "grid" | "pricing" | "list" | "faq" | "contact";
  items?: HubItem[];
  faqs?: { question: string; answer: string }[];
};

export const workstationCapacity = 15;

export const workstationPrices = [
  { period: "Daily", price: 250, note: "A flexible day in the salon." },
  { period: "Weekly", price: 1200, note: "A full week to serve your clients." },
  { period: "Monthly", price: 4500, note: "A consistent place to build your business." },
] as const;

export const hubPages: Record<PageKey, HubPageContent> = {
  about: {
    navLabel: "About",
    eyebrow: "About the Hub",
    title: "A place to work, learn & grow.",
    metaTitle: "About the Hub | Hair & Beauty Creative Hub",
    description:
      "Meet Hair & Beauty Creative Hub: a welcoming destination for beauty professionals to work, learn, and grow their businesses.",
    sectionTitle: "A shared home for independent talent.",
    sectionText:
      "The Hub brings beauty services, workspaces, practical learning, and business support together under one roof. It is designed for professionals who want to do their best work and keep moving forward.",
    image: "/images/shared-salon.webp",
    imageAlt: "Bright shared salon with professional styling stations",
    layout: "editorial",
    items: [
      { title: "Work", description: "A welcoming place for beauty professionals to serve their clients." },
      { title: "Learn", description: "Practical skills and shared knowledge for the next step in your craft." },
      { title: "Grow", description: "Business guidance, creative support, and room to build your name." },
    ],
  },
  services: {
    navLabel: "Services",
    eyebrow: "Hair & beauty services",
    title: "Care, craft & a little confidence.",
    metaTitle: "Hair & Beauty Services | Hair & Beauty Creative Hub",
    description:
      "Explore hair and beauty services at the Hub, from braids and loc care to nails, make-up, and occasion styling.",
    sectionTitle: "Made for your moment.",
    sectionText:
      "Explore the craft and care offered by independent beauty professionals at the Hub. Enquire to confirm current services and availability.",
    layout: "gallery",
    items: [
      {
        title: "Braids & protective styling",
        description: "Thoughtful, detailed styling for natural and textured hair.",
        image: "/images/braiding-session.webp",
        imageAlt: "Stylist creating neat braids for a client",
      },
      {
        title: "Locs & hair care",
        description: "Styling and care for locs, natural hair, and everyday confidence.",
        image: "/images/hub-hero.webp",
        imageAlt: "Professional stylist working with a client's natural hair",
      },
      {
        title: "Nail artistry",
        description: "A considered finishing touch, from clean classics to expressive colour.",
        image: "/images/nail-artistry.webp",
        imageAlt: "Nail artist working carefully with a client",
      },
      {
        title: "Make-up & special occasions",
        description: "Beauty looks for celebrations, photographs, and meaningful days.",
        image: "/images/training-workshop.webp",
        imageAlt: "Beauty professionals working together in a salon",
      },
    ],
  },
  workstations: {
    navLabel: "Workstations",
    eyebrow: "Rent a workstation",
    title: "Your craft deserves a place to grow.",
    metaTitle: "Workstation Rental & Pricing | Hair & Beauty Creative Hub",
    description:
      "Find a professional salon workstation at Hair & Beauty Creative Hub, with daily, weekly, and monthly rental options.",
    sectionTitle: "A professional space, on your terms.",
    sectionText:
      "Choose a rental period that works for your business. The Hub has capacity for 15 workstations; ask about current availability before you plan your next client day.",
    image: "/images/shared-salon.webp",
    imageAlt: "Shared salon workspace with styling chairs and mirrors",
    layout: "pricing",
  },
  training: {
    navLabel: "Training",
    eyebrow: "Training & skills development",
    title: "Keep learning. Keep creating.",
    metaTitle: "Training & Skills Development | Hair & Beauty Creative Hub",
    description:
      "Discover practical skills development and professional learning opportunities at Hair & Beauty Creative Hub.",
    sectionTitle: "Skills for the work you love.",
    sectionText:
      "Learning at the Hub is rooted in practice, peer exchange, and the details that make a service feel professional from start to finish.",
    image: "/images/training-workshop.webp",
    imageAlt: "Stylist leading a practical hair training workshop",
    layout: "editorial",
    items: [
      { title: "Hair & beauty techniques", description: "Hands-on practice across styling, braiding, and beauty services." },
      { title: "Client care", description: "Build thoughtful consultations, clear communication, and a welcoming experience." },
      { title: "Professional growth", description: "Explore practical ways to strengthen your craft and build confidence." },
    ],
  },
  businessSupport: {
    navLabel: "Business support",
    eyebrow: "Business support",
    title: "Good work, backed by a stronger business.",
    metaTitle: "Business Support | Hair & Beauty Creative Hub",
    description:
      "Explore practical business development support for hair and beauty professionals, from pricing and planning to client experience.",
    sectionTitle: "Make the business side feel clearer.",
    sectionText:
      "The Hub connects creative skill with practical business guidance, helping independent professionals approach the next step with more clarity.",
    layout: "grid",
    items: [
      { title: "Business planning", description: "Shape your goals into practical next steps for your beauty business." },
      { title: "Pricing & budgeting", description: "Build a clearer view of costs, pricing, and sustainable growth." },
      { title: "Client experience", description: "Create a thoughtful, consistent experience from first enquiry to follow-up." },
      { title: "Salon operations", description: "Strengthen the everyday routines that help your business run smoothly." },
    ],
  },
  creativeStudio: {
    navLabel: "Branding & content",
    eyebrow: "Branding & content creation",
    title: "Show the world what makes your work yours.",
    metaTitle: "Branding & Content Creation | Hair & Beauty Creative Hub",
    description:
      "Build a clear beauty-business identity and create considered content that helps your work stand out.",
    sectionTitle: "A more confident way to show up.",
    sectionText:
      "From the first impression to the next post, creative support helps beauty professionals present their work with purpose and consistency.",
    image: "/images/braiding-session.webp",
    imageAlt: "A stylist creating a detailed hair look in the salon",
    layout: "editorial",
    items: [
      { title: "Brand foundations", description: "Find a clear visual direction for your beauty business." },
      { title: "Content creation", description: "Create imagery and short-form content around your craft." },
      { title: "Social presence", description: "Bring your services, voice, and work together across your channels." },
    ],
  },
  mentorship: {
    navLabel: "Mentorship",
    eyebrow: "Mentorship & market access",
    title: "Your next opportunity can start with a conversation.",
    metaTitle: "Mentorship & Market Access | Hair & Beauty Creative Hub",
    description:
      "Connect with mentorship, professional development, and market-access opportunities through Hair & Beauty Creative Hub.",
    sectionTitle: "Build confidence and connections.",
    sectionText:
      "Progress is easier when knowledge and opportunity are shared. The Hub is a place to connect, learn from one another, and explore new ways to reach clients and markets.",
    image: "/images/training-workshop.webp",
    imageAlt: "Beauty professionals sharing knowledge in a workshop",
    layout: "editorial",
    items: [
      { title: "Peer mentorship", description: "Learn from the experience and perspective of other professionals." },
      { title: "Professional development", description: "Build confidence, capability, and a stronger path forward." },
      { title: "Market access", description: "Explore connections that can introduce your work to new audiences." },
    ],
  },
  partnerships: {
    navLabel: "Partnerships",
    eyebrow: "Partner with us",
    title: "Let’s create more room for beauty talent to thrive.",
    metaTitle: "Partnerships | Hair & Beauty Creative Hub",
    description:
      "Partner with Hair & Beauty Creative Hub to support professional skills, creative businesses, and opportunity in the beauty industry.",
    sectionTitle: "Good partnerships make a difference.",
    sectionText:
      "We welcome conversations with organisations and individuals who want to strengthen the beauty industry and support the people building it.",
    layout: "grid",
    items: [
      { title: "Education & training", description: "Share expertise, learning resources, and practical skills development." },
      { title: "Beauty products & tools", description: "Connect professionals with the products and equipment they rely on." },
      { title: "Community & enterprise", description: "Support local talent, entrepreneurship, and meaningful access to opportunity." },
    ],
  },
  healthSafety: {
    navLabel: "Health & safety",
    eyebrow: "Health & safety compliance",
    title: "A thoughtful standard of care, for everyone.",
    metaTitle: "Health & Safety | Hair & Beauty Creative Hub",
    description:
      "Explore health, hygiene, and safety guidance for a professional and welcoming salon environment.",
    sectionTitle: "Care is part of the craft.",
    sectionText:
      "Clear routines help create a safe, professional experience for clients and beauty professionals alike. Enquire for details about the Hub’s current practices.",
    layout: "list",
    items: [
      { title: "Clean tools & workspaces", description: "Consistent cleaning and sanitation practices for shared equipment and stations." },
      { title: "Product handling", description: "Thoughtful storage, use, and handling of professional products." },
      { title: "Client consultation", description: "Clear conversations about preferences, sensitivities, and service expectations." },
      { title: "Professional routines", description: "Simple procedures that support a considered, welcoming salon environment." },
    ],
  },
  faq: {
    navLabel: "FAQs",
    eyebrow: "Frequently asked questions",
    title: "A few helpful answers.",
    metaTitle: "Frequently Asked Questions | Hair & Beauty Creative Hub",
    description:
      "Find answers about Hub services, workstation rental, training, and how to enquire about availability.",
    sectionTitle: "What would you like to know?",
    sectionText: "A quick guide to services, workspaces, and opportunities at the Hub.",
    layout: "faq",
    faqs: [
      {
        question: "What is Hair & Beauty Creative Hub?",
        answer: "A shared destination for beauty services, workstation rental, practical learning, and business-growth support.",
      },
      {
        question: "How many workstations are available?",
        answer: "The Hub is designed for 15 workstations. Enquire to confirm current availability.",
      },
      {
        question: "What are the workstation prices?",
        answer: "Daily rental is R250, weekly rental is R1,200, and monthly rental is R4,500.",
      },
      {
        question: "Which beauty services can I ask about?",
        answer: "The Hub highlights braids and protective styling, locs and hair care, nail artistry, make-up, and special-occasion styling. Please enquire about current availability.",
      },
      {
        question: "How do I enquire about a service or workstation?",
        answer: "Use the contact form to share what you are looking for. The Hub can confirm availability and next steps.",
      },
    ],
  },
  contact: {
    navLabel: "Contact",
    eyebrow: "Get in touch",
    title: "Tell us what you’re looking for.",
    metaTitle: "Contact | Hair & Beauty Creative Hub",
    description:
      "Contact Hair & Beauty Creative Hub about salon services, workstation rental, training, partnerships, or business support.",
    sectionTitle: "Let’s start with your enquiry.",
    sectionText:
      "Whether you are looking for a service, a place to work, or a chance to partner, send a note and we’ll point you in the right direction.",
    layout: "contact",
  },
};

export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export function pageHead(pageKey: PageKey) {
  const page = hubPages[pageKey];
  return pageMeta(page.metaTitle, page.description);
}