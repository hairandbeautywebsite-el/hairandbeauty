import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  CalendarDays,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
  X,
  Scissors,
  Droplets,
  Palette,
  Hand,
  Crown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { HomeExperience } from "@/components/home-experience";
import { CommunityReviews } from "@/components/community-reviews";
import { aboutBlogPosts, mockTestimonials } from "@/lib/about-content";
import { enquirySubmissionSchema, type EnquiryType } from "@/lib/enquiry-schema";
import {
  hubPages,
  workstationPrices as defaultWorkstationPrices,
  type HubItem,
  type PageKey,
} from "@/lib/hub-content";
import { submitPublicEnquiryFn } from "@/lib/hub-backend.functions";
import { contactLinks } from "@/lib/hub-settings";
import { useHubSettings } from "@/lib/hub-settings-context";

const enquiryTypeByPage: Record<PageKey, EnquiryType> = {
  about: "general_contact",
  services: "service",
  workstations: "workstation_rental",
  training: "training",
  businessSupport: "business_support",
  creativeStudio: "branding_content",
  mentorship: "mentorship_market_access",
  partnerships: "partnership",
  healthSafety: "health_safety",
  faq: "general_contact",
  contact: "general_contact",
};

const primaryNav = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Workstations", to: "/workstations" },
  { label: "Training", to: "/training" },
  { label: "Business support", to: "/business-support" },
] as const;

const moreNav = [
  { label: "Branding", to: "/branding" },
  { label: "Mentorship", to: "/mentorship" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "Health & safety", to: "/health-safety" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQs", to: "/faq" },
] as const;

export function HubLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader menuOpen={menuOpen} onMenuToggle={(forceOpen) => setMenuOpen((open) => forceOpen ?? !open)} />
      {children}
      <SiteFooter />
      <FooterNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
      <FloatingCallButton />
    </div>
  );
}


function FloatingCallButton() {
  const contact = contactLinks(useHubSettings());

  return (
    <a
      href={contact.phoneHref}
      className="hub-floating-call"
      aria-label={`Call the Hub at ${contact.phone}`}
      title={`Call ${contact.phone}`}
    >
      <Phone aria-hidden="true" />
    </a>
  );
}

function ExpandableCopy({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <details className={`hub-copy-disclosure ${className}`}>
      <summary className="hub-copy-toggle">
        <span>Read more</span>
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </summary>
      <div className="hub-copy-content">{children}</div>
    </details>
  );
}

function SiteHeader({ menuOpen, onMenuToggle }: { menuOpen: boolean; onMenuToggle: (forceOpen?: boolean) => void }) {
  const contact = contactLinks(useHubSettings());
  return (
    <header className="site-header sticky top-0 z-40 bg-white/95 backdrop-blur">
      <div className="site-container flex min-h-[4.75rem] items-center justify-between gap-4">
        <div className="site-header-brand">
          <Link to="/" aria-label="Hair & Beauty Creative Hub home"><img src="/logo-for-background-no-header.png" alt="Hair & Beauty Creative Hub" /></Link>
          <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`} title="Email the Hub" className="site-header-contact-icon"><img src="/icons/gmail.png" alt="" aria-hidden="true" /></a>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${contact.whatsapp}`} title="WhatsApp the Hub" className="site-header-contact-icon"><img src="/icons/whatsapp.png" alt="" aria-hidden="true" /></a>
        </div>
        <button type="button" className={`site-menu-toggle ${menuOpen ? "is-open" : ""}`} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="footer-navigation" onClick={() => onMenuToggle()}>
          <span className="site-menu-toggle-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  );
}

function FooterNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="footer-menu-backdrop" onClick={onClose}>
      <nav id="footer-navigation" className="footer-menu-panel" aria-label="Site navigation" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-4">
          <span aria-hidden="true" />
          <button type="button" className="footer-menu-close" aria-label="Close navigation" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        <div className="footer-menu-links">
          {[...primaryNav, ...moreNav, { label: "Contact", to: "/contact" }].map((item) => (
            <Link key={item.to} to={item.to} onClick={onClose} className="footer-menu-link">{item.label}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          ))}
        </div>
        <ExpandableCopy className="mt-6 text-xs text-muted-foreground"><p className="mt-6 text-xs text-muted-foreground">Hair &amp; Beauty Creative Hub · Belgravia, East London</p></ExpandableCopy>
      </nav>
    </div>
  );
}

function SiteFooter() {
  const settings = useHubSettings();
  const contact = contactLinks(settings);

  return (
    <footer className="bg-hub-footer text-hub-footer-foreground">
      <div className="site-container grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-16">
        <FooterLinks title="Explore" links={[
          { label: "About the Hub", to: "/about" },
          { label: "Hair & beauty services", to: "/services" },
          { label: "Workstation rental", to: "/workstations" },
          { label: "Training", to: "/training" },
          { label: "Gallery", to: "/gallery" },
        ]} />
        <FooterLinks title="Grow & Connect" links={[
          { label: "Business support", to: "/business-support" },
          { label: "Branding & content", to: "/branding" },
          { label: "Mentorship", to: "/mentorship" },
          { label: "Partnerships", to: "/partnerships" },
          { label: "Health & safety", to: "/health-safety" },
        ]} />
        <div className="hub-footer-column">
          <h2>Visit & Contact us</h2>
          <a href={contact.mapHref} target="_blank" rel="noreferrer">{contact.address}</a>
          <a href={"mailto:" + contact.email}>{contact.email}</a>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer">WhatsApp {contact.whatsapp}</a>
          <p>{contact.hours} · {contact.hoursNote}</p>
        </div>
        <FooterLinks title="More from the Hub" links={[
          { label: "Frequently asked questions", to: "/faq" },
          { label: "Contact the Hub", to: "/contact" },
          { label: "Work with us", to: "/partnerships" },
          { label: "Home", to: "/" },
        ]} />
      </div>
      <div className="border-t border-hub-footer-foreground/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs text-hub-footer-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {contact.businessName} · {contact.operator}</span>
          <span>{contact.address}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; to: string }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-wide">{title}</h2>
      <ul className="mt-4 grid gap-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="hub-footer-link text-hub-footer-foreground/70 transition-colors hover:text-hub-footer-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HubHome() {
  return <HomeExperience />;
}

function BeautyModelViewer({ src, alt }: { src: string; alt: string }) {
  useEffect(() => {
    const selector = "script[data-beauty-model-viewer]";
    if (!document.querySelector(selector)) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.1.0/model-viewer.min.js";
      script.dataset.beautyModelViewer = "true";
      document.head.appendChild(script);
    }

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewer = document.querySelectorAll("model-viewer");
    const syncMotionPreference = () => {
      viewer.forEach((element) => {
        if (motionPreference.matches) element.removeAttribute("auto-rotate");
        else element.setAttribute("auto-rotate", "");
      });
    };
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => motionPreference.removeEventListener("change", syncMotionPreference);
  }, []);

  return (
    <model-viewer
      src={src}
      alt={alt}
      className="hub-beauty-model"
      auto-rotate
      auto-rotate-delay="0"
      rotation-per-second="8deg"
      camera-controls
      disable-zoom
      interaction-prompt="none"
      shadow-intensity="0.65"
      exposure="1"
      loading="eager"
      reveal="auto"
    />
  );
}

export function HubPage({
  pageKey,
  initialEnquiryType,
}: {
  pageKey: PageKey;
  initialEnquiryType?: EnquiryType;
}) {
  const page = hubPages[pageKey];

  if (pageKey === "about") return <AboutPageContent page={page} />;
  if (pageKey === "services") return <ServicesPageContent page={page} />;
  if (pageKey === "training") return <TrainingPageContent page={page} />;
  if (pageKey === "businessSupport") return <BusinessSupportPageContent />;
  if (pageKey === "creativeStudio") return <BrandingCarouselPageContent />;
  if (pageKey === "mentorship") return <MentorshipFunnelPageContent />;
  if (pageKey === "partnerships") return <PartnershipsPageContent />;
  if (pageKey === "healthSafety") return <HealthSafetyPageContent />;
  if (pageKey === "faq") return <FaqConversationPageContent />;
  if (pageKey === "creativeStudio") {
    return <main id="main-content" className="hub-empty-page" aria-label="Page content" />;
  }

  return (
    <main id="main-content">
      {page.layout !== "contact" ? (
        <section className={`hub-page-hero hub-shared-page-hero ${pageKey === "workstations" ? "hub-workstation-page-hero" : ""}`}>
        <div className="site-container grid items-center gap-8 py-10 md:grid-cols-[0.92fr_1.08fr] md:py-14 lg:gap-16 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            {pageKey !== "workstations" ? <h1 className="display-title gradient-text max-w-2xl">A place to work, learn and grow your beauty business</h1> : null}
          </div>
          <figure className="hub-hero-visual relative" aria-label={page.imageAlt ?? page.title}>
            <img
              src={page.image ?? "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png"}
              alt={pageKey === "workstations" ? "Hair and beauty workstation rental space" : page.imageAlt ?? page.title}
              className="hub-hero-image"
              fetchPriority="high"
            />
          </figure>
        </div>
        </section>
      ) : null}

      {page.layout === "pricing" ? <WorkstationContent page={page} /> : null}
      {page.layout === "faq" ? <FaqContent page={page} /> : null}
      {page.layout === "contact" ? (
        <ContactContent page={page} initialType={initialEnquiryType} />
      ) : null}
      {page.layout === "gallery" && page.items ? <ItemGallery items={page.items} /> : null}
      {page.layout === "editorial" || page.layout === "grid" || page.layout === "list" ? (
        <>
          <EditorialSection page={page} />
          {page.items ? <ItemGrid items={page.items} list={page.layout === "list"} /> : null}
        </>
      ) : null}
      {page.notice ? <NoticePanel notice={page.notice} /> : null}
      {pageKey !== "workstations" && page.ctaLabel && page.ctaText ? (
        <PageCallToAction pageKey={pageKey} label={page.ctaLabel} text={page.ctaText} />
      ) : null}
    </main>
  );
}



const faqConversationItems = [
  {
    question: "Can I rent a workstation for one day?",
    avatar: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg",
    answer: "Yes. Daily, weekly and monthly arrangements are available, subject to space availability and the rental agreement. The current rates are R250 per day, R1,200 per week and R4,500 per month.",
  },
  {
    question: "Do I need to have a registered business?",
    avatar: "/images/carousel/pexels-mirrorimages-10897179.jpg",
    answer: "You can enquire at any stage. We explain the requirements for working from our premises and can provide guidance on business formalisation as you prepare to operate independently.",
  },
  {
    question: "Can I use my own business name?",
    avatar: "/images/carousel/pexels-mk_photoz-2149411980-33371306.jpg",
    answer: "Yes. Independent professionals operate under their own business identities while following the Hub's shared standards for cleanliness, customer care, safety and professional conduct.",
  },
  {
    question: "Are your courses accredited?",
    avatar: "/images/carousel/pexels-oye-2152098681-33170458.jpg",
    answer: "Accreditation depends on the specific course and its provider. Ngebe Holdings is pursuing QCTO accreditation. We communicate the status of each programme before enrolment; not every workshop is an accredited qualification.",
  },
  {
    question: "Does the Hub provide business funding?",
    avatar: "/images/carousel/pexels-savage-photography-155346698-30448810.jpg",
    answer: "We assist with funding readiness and relevant applications, including preparation of supporting information. Funding and approval are not guaranteed.",
  },
  {
    question: "How do I book a service?",
    avatar: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg",
    answer: "Contact us with the service you need and your preferred date. We will assist with your enquiry and connect you with a suitable professional, subject to availability. Your enquiry does not automatically confirm a booking.",
  },
];

function FaqConversationPageContent() {
  return (
    <main id="main-content" className="hub-faq-conversation-page">
      <div className="hub-faq-conversation-shell">
        <header className="hub-faq-conversation-header">
          <p className="hub-faq-conversation-eyebrow">THE HUB · ANSWERS</p>
          <h1>Frequently asked questions</h1>
          <p>Questions visitors ask us, answered by the Hair &amp; Beauty Hub team.</p>
        </header>

        <section className="hub-faq-conversation-thread" aria-label="Visitor questions and Hair and Beauty Hub answers">
          {faqConversationItems.map((item, index) => (
            <article className="hub-faq-conversation-pair" key={item.question}>
              <div className="hub-faq-visitor-message">
                <div className="hub-faq-message-label">
                  <img className="hub-faq-visitor-avatar" src={item.avatar} alt="" aria-hidden="true" />
                  <span>Visitor {String(index + 1).padStart(2, "0")}</span>
                  <span className="hub-faq-message-index">QUESTION {String(index + 1).padStart(2, "0")}</span>
                </div>
                <p>{item.question}</p>
              </div>

              <div className="hub-faq-hub-message">
                <div className="hub-faq-message-label">
                  <img src="/logo.jpg" alt="" aria-hidden="true" />
                  <span>Hair &amp; Beauty Hub</span>
                  <span className="hub-faq-official-label">OFFICIAL ANSWER</span>
                </div>
                <p>{item.answer}</p>
              </div>
            </article>
          ))}
        </section>

        <footer className="hub-faq-conversation-footer">
          <p>Need an answer to something else?</p>
          <Link to="/contact">Ask the Hub <ArrowRight aria-hidden="true" /></Link>
        </footer>
      </div>
    </main>
  );
}

const healthSafetyItems = [
  {
    id: "hazards",
    title: "Workplace hazard assessments",
    description: "Identify conditions that could cause injury or illness across workstations, wash areas, storage spaces, walkways and shared facilities. Assess risks such as wet floors, trailing electrical leads, sharp tools, hot equipment, poor ventilation and unsafe storage. Record findings, prioritise corrective actions and review the assessment when the workspace or its activities change.",
  },
  {
    id: "hygiene",
    title: "Hygiene and sanitation guidance",
    description: "Establish clear routines for hand hygiene, cleaning and disinfecting work surfaces, reusable tools and shared equipment. Separate clean items from used items, follow product instructions and contact times, use appropriate protective measures, and maintain suitable facilities for handwashing and sanitation.",
  },
  {
    id: "fire-equipment",
    title: "Fire extinguishers and safety equipment",
    description: "Review the provision, positioning, accessibility and visible condition of fire extinguishers and other relevant safety equipment. Ensure equipment is appropriate for the identified risks, clearly identified and not obstructed. Inspection, servicing and replacement should be handled by competent service providers in line with applicable requirements.",
  },
  {
    id: "fire-exits",
    title: "Fire safety and emergency exit signage",
    description: "Make emergency routes and exits easy to identify and keep them clear of furniture, stock and equipment. Review the visibility and placement of fire and exit signage, communicate evacuation arrangements, and ensure staff know how to raise an alarm and where to assemble during an emergency.",
  },
  {
    id: "ohs",
    title: "Occupational Health and Safety (OHS) compliance guidance",
    description: "Help the workplace understand relevant occupational health and safety responsibilities, identify areas requiring attention and organise practical follow-up actions. Guidance can support awareness and preparation, but it is not a substitute for legal advice, a formal inspection or a determination of compliance by the relevant authority.",
  },
  {
    id: "documentation",
    title: "Safety documentation and checklists",
    description: "Organise practical records that help a workplace manage safety consistently. Depending on the site and its activities, these may include hazard and risk registers, cleaning schedules, equipment checks, incident records, emergency procedures, staff induction records and routine inspection checklists.",
  },
  {
    id: "supply-installation",
    title: "Supply and installation of safety equipment",
    description: "Discuss the safety equipment appropriate to the workplace and arrange supply or installation where agreed. Equipment selection and installation should reflect the site assessment, manufacturer instructions and applicable standards. Any installation requiring specialist competence should be completed by a suitably qualified provider.",
  },
];

function HealthSafetyPageContent() {
  const [visibleItems, setVisibleItems] = useState<string[]>([]);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-health-safety-item]");
    if (!("IntersectionObserver" in window)) {
      setVisibleItems(healthSafetyItems.map((item) => item.id));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const newlyVisible = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => (entry.target as HTMLElement).dataset.healthSafetyItem)
        .filter((id): id is string => Boolean(id));
      if (newlyVisible.length) {
        setVisibleItems((current) => Array.from(new Set([...current, ...newlyVisible])));
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function toggleItem(id: string) {
    setExpandedItems((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <main id="main-content" className="hub-health-safety-page">
      <div className="hub-health-safety-shell">
        <header className="hub-health-safety-header">
          <p className="hub-health-safety-eyebrow">A SAFER PLACE TO WORK</p>
          <h1>Health &amp; Safety</h1>
          <p>Explore the workplace safety and compliance support available through the Hub. Each area opens to explain what it covers and how it contributes to a safer, more professional salon environment.</p>
          <div className="hub-health-safety-header-meta"><span>07 focus areas</span><span>Workplace guidance</span><span>Hair &amp; beauty environments</span></div>
        </header>

        <div className="hub-health-safety-list" aria-label="Health and safety compliance topics">
          {healthSafetyItems.map((item, index) => {
            const expanded = expandedItems.includes(item.id);
            const visible = visibleItems.includes(item.id);
            return (
              <article
                key={item.id}
                data-health-safety-item={item.id}
                className={`hub-health-safety-item ${visible ? "is-visible" : ""} ${expanded ? "is-expanded" : ""}`}
                style={{ transitionDelay: visible ? `${Math.min(index, 5) * 70}ms` : "0ms" }}
              >
                <span className="hub-health-safety-check" aria-hidden="true"><Check /></span>
                <div className="hub-health-safety-item-content">
                  <button
                    type="button"
                    className="hub-health-safety-trigger"
                    aria-expanded={expanded}
                    aria-controls={`health-safety-detail-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.title}</span>
                    <span className="hub-health-safety-toggle" aria-hidden="true">{expanded ? "−" : "+"}</span>
                  </button>
                  <div id={`health-safety-detail-${item.id}`} className="hub-health-safety-detail" hidden={!expanded}>
                    <p>{item.description}</p>
                  </div>
                </div>
                <span className="hub-health-safety-index">{String(index + 1).padStart(2, "0")}</span>
              </article>
            );
          })}
        </div>

        <section className="hub-health-safety-note">
          <ShieldCheck aria-hidden="true" />
          <div><h2>Guidance that supports safer practice</h2><p>Support is tailored to the workplace and the services being carried out. Information on this page describes the areas covered; it does not certify a premises as compliant or replace assessments and approvals required from competent professionals or authorities.</p></div>
        </section>

        <div className="hub-health-safety-cta">
          <div><p className="hub-health-safety-eyebrow">NEED SUPPORT?</p><h2>Let’s review your workplace needs.</h2><p>Tell us about your premises or the safety support you are looking for.</p></div>
          <Link to="/contact" search={{ type: "health_safety" }}>Enquire about health &amp; safety <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  );
}

const partnershipSections = [
  { id: "overview", label: "Partnership overview" },
  { id: "why-partner", label: "Why partner with the Hub" },
  { id: "who-can-partner", label: "Who can partner" },
  { id: "collaboration", label: "Ways to collaborate" },
  { id: "working-together", label: "Working together" },
  { id: "outcomes", label: "Outcomes and measurement" },
  { id: "next-steps", label: "Start a conversation" },
];

function PartnershipsPageContent() {
  return (
    <main id="main-content" className="hub-partnerships-page">
      <div className="hub-partnerships-shell">
        <aside className="hub-partnerships-sidebar" aria-label="Partnership guide navigation">
          <Link to="/partnerships" className="hub-partnerships-sidebar-brand">Partnership guide</Link>
          <p className="hub-partnerships-sidebar-label">ON THIS PAGE</p>
          <nav>
            {partnershipSections.map((section, index) => (
              <a key={section.id} href={`#${section.id}`} className={index === 0 ? "is-current" : ""}>
                <span>{String(index + 1).padStart(2, "0")}</span>{section.label}
              </a>
            ))}
          </nav>
          <div className="hub-partnerships-sidebar-note">
            <span>Hair & Beauty Creative Hub</span>
            <p>Skills, enterprise and opportunity — built through collaboration.</p>
            <Link to="/contact" search={{ type: "partnership" }}>Contact the Hub <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </aside>

        <article className="hub-partnerships-article">
          <div className="hub-partnerships-breadcrumb"><Link to="/">Home</Link><span>/</span><span>Partnerships</span></div>
          <header className="hub-partnerships-header" id="overview">
            <p className="hub-partnerships-eyebrow">PARTNER WITH US · COLLABORATION GUIDE</p>
            <h1>Build opportunity together.</h1>
            <p className="hub-partnerships-lead">A practical guide for organisations and individuals who want to contribute to skills development, professional growth and enterprise in the hair and beauty industry.</p>
            <div className="hub-partnerships-meta"><span>Hair & Beauty Creative Hub</span><span>Partnership information</span><span>East London, Eastern Cape</span></div>
          </header>

          <section className="hub-partnerships-section" id="why-partner">
            <h2>Why partner with the Hub</h2>
            <p>Hair & Beauty Creative Hub is a shared salon and business development facility operated by Ngebe Holdings (Pty) Ltd in Belgravia, East London. It brings independent hair and beauty professionals into a professional working environment where they can serve clients, strengthen their practice and access practical business support.</p>
            <p>Partnerships help connect this working environment to wider industry knowledge, products, training, equipment and market opportunities. The aim is to create useful links between practitioners and the organisations that can help them develop sustainable businesses and stronger careers.</p>
            <div className="hub-partnerships-callout"><strong>Our shared focus</strong><p>Practical skills. Professional standards. Enterprise development. Meaningful access to the wider industry.</p></div>
          </section>

          <section className="hub-partnerships-section" id="who-can-partner">
            <h2>Who can partner</h2>
            <p>We welcome conversations with organisations and individuals whose experience, resources or networks can contribute to the Hub’s objectives.</p>
            <div className="hub-partnerships-topic-grid">
              <div><span>01</span><h3>Training institutions</h3><p>Learning providers interested in practical training, workshops, skills development, workplace exposure or pathways into further learning.</p></div>
              <div><span>02</span><h3>Beauty and product brands</h3><p>Haircare, skincare, cosmetics, tools and equipment brands interested in product education, demonstrations, responsible product use and professional engagement.</p></div>
              <div><span>03</span><h3>Businesses</h3><p>Companies and service providers able to contribute expertise, equipment, business services, mentorship, events or access to commercial networks.</p></div>
              <div><span>04</span><h3>Development agencies</h3><p>Public, private and non-profit development organisations focused on enterprise support, skills development, employment pathways and local economic participation.</p></div>
            </div>
          </section>

          <section className="hub-partnerships-section" id="collaboration">
            <h2>Ways to collaborate</h2>
            <p>Collaboration can take different forms depending on the partner’s objectives, the needs of practitioners and the resources available. The examples below are starting points for discussion rather than a fixed programme or a promise of availability.</p>
            <div className="hub-partnerships-subsection"><h3>Practical learning and workplace exposure</h3><p>Support demonstrations, workshops, masterclasses and supervised opportunities for practitioners to observe techniques, practise relevant skills and understand professional expectations in a working environment.</p></div>
            <div className="hub-partnerships-subsection"><h3>Product demonstrations and industry knowledge</h3><p>Introduce products, tools, equipment and techniques through educational sessions. Demonstrations can help professionals understand product application, care, suitability and safe working practices.</p></div>
            <div className="hub-partnerships-subsection"><h3>Mentorship and enterprise support</h3><p>Share specialist knowledge in areas such as business planning, service pricing, financial management, customer relationships, brand development and business operations.</p></div>
            <div className="hub-partnerships-subsection"><h3>Equipment and resource support</h3><p>Explore contributions or access arrangements for relevant equipment, tools, learning materials and other resources that strengthen the practical learning and working environment.</p></div>
            <div className="hub-partnerships-subsection"><h3>Events and market access</h3><p>Explore exhibitions, pop-up markets, industry discussions, networking events, referrals and other suitable opportunities that help practitioners present their work and reach new audiences.</p></div>
            <div className="hub-partnerships-subsection"><h3>Cross-industry collaboration</h3><p>Connect hair and beauty professionals with adjacent creative sectors such as fashion, photography, theatre and entertainment, including suitable event styling and creative projects.</p></div>
          </section>

          <section className="hub-partnerships-section" id="working-together">
            <h2>Working together</h2>
            <p>Strong partnerships begin with a shared purpose and a clear understanding of what each party can contribute. Before an activity begins, the Hub and prospective partner should discuss and agree on:</p>
            <ul className="hub-partnerships-checklist">
              <li><strong>Purpose:</strong> the need or opportunity the collaboration is intended to address.</li>
              <li><strong>Contributions:</strong> the people, expertise, products, equipment, funding or other resources each party may provide.</li>
              <li><strong>Responsibilities:</strong> who will coordinate, deliver, supervise and communicate each part of the activity.</li>
              <li><strong>Practical arrangements:</strong> timing, venue, participant requirements, materials, safety considerations and any costs.</li>
              <li><strong>Communication:</strong> how updates, decisions, changes and feedback will be shared.</li>
              <li><strong>Evidence and review:</strong> what information will be collected to understand whether the activity achieved its purpose.</li>
            </ul>
            <p>Specific terms should be documented and confirmed by the relevant parties before a partnership activity, placement, donation or other commitment proceeds.</p>
          </section>

          <section className="hub-partnerships-section" id="outcomes">
            <h2>Outcomes and measurement</h2>
            <p>Partnership activity should create value that can be described and reviewed. Depending on the collaboration, useful measures may include:</p>
            <ul>
              <li>Number of practitioners or learners who participate.</li>
              <li>Training sessions, demonstrations or mentorship activities delivered.</li>
              <li>Skills or knowledge gained, captured through feedback or practical reflection.</li>
              <li>Workplace exposure, referrals or market opportunities facilitated.</li>
              <li>Resources, equipment or business support made accessible.</li>
              <li>Follow-up actions agreed and completed by each party.</li>
            </ul>
            <p>Measures should be appropriate to the activity and agreed in advance. The Hub does not represent prospective placements, referrals, funding, commercial results or other opportunities as guaranteed outcomes.</p>
          </section>

          <section className="hub-partnerships-section" id="next-steps">
            <h2>Start a partnership conversation</h2>
            <p>If you have an idea, programme, product, service or network that could contribute to skills development or enterprise growth, we invite you to outline it to the Hub.</p>
            <div className="hub-partnerships-next-card">
              <div><p className="hub-partnerships-eyebrow">LET’S EXPLORE THE FIT</p><h3>Tell us what you have in mind.</h3><p>Share a short outline of your organisation, the collaboration you are proposing, what you could contribute and the outcomes you hope to support.</p></div>
              <Link to="/contact" search={{ type: "partnership" }}>Discuss a partnership <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className="hub-partnerships-contact-links"><a href="mailto:info@cseh.co.za">info@cseh.co.za</a><a href="tel:+27825476265">082 547 6265</a><span>66 Belgravia Crescent, Belgravia, East London, Eastern Cape</span></div>
          </section>

          <footer className="hub-partnerships-article-footer">
            <p>Related information</p>
            <div><Link to="/training">Training & skills development <ArrowUpRight aria-hidden="true" /></Link><Link to="/business-support">Business support <ArrowUpRight aria-hidden="true" /></Link><Link to="/mentorship">Mentorship and market access <ArrowUpRight aria-hidden="true" /></Link><Link to="/branding">Branding and content creation <ArrowUpRight aria-hidden="true" /></Link></div>
          </footer>
        </article>
      </div>
    </main>
  );
}

function MentorshipFunnelPageContent() {
  const [step, setStep] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [mentorshipGoal, setMentorshipGoal] = useState("");
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const totalSteps = 7;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (step < totalSteps - 1) {
      const field = document.getElementById("mentorship-current-field") as HTMLInputElement | HTMLTextAreaElement | null;
      if (field && !field.checkValidity()) { field.reportValidity(); return; }
      setStep((current) => Math.min(totalSteps - 1, current + 1));
      return;
    }
    if (!privacyAcknowledged) { setError("Please confirm that we may use your details to respond."); return; }
    try {
      if (typeof crypto === "undefined" || typeof crypto.randomUUID !== "function") {
        throw new Error("This browser cannot securely submit the form. Please contact the Hub directly.");
      }
      const submission = {
        enquiry_type: "mentorship_market_access" as const,
        full_name: firstName.trim() + " " + surname.trim(),
        phone: phone.trim(),
        email: email.trim(),
        business_name: businessName.trim(),
        service_category: "",
        preferred_date: "",
        rental_period: "",
        experience: "",
        organisation_name: "",
        message: mentorshipGoal.trim(),
        metadata: { first_name: firstName.trim(), surname: surname.trim(), mentorship_interest: mentorshipGoal.trim() },
        privacy_acknowledged: true as const,
        website: "",
        submitted_at: startedAt,
        idempotency_key: crypto.randomUUID(),
      };
      const parsed = enquirySubmissionSchema.safeParse(submission);
      if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check your details and try again."); return; }
      setSubmitting(true);
      const result = await submitPublicEnquiryFn({ data: parsed.data });
      if (!result.success) throw new Error("Your enquiry could not be saved. Please try again.");
      setSuccess(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your enquiry could not be sent. Please try again or contact the Hub directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const stepCopy = [
    { title: "What is your first name?" },
    { title: "What is your surname?" },
    { title: "What is your phone number?" },
    { title: "What is your email address?" },
    { title: "What is your business called?" },
    { title: "What would you like mentorship with?" },
    { title: "May we use your details to respond to your enquiry?" },
  ];

  return (
    <main id="main-content" className="hub-mentorship-page">
      <section className="hub-mentorship-card" aria-label="Mentorship enquiry">
        <form className="hub-mentorship-form" onSubmit={handleSubmit}>
          <div className="hub-mentorship-question" aria-live="polite">
            <h1>{stepCopy[step].title}</h1>
            {step === 0 ? <input id="mentorship-current-field" autoFocus required minLength={2} maxLength={80} autoComplete="given-name" aria-label="First name" value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="First name" className="hub-mentorship-input" /> : null}
            {step === 1 ? <input id="mentorship-current-field" autoFocus required minLength={2} maxLength={80} autoComplete="family-name" aria-label="Surname" value={surname} onChange={(event) => setSurname(event.target.value)} placeholder="Surname" className="hub-mentorship-input" /> : null}
            {step === 2 ? <input id="mentorship-current-field" autoFocus required type="tel" inputMode="tel" minLength={7} maxLength={40} autoComplete="tel" aria-label="Phone number" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone number" className="hub-mentorship-input" /> : null}
            {step === 3 ? <input id="mentorship-current-field" autoFocus required type="email" maxLength={254} autoComplete="email" aria-label="Email address" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="hub-mentorship-input" /> : null}
            {step === 4 ? <input id="mentorship-current-field" autoFocus maxLength={160} autoComplete="organization" aria-label="Business name (optional)" value={businessName} onChange={(event) => setBusinessName(event.target.value)} placeholder="Business name (optional)" className="hub-mentorship-input" /> : null}
            {step === 5 ? <textarea id="mentorship-current-field" autoFocus required minLength={10} maxLength={3000} rows={4} aria-label="Mentorship goals" value={mentorshipGoal} onChange={(event) => setMentorshipGoal(event.target.value)} placeholder="Your mentorship goals" className="hub-mentorship-input hub-mentorship-textarea" /> : null}
            {step === 6 ? <input type="checkbox" checked={privacyAcknowledged} onChange={(event) => setPrivacyAcknowledged(event.target.checked)} aria-label="I agree that my details may be used to respond to my enquiry" className="hub-mentorship-checkbox" /> : null}
          </div>
          {error ? <p className="hub-mentorship-error" role="alert">{error}</p> : null}
          <div className="hub-mentorship-actions">
            <button type="submit" className="hub-mentorship-next" disabled={submitting || (step === 6 && !privacyAcknowledged)}>
              {submitting ? "Sending..." : step === 6 ? "Submit" : "Next"}<ArrowRight aria-hidden="true" />
            </button>
          </div>
        </form>
      </section>
      {success ? <div className="hub-mentorship-success-backdrop"><section className="hub-mentorship-success" role="dialog" aria-modal="true" aria-labelledby="mentorship-success-title">
        <h2 id="mentorship-success-title">Thank you, {firstName.trim()}.</h2>
        <p>Your enquiry has been received. We will get back to you.</p>
      </section></div> : null}
    </main>
  );
}

const businessSupportCourses = [
  {
    title: "Business Registration Guidance",
    duration: "1 week",
    description: "Understand the steps involved in formalising a small beauty business. Explore business structures, registration information, the details to prepare before applying and where to find the relevant official guidance. The Hub provides practical guidance; registration decisions and approvals remain with the relevant authorities.",
  },
  {
    title: "Salon Health & Safety",
    duration: "2 weeks",
    description: "Build safer everyday salon routines through hygiene, sanitation, hazard awareness and responsible use of equipment and products. Learn how to identify common workplace risks, maintain a clean workstation and understand the role of safety checklists and emergency procedures.",
  },
  {
    title: "Basic Financial Management",
    duration: "2 weeks",
    description: "Learn the fundamentals of managing money in a small service business. Work through income and expense tracking, simple cash-flow awareness, separating business and personal transactions, keeping useful records and reviewing whether the business is operating sustainably.",
  },
  {
    title: "Service Pricing",
    duration: "1 week",
    description: "Develop a more informed approach to pricing hair and beauty services. Identify direct product costs, time, overheads and the value of your skill, then use these factors to build clear prices and review whether each service contributes appropriately to the business.",
  },
  {
    title: "Creating a Business Profile",
    duration: "1 week",
    description: "Prepare a clear, professional profile that explains who you are, what services you offer and how customers can contact you. Organise your business information, describe your strengths and present your work in a way that can be shared with clients, suppliers and potential partners.",
  },
  {
    title: "Developing a Business Plan",
    duration: "2 weeks",
    description: "Turn your business idea or current operation into a practical plan. Define your services and customers, review your market, set realistic goals, outline day-to-day operations and identify the resources and financial information needed to move forward.",
  },
  {
    title: "Marketing Your Beauty Business",
    duration: "2 weeks",
    description: "Explore practical ways to attract and retain customers. Clarify your target audience and business message, choose suitable promotional channels, plan simple marketing activity and understand how consistent communication and customer relationships support business growth.",
  },
  {
    title: "Funding-Readiness Documentation",
    duration: "2 weeks",
    description: "Understand the records and supporting documents commonly requested when preparing for a funding application. Organise business information, financial records, a business plan and supporting evidence, and learn how to check that information is clear and consistent. This course does not guarantee funding or approval.",
  },
];

const brandingSlides = [
  {
    image: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg",
    alt: "Beauty professional creating a polished client look",
    category: "Brand foundations",
    title: "Build a brand people recognise.",
    description: "A memorable beauty brand starts with a clear point of view. Define what your business stands for, who it serves and the experience clients should expect every time.",
  },
  {
    image: "/images/carousel/pexels-mirrorimages-10897179.jpg",
    alt: "Beauty and hair styling detail",
    category: "Visual identity",
    title: "Make every detail feel consistent.",
    description: "Bring your colours, typography, imagery and tone together so your business looks and feels recognisable across your salon, promotions and digital channels.",
  },
  {
    image: "/images/carousel/pexels-mk_photoz-2149411980-33371306.jpg",
    alt: "Beauty practitioner working on a client's style",
    category: "Brand positioning",
    title: "Show what makes your work distinct.",
    description: "Communicate the services you specialise in, the clients you work best with and the qualities that set your approach apart in a competitive beauty market.",
  },
  {
    image: "/images/carousel/pexels-oye-2152098681-33170458.jpg",
    alt: "Hair and beauty creative work in progress",
    category: "Brand photography",
    title: "Let your work tell the story.",
    description: "Use thoughtful, well-lit photographs to show your services, process and results. A considered image library gives your website and social pages a stronger visual foundation.",
  },
  {
    image: "/images/carousel/pexels-savage-photography-155346698-30448810.jpg",
    alt: "Beauty service presented as a finished look",
    category: "Content direction",
    title: "Create content with a clear purpose.",
    description: "Plan content around the questions clients ask, the services you want to grow and the proof that builds trust. Consistency matters more than posting without a plan.",
  },
  {
    image: "/IMG-20261123-WA4698.jpg",
    alt: "Hair and beauty branding and creative presentation",
    category: "Business profile",
    title: "Introduce your business professionally.",
    description: "A concise business profile explains who you are, what you offer and how to enquire. Keep your key information accurate and make it easy for customers and partners to take the next step.",
  },
  {
    image: "/IMG-20261123-WA0575.jpg",
    alt: "Beauty business environment and professional presentation",
    category: "Customer experience",
    title: "Make the experience part of the brand.",
    description: "Your brand is also shaped by the way customers are welcomed, consulted and cared for. Clear service information and reliable communication help turn first visits into lasting relationships.",
  },
  {
    image: "/IMG-20261123-WA6292.jpg",
    alt: "Salon workspace with professional beauty equipment",
    category: "Brand environment",
    title: "Carry your identity into the salon.",
    description: "A clean, considered workspace reinforces the standard behind your services. Keep the environment, service presentation and customer touchpoints aligned with the promise your brand makes.",
  },
  {
    image: "/IMG-20261123-WA8701.jpg",
    alt: "Hair and beauty creative detail",
    category: "Digital presence",
    title: "Make it easy to find and contact you.",
    description: "Keep your business name, service list, location and contact details consistent across platforms. A complete profile reduces uncertainty and helps interested customers reach you.",
  },
  {
    image: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png",
    alt: "Hair and Beauty Creative Hub visual identity artwork",
    category: "Brand growth",
    title: "Grow a brand that can grow with you.",
    description: "As your services and ambitions develop, review your message and visuals without losing the qualities clients already trust. Strong branding gives your business a coherent base for future opportunities.",
  },
];

function BrandingCarouselPageContent() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % brandingSlides.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main id="main-content" className="hub-branding-page">
      <section
        className="hub-branding-carousel"
        aria-label="Branding ideas and creative support"
        aria-roledescription="carousel"
      >
        {brandingSlides.map((slide, index) => (
          <article
            key={slide.image}
            className={`hub-branding-slide ${index === activeSlide ? "is-active" : ""}`}
            aria-hidden={index !== activeSlide}
          >
            <img
              className="hub-branding-slide-image"
              src={slide.image}
              alt={slide.alt}
              fetchPriority={index === 0 ? "high" : undefined}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </article>
        ))}

        <div className="hub-branding-shade" aria-hidden="true" />
        <div className="hub-branding-card" key={activeSlide}>
          <p className="hub-branding-card-kicker">
            <span>{brandingSlides[activeSlide].category}</span>
            <span className="hub-branding-card-count">{String(activeSlide + 1).padStart(2, "0")} / {String(brandingSlides.length).padStart(2, "0")}</span>
          </p>
          <h1>{brandingSlides[activeSlide].title}</h1>
          <p className="hub-branding-card-description">{brandingSlides[activeSlide].description}</p>
          <Link to="/contact" search={{ type: "branding_content" }} className="hub-branding-card-link">
            Discuss your brand <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="hub-branding-progress" aria-hidden="true">
          {brandingSlides.map((slide, index) => (
            <span key={slide.image} className={index === activeSlide ? "is-active" : ""} />
          ))}
        </div>
      </section>
    </main>
  );
}

function BusinessSupportPageContent() {
  return (
    <main id="main-content" className="hub-business-support-page">
      <section className="site-container py-10 sm:py-12 md:py-16" aria-labelledby="business-support-courses-title">
        <div className="mb-8 max-w-2xl">
          <h1 id="business-support-courses-title" className="text-3xl font-semibold tracking-tight md:text-4xl">Practical business skills, one step at a time.</h1>
          <p className="mt-3 leading-7 text-muted-foreground">Each course focuses on a useful part of running a small salon or beauty business. Select a card to expand the lesson overview.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {businessSupportCourses.map((course, index) => (
            <details key={course.title} className="group min-w-0 rounded-2xl border border-border bg-white p-4 shadow-sm transition-shadow open:shadow-md sm:p-5 md:p-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span className="flex min-w-0 gap-4">
                  <span className="mt-0.5 text-sm font-semibold tabular-nums text-primary">0{index + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-snug">{course.title}</span>
                    <span className="mt-2 block text-sm text-muted-foreground">Course duration: {course.duration}</span>
                  </span>
                </span>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="ml-8 mt-5 border-t border-border pt-4">
                <p className="text-sm leading-7 text-muted-foreground">{course.description}</p>
              </div>
            </details>
          ))}
        </div>

        <p className="mt-8 text-sm leading-6 text-muted-foreground">
          Durations are indicative course estimates. Actual delivery, session schedules and support depend on demand and facilitator availability. Contact the Hub to enquire about upcoming classes.
        </p>
      </section>
    </main>
  );
}

function TrainingPageContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  const [modal, setModal] = useState<{ kind: "course"; course: HubItem } | { kind: "register" } | null>(null);

  useEffect(() => {
    if (!modal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [modal]);

  return (
    <main id="main-content" className="hub-training-page">
      <section className="hub-training-hero" aria-labelledby="hub-training-title">
        <div className="hub-training-hero-overlay">
          <div className="site-container hub-training-hero-content">
            <h1 id="hub-training-title">Learn practical skills in the beauty industry</h1>
          </div>
        </div>
      </section>

      <section id="training-courses" className="site-container section-space hub-training-courses" aria-labelledby="hub-training-courses-title">
        <div className="hub-training-section-heading">
          <p className="eyebrow">Explore the learning areas</p>
          <h2 id="hub-training-courses-title">Practical skills for your next step</h2>
          <p>Explore the techniques and professional knowledge covered in the Hub's training sessions.</p>
        </div>
        <div className="hub-training-course-grid">
          {(page.items ?? []).map((course) => (
            <button
              type="button"
              className="hub-training-course-card"
              key={course.title}
              onClick={() => setModal({ kind: "course", course })}
              aria-label={`Read more about ${course.title}`}
            >
              {course.image ? (
                <span className="hub-training-course-image">
                  <img src={course.image} alt={course.imageAlt ?? course.title} loading="lazy" />
                  <span className="hub-training-course-image-overlay" aria-hidden="true" />
                  <span className="hub-training-course-more">More <ExternalLink aria-hidden="true" /></span>
                </span>
              ) : null}
              <span className="hub-training-course-copy">
                <span className="hub-training-course-title">{course.title}</span>
                <span className="hub-training-course-description">{course.description}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {modal ? (
        <div className="hub-training-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
          <section className="hub-training-modal" role="dialog" aria-modal="true" aria-labelledby="hub-training-modal-title">
            <button type="button" className="hub-training-modal-close" onClick={() => setModal(null)} aria-label="Close dialog"><X aria-hidden="true" /></button>
            {modal.kind === "course" ? (
              <div className="hub-training-course-detail">
                {modal.course.image ? <img src={modal.course.image} alt={modal.course.imageAlt ?? modal.course.title} /> : null}
                <p className="eyebrow">Training topic</p>
                <h2 id="hub-training-modal-title">{modal.course.title}</h2>
                <p>{modal.course.description}</p>
              </div>
            ) : (
              <div className="hub-training-registration">
                <p className="eyebrow">Training registration</p>
                <h2 id="hub-training-modal-title">Register your interest</h2>
                <p className="mb-5 text-sm leading-6 text-muted-foreground">Share your contact details and the skills you would like to develop. The Hub will follow up with available session information.</p>
                <EnquiryForm initialType="training" />
              </div>
            )}
          </section>
        </div>
      ) : null}
    </main>
  );
}

type ServiceModalState = { kind: "details" | "request"; service: HubItem; serviceCategory: string } | null;

const serviceIcons = [Scissors, Droplets, Palette, Sparkles, Hand, Palette, Crown];
const serviceCategories = [
  "Braids, twists and cornrows",
  "Washing, treatments and hair care",
  "Colouring and relaxing",
  "Dreadlocks and maintenance",
  "Nails",
  "Make-up",
  "Bridal, graduation, matric ball or engagement styling",
];

function ServicesPageContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  const [modal, setModal] = useState<ServiceModalState>(null);

  useEffect(() => {
    if (!modal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [modal]);

  const services = (page.items ?? []).flatMap((service) => service.title === "Nails and make-up"
    ? [
        { ...service, title: "Nail services", description: "Nail care and styling for everyday wear, celebrations and special occasions, based on the practitioner's offering." },
        { ...service, title: "Make-up artistry", description: "Make-up for everyday looks, celebrations, photographs and special occasions, with a consultation about the finish you want." },
      ]
    : [service]);

  return (
    <main id="main-content" className="hub-services-page">
      <section className="site-container hub-services-intro section-space">
        <h1 className="display-title gradient-text">{page.title.replace(/HAIR AND BEAUTY SERVICES/gi, "").trim()}</h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">{page.sectionText}</p>
      </section>

      <section className="hub-services-grid-section" aria-label="Available hair and beauty services">
        <div className="site-container section-space pt-0">
          <div className="hub-services-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Sparkles;
              const serviceCategory = serviceCategories[index] ?? "Other hair or beauty service";
              return (
                <article className="hub-service-card" key={service.title}>
                  <span className="hub-service-icon"><Icon aria-hidden="true" /></span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <div className="hub-service-card-actions">
                    <Button type="button" variant="outline" onClick={() => setModal({ kind: "details", service, serviceCategory })}>Learn more</Button>
                    <Button type="button" onClick={() => setModal({ kind: "request", service, serviceCategory })}>Request</Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-container hub-services-note">
        <p>Services are provided by independent practitioners. Availability, service details and pricing are confirmed directly with the practitioner.</p>
      </section>

      {modal ? (
        <div className="hub-service-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
          <section className="hub-service-modal" role="dialog" aria-modal="true" aria-labelledby="hub-service-modal-title">
            <button type="button" className="hub-service-modal-close" onClick={() => setModal(null)} aria-label="Close dialog"><X aria-hidden="true" /></button>
            {modal.kind === "details" ? (
              <div className="hub-service-modal-copy">
                <p className="eyebrow">Hair and beauty service</p>
                <h2 id="hub-service-modal-title">{modal.service.title}</h2>
                <p>{modal.service.description}</p>
                <p>Tell us what result you have in mind and your preferred date. The relevant independent practitioner will confirm suitability, availability and pricing.</p>
                <Button type="button" onClick={() => setModal({ ...modal, kind: "request" })}>Request this service</Button>
              </div>
            ) : (
              <div className="hub-service-modal-form">
                <p className="eyebrow">Service request</p>
                <h2 id="hub-service-modal-title">Request: {modal.service.title}</h2>
                <p className="mb-5 text-sm leading-6 text-muted-foreground">Your service selection is prefilled. Submit your details and the Hub will follow up using the existing enquiry process.</p>
                <EnquiryForm key={modal.serviceCategory} initialType="service" initialServiceCategory={modal.serviceCategory} />
              </div>
            )}
          </section>
        </div>
      ) : null}
    </main>
  );
}

function AboutPageContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <main id="main-content" className="hub-about-page">
      <section className="hub-about-hero" aria-label="Hair & Beauty Creative Hub">
        <div className="site-container">
          <img
            src={page.image ?? "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png"}
            alt={page.imageAlt ?? "Hair & Beauty Creative Hub collection"}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="site-container hub-about-blogs" aria-labelledby="hub-about-blogs-title">
        <div className="hub-about-section-heading">
          <p className="eyebrow">Ideas, care and community</p>
          <h1 id="hub-about-blogs-title">Stories from the Hub</h1>
          <p>Explore the people, practices and ideas shaping a confident beauty business.</p>
        </div>
        <div className="hub-about-blog-grid">
          {aboutBlogPosts.map((post) => (
            <article className="hub-about-blog-card" key={post.slug}>
              <img src={post.image} alt={post.imageAlt} loading="lazy" />
              <div className="hub-about-blog-card-content">
                <p className="hub-about-blog-category">{post.category}</p>
                <h2>{post.title}</h2>
                <p className="hub-about-blog-meta">
                  <time>{post.date}</time><span aria-hidden="true">·</span><span>{post.author}</span>
                </p>
                <p className="hub-about-blog-description">{post.description}</p>
                <a className="hub-about-read-more" href={`/about/blog/${post.slug}`}>
                  Read more <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="hub-about-testimonials" aria-labelledby="hub-about-testimonials-title">
        <div className="site-container">
          <div className="hub-about-section-heading">
            <p className="eyebrow">Community voices</p>
            <h2 id="hub-about-testimonials-title">A shared space to grow</h2>
            <p>Sample testimonial cards for the page layout.</p>
          </div>
          <div className="hub-about-testimonial-grid">
            {mockTestimonials.map((testimonial) => (
              <article
                className="hub-about-testimonial"
                key={testimonial.name}
                tabIndex={0}
                data-tooltip="Mock comment for UI/UX preview only. Replace with approved, verified customer feedback before connecting the official domain."
                aria-label={`Mock testimonial from ${testimonial.name}. ${testimonial.comment} This is placeholder content for UI/UX and must be replaced before the official domain is connected.`}
              >
                <div className="hub-about-testimonial-content">
                  <img src={testimonial.image} alt={testimonial.imageAlt} loading="lazy" />
                  <h3>{testimonial.name}</h3>
                  <p>“{testimonial.comment}”</p>
                </div>
              </article>
            ))}
          </div>
          <CommunityReviews />
        </div>
      </section>
    </main>
  );
}

function EditorialSection({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <section className="site-container section-space">
      <div className="hub-editorial-copy">
        <p className="eyebrow">{page.eyebrow}</p>
        <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
        <ExpandableCopy className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground"><p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
          {page.sectionText}
        </p></ExpandableCopy>
      </div>
    </section>
  );
}

function ItemGallery({ items }: { items: HubItem[] }) {
  return (
    <section className="site-container section-space pt-0">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <ImageCard key={item.title} item={item} />
        ))}
      </div>
      <ExpandableCopy className="mt-8 text-sm leading-6 text-muted-foreground"><p className="mt-8 text-sm leading-6 text-muted-foreground">
        Services and practitioner availability may vary.{" "}
        <Link to="/contact" className="font-semibold text-primary hover:underline">
          Send an enquiry
        </Link>{" "}
        with your preferred date so that the next step can be discussed.
      </p></ExpandableCopy>
    </section>
  );
}

function ImageCard({ item }: { item: HubItem }) {
  return (
    <article className="hub-image-card">
      {item.image ? (
        <div className="hub-photo-frame">
          <img src={item.image} alt={item.imageAlt ?? item.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
          <span className="hub-photo-title">{item.title}</span>
        </div>
      ) : null}
      <div className="p-5 sm:p-6">
        <h2 className="text-xl text-foreground">{item.title}</h2>
        <ExpandableCopy className="mt-2 text-sm leading-7 text-muted-foreground"><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p></ExpandableCopy>
      </div>
    </article>
  );
}

function ItemGrid({ items, list = false }: { items: HubItem[]; list?: boolean }) {
  return (
    <section className="bg-lavender-soft">
      <div className="site-container section-space">
        <div
          className={
            list ? "grid gap-4 md:grid-cols-2" : "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          }
        >
          {items.map((item) => (
            <article
              key={item.title}
              className={"hub-detail-card" + (list ? " hub-detail-card-list" : "")}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-pink-soft text-primary">
                <Sparkles aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-lg text-foreground">{item.title}</h2>
                <ExpandableCopy className="mt-2 text-sm leading-7 text-muted-foreground"><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p></ExpandableCopy>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ExpandableCopy className="text-sm text-muted-foreground"><p className="text-sm text-muted-foreground">
            Need help understanding which option fits?
          </p></ExpandableCopy>
          <Button asChild variant="outline" size="sm">
            <Link to="/contact">
              Talk to the Hub <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}

function WorkstationContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  const settings = useHubSettings();
  const prices = settings.workstations.prices.map((option) => ({
    ...option,
    note:
      defaultWorkstationPrices.find((defaultOption) => defaultOption.period === option.period)
        ?.note ?? "Ask the Hub about this rental period.",
  }));

  return (
    <>
      <section className="site-container section-space">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">The shared workspace</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
            <ExpandableCopy className="mt-5 text-base leading-8 text-muted-foreground"><p className="mt-5 text-base leading-8 text-muted-foreground">{page.sectionText}</p></ExpandableCopy>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">
              Workstation rental is subject to availability, approval and a written rental agreement. Renters operate their own independent businesses, manage their own clients and are responsible for their tools, products, licences and applicable business or professional requirements. Shared areas and equipment must be used responsibly; each renter is expected to maintain cleanliness, follow health and safety procedures, respect other practitioners and clients, and comply with the Hub’s operating rules. Rental fees must be paid in accordance with the agreed schedule. Deposits, cancellations, access hours, included facilities, damage, notice periods and any additional charges will be confirmed in the individual agreement before a booking is accepted. An enquiry alone does not reserve a workstation.
            </p>
            <img className="hub-workstation-editorial-image hub-workstation-mid-image" src="/images/IMG-20261207-WA0003.jpg" alt="Salon workstations with mirrors and styling chairs" loading="lazy" />
          </div>
          <div className="hub-capacity-card">
            <span className="font-display text-5xl text-primary">
              {settings.workstations.capacity}
            </span>
            <span className="text-sm font-medium leading-5 text-foreground">
              workstation
              <br />
              capacity
            </span>
          </div>
        </div>
      </section>

      <section className="bg-lavender-soft">
        <div className="site-container section-space">
          <SectionIntro
            eyebrow="Rental options"
            title="Choose the period that works for you."
            text="Prices shown below are the listed workstation rental rates. Confirm availability, inclusions and agreement terms with the Hub before making plans."
          />
          <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">
            Workstation rental is currently listed at R250 per day, R1,200 per week or R4,500 per month. The applicable rate and rental period are agreed before occupation. Renters should budget separately for their own stock, consumables, tools, transport, staffing and business overheads unless an item is expressly included in the written agreement. Any deposit, payment due date, late-payment arrangement, utilities or equipment charges, and applicable refunds will be disclosed before payment. The Hub will confirm the current rate, availability and what is included when responding to an enquiry; rates should not be treated as a confirmed booking or financial commitment until both parties agree in writing.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {prices.map((option) => (
              <article key={option.period} className="hub-price-card hub-price-card-large">
                <p className="eyebrow">{option.period}</p>
                <p className="mt-4 font-display text-4xl text-primary">
                  R{option.price.toLocaleString("en-ZA")}
                </p>
                <ExpandableCopy className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground"><p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">
                  {option.note}
                </p></ExpandableCopy>
                <Button asChild variant="outline" className="mt-6 w-full">
                  <Link to="/contact" search={{ type: "workstation_rental" }}>
                    Enquire about {option.period.toLowerCase()} rental{" "}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
          <img className="hub-workstation-editorial-image hub-workstation-final-image" src="/images/IMG-20261207-WA0008.jpg" alt="Additional view of the salon workstation environment" loading="lazy" />
        </div>
      </section>

      {page.items ? (
        <section className="site-container section-space">
          <SectionIntro
            eyebrow="What the shared environment offers"
            title="A place to focus on your work."
            text="The workstation model combines shared facilities with independent business ownership and clear professional expectations."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {page.items.map((item) => (
              <article key={item.title} className="hub-detail-card">
                <span className="grid size-10 place-items-center rounded-xl bg-pink-soft text-primary">
                  <Check aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg text-foreground">{item.title}</h3>
                  <ExpandableCopy className="mt-2 text-sm leading-7 text-muted-foreground"><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p></ExpandableCopy>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <WorkstationPhotoCarousel />
    </>
  );
}


const originalWorkstationPhotos = [
  { src: "/IMG-20261123-WA3158.jpg", alt: "Original workstation page photograph" },
  { src: "/IMG-20261123-WA6292.jpg", alt: "Original workstation facilities photograph" },
  { src: "/IMG-20261123-WA8662.jpg", alt: "Original additional workstation photograph" },
];

function WorkstationPhotoCarousel() {
  const [active, setActive] = useState(0);
  const photo = originalWorkstationPhotos[active];
  const count = originalWorkstationPhotos.length;
  const move = (amount: number) => setActive((current) => (current + amount + count) % count);

  return (
    <section className="site-container section-space hub-workstation-photo-carousel" aria-labelledby="workstation-photo-carousel-title" aria-roledescription="carousel">
      <h2 id="workstation-photo-carousel-title" className="text-center text-3xl text-foreground md:text-4xl">Explore the workspace</h2>
      <div className="mx-auto mt-6 max-w-4xl" aria-live="polite">
        <figure className="hub-workstation-carousel-frame">
          <img src={photo.src} alt={photo.alt} loading="lazy" />
        </figure>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <Button type="button" variant="outline" onClick={() => move(-1)} aria-label="Previous workstation photo">
            <ArrowRight className="rotate-180" aria-hidden="true" /> Previous
          </Button>
          <span className="text-sm font-semibold tabular-nums text-muted-foreground">{active + 1} / {count}</span>
          <Button type="button" variant="outline" onClick={() => move(1)} aria-label="Next workstation photo">
            Next <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function FaqContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  const settings = useHubSettings();

  return (
    <section className="site-container section-space">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">{page.sectionTitle}</p>
        <ExpandableCopy className="mt-3 leading-7 text-muted-foreground"><p className="mt-3 leading-7 text-muted-foreground">{page.sectionText}</p></ExpandableCopy>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {settings.faqs.map((item) => (
            <details key={item.question} className="hub-faq-item group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left text-lg font-semibold text-foreground marker:hidden">
                <span>{item.question}</span>
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-pink-soft text-primary transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pt-4 pr-8 text-sm leading-7 text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
        <ExpandableCopy className="mt-8 text-sm text-muted-foreground"><p className="mt-8 text-sm text-muted-foreground">
          Still have a question?{" "}
          <Link to="/contact" className="font-semibold text-primary hover:underline">
            Contact the Hub.
          </Link>
        </p></ExpandableCopy>
      </div>
    </section>
  );
}

function NoticePanel({ notice }: { notice: { title: string; body: string } }) {
  return (
    <section className="site-container pb-12 md:pb-16">
      <aside className="hub-notice" aria-label={notice.title}>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-primary">
          <ShieldCheck aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold text-foreground">{notice.title}</h2>
          <ExpandableCopy className="mt-2 text-sm leading-7 text-muted-foreground"><p className="mt-2 text-sm leading-7 text-muted-foreground">{notice.body}</p></ExpandableCopy>
        </div>
      </aside>
    </section>
  );
}

function PageCallToAction({
  pageKey,
  label,
  text,
}: {
  pageKey: PageKey;
  label: string;
  text: string;
}) {
  return (
    <section className="bg-pink-soft">
      <div className="site-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-14">
        <div className="max-w-3xl">
          <p className="eyebrow">Take the next step</p>
          <h2 className="mt-3 text-2xl text-foreground md:text-3xl">{label}</h2>
          <ExpandableCopy className="mt-3 text-sm leading-7 text-muted-foreground"><p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p></ExpandableCopy>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link to="/contact" search={{ type: enquiryTypeByPage[pageKey] }}>
            Contact the Hub <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function ContactContent({
  page,
  initialType,
}: {
  page: (typeof hubPages)[PageKey];
  initialType?: EnquiryType;
}) {
  const settings = useHubSettings();
  const contact = contactLinks(settings);

  return (
    <section className="site-container section-space">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
          <ExpandableCopy className="mt-4 max-w-md leading-7 text-muted-foreground"><p className="mt-4 max-w-md leading-7 text-muted-foreground">{page.sectionText}</p></ExpandableCopy>

          <div className="mt-8 grid gap-5 border-t border-border pt-6">
            <ContactDetail icon={<BuildingMark />} label="Operated by" value={contact.operator} />
            <ContactDetail
              icon={<MapPin aria-hidden="true" />}
              label="Visit us"
              value={contact.address}
              href={contact.mapHref}
              external
            />
            <ContactDetail
              icon={<Mail aria-hidden="true" />}
              label="Email"
              value={contact.email}
              href={"mailto:" + contact.email}
            />
            <ContactDetail
              icon={<Phone aria-hidden="true" />}
              label="Telephone"
              value={contact.phone}
              href={contact.phoneHref}
            />
            <ContactDetail
              icon={<MessageCircle aria-hidden="true" />}
              label="WhatsApp"
              value={contact.whatsapp}
              href={contact.whatsappHref}
              external
            />
            <ContactDetail
              icon={<CalendarDays aria-hidden="true" />}
              label="Opening hours"
              value={contact.hours + " · " + contact.hoursNote}
            />
          </div>
          <a
            href={contact.mapHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View location on map <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <EnquiryForm initialType={initialType} />
      </div>
    </section>
  );
}

function BuildingMark() {
  return <Store aria-hidden="true" />;
}

function ContactDetail({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-pink-soft text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <ExpandableCopy className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </p></ExpandableCopy>
        {href ? (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="mt-1 inline-block break-words text-sm leading-6 text-foreground transition-colors hover:text-primary hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm leading-6 text-foreground">{value}</p>
        )}
      </div>
    </div>
  );
}
