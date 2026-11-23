import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  hubContact,
  hubPages,
  workstationCapacity,
  workstationPrices,
  type HubItem,
  type PageKey,
} from "@/lib/hub-content";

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
  { label: "FAQs", to: "/faq" },
] as const;

export function HubLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="site-container flex min-h-[4.75rem] items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label="Hair & Beauty Creative Hub home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-rotate-3">
            <Scissors aria-hidden="true" className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold tracking-tight text-foreground">
              Hair &amp; Beauty
            </span>
            <span className="block text-sm text-muted-foreground">Creative Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {primaryNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-primary" }}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
          <details className="nav-more group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              More{" "}
              <ChevronDown
                aria-hidden="true"
                className="size-4 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="absolute right-0 z-50 mt-3 grid min-w-56 gap-1 rounded-xl border border-border bg-popover p-2 shadow-xl">
              {moreNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
          <Button asChild size="sm" className="ml-1">
            <Link to="/contact">Contact the Hub</Link>
          </Button>
        </nav>

        <Button
          className="lg:hidden"
          size="icon"
          variant="outline"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          className="site-container grid gap-1 border-t border-border py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          {[...primaryNav, ...moreNav, { label: "Contact", to: "/contact" }].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-hub-footer text-hub-footer-foreground">
      <div className="site-container grid gap-10 py-12 md:grid-cols-2 md:py-16 xl:grid-cols-[1.25fr_0.8fr_0.8fr_1.2fr]">
        <div className="max-w-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-3 font-semibold text-hub-footer-foreground"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-hub-footer-foreground/10 text-accent-pink">
              <Scissors aria-hidden="true" className="size-5" />
            </span>
            <span>
              Hair &amp; Beauty
              <br />
              Creative Hub
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-hub-footer-foreground/75">
            A place to work, learn and grow your beauty business. Shared facilities, independent
            talent and practical business development in Belgravia, East London.
          </p>
          <p className="mt-4 text-xs leading-5 text-hub-footer-foreground/55">
            Operated by {hubContact.operator}.
          </p>
        </div>

        <FooterLinks
          title="Explore"
          links={[
            { label: "About the Hub", to: "/about" },
            { label: "Hair & beauty services", to: "/services" },
            { label: "Workstation rental", to: "/workstations" },
            { label: "Training", to: "/training" },
          ]}
        />

        <FooterLinks
          title="Grow and connect"
          links={[
            { label: "Business support", to: "/business-support" },
            { label: "Branding", to: "/branding" },
            { label: "Mentorship", to: "/mentorship" },
            { label: "Partnerships", to: "/partnerships" },
            { label: "Health & safety", to: "/health-safety" },
            { label: "FAQs", to: "/faq" },
          ]}
        />

        <div>
          <h2 className="text-sm font-semibold tracking-wide">Visit or contact us</h2>
          <a
            className="mt-4 flex items-start gap-3 text-sm leading-6 text-hub-footer-foreground/80 transition-colors hover:text-hub-footer-foreground"
            href={hubContact.mapHref}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-pink" />
            <span>{hubContact.address}</span>
          </a>
          <a
            className="mt-3 flex items-center gap-3 text-sm text-hub-footer-foreground/80 hover:text-hub-footer-foreground"
            href={"mailto:" + hubContact.email}
          >
            <Mail aria-hidden="true" className="size-4 text-accent-pink" />
            {hubContact.email}
          </a>
          <a
            className="mt-3 flex items-center gap-3 text-sm text-hub-footer-foreground/80 hover:text-hub-footer-foreground"
            href={hubContact.phoneHref}
          >
            <Phone aria-hidden="true" className="size-4 text-accent-pink" />
            {hubContact.phone}
          </a>
          <a
            className="mt-3 flex items-center gap-3 text-sm text-hub-footer-foreground/80 hover:text-hub-footer-foreground"
            href={hubContact.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" className="size-4 text-accent-pink" />
            WhatsApp {hubContact.whatsapp}
          </a>
          <p className="mt-4 flex items-center gap-2 text-xs text-hub-footer-foreground/65">
            <Clock3 aria-hidden="true" className="size-4" />
            {hubContact.hours} · {hubContact.hoursNote}
          </p>
          <Button asChild variant="secondary" size="sm" className="mt-5">
            <Link to="/contact">
              Send an enquiry <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="border-t border-hub-footer-foreground/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs text-hub-footer-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} Hair &amp; Beauty Creative Hub · Ngebe Holdings (Pty) Ltd
          </span>
          <span>Belgravia, East London (KuGompo), Eastern Cape</span>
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
              className="text-sm text-hub-footer-foreground/70 transition-colors hover:text-hub-footer-foreground"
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
  return (
    <main id="main-content">
      <section className="hub-home-hero overflow-hidden">
        <div className="site-container grid items-center gap-10 py-12 md:grid-cols-[0.92fr_1.08fr] md:py-16 lg:gap-16 lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow">A shared salon and business-development hub</p>
            <h1 className="display-title mt-5 max-w-2xl text-primary">
              A place to work, learn and grow your beauty business.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Shared salon facilities, independent hair and beauty professionals, practical learning
              and business support — brought together in Belgravia, East London.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/services">
                  Find a service <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/workstations">Rent a workstation</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 text-primary" /> Belgravia, East London
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 aria-hidden="true" className="size-4 text-primary" /> Mon–Sat, 08:00–18:00
              </span>
            </div>
          </div>

          <figure className="hub-hero-visual relative">
            <img
              src="/images/hub-hero.webp"
              alt="Hair and beauty professional working in a bright salon"
              className="hub-hero-image aspect-[5/4] w-full object-cover md:aspect-[4/3]"
              fetchPriority="high"
            />
            <figcaption className="hub-hero-caption">
              <span className="grid size-11 place-items-center rounded-full bg-pink-soft text-primary">
                <Scissors aria-hidden="true" className="size-5" />
              </span>
              <span>
                <strong className="block text-sm text-foreground">Work. Learn. Grow.</strong>
                <span className="mt-1 block text-xs text-muted-foreground">
                  A shared place for independent beauty businesses.
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-border bg-white">
        <div className="site-container grid gap-5 py-6 sm:grid-cols-3 sm:gap-8">
          <StatPoint value={String(workstationCapacity)} label="workstation capacity" />
          <StatPoint value="R250" label="daily workstation rental" />
          <StatPoint value="3 options" label="daily, weekly and monthly rental" />
        </div>
      </section>

      <section className="site-container section-space">
        <SectionIntro
          eyebrow="Find your place here"
          title="One hub. Different ways to move forward."
          text="Whether you are looking for a service, a professional place to work or support for your next business step, start with the area that fits."
        />
        <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <HomeOffering
            image="/images/braiding-session.webp"
            alt="A hair professional braiding a client's hair"
            icon={<Scissors aria-hidden="true" />}
            title="Hair and beauty services"
            description="Explore hair styling, braids, loc care, treatments, nails, make-up and occasion styling through independent practitioners."
            to="/services"
          />
          <HomeOffering
            image="/images/shared-salon.webp"
            alt="Shared salon styling stations and mirrors"
            icon={<Store aria-hidden="true" />}
            title="Workstation rental"
            description="Run your own brand in a shared salon environment, with daily, weekly and monthly rental options."
            to="/workstations"
          />
          <HomeOffering
            image="/images/training-workshop.webp"
            alt="A practical hair and beauty workshop"
            icon={<GraduationCap aria-hidden="true" />}
            title="Training and learning"
            description="Explore practical workshops, masterclasses and business learning for the beauty sector."
            to="/training"
          />
          <HomeOffering
            image="/images/hub-hero.webp"
            alt="Beauty professional working with a client"
            icon={<BriefcaseBusiness aria-hidden="true" />}
            title="Business support"
            description="Build stronger business foundations through guidance on planning, pricing, profiles and funding readiness."
            to="/business-support"
          />
          <HomeOffering
            image="/images/nail-artistry.webp"
            alt="Nail professional providing a beauty service"
            icon={<Palette aria-hidden="true" />}
            title="Branding and creative support"
            description="Clarify your brand, present your work and plan more consistent customer communications."
            to="/branding"
          />
          <HomeOffering
            image="/images/training-workshop.webp"
            alt="Beauty professionals learning together"
            icon={<Handshake aria-hidden="true" />}
            title="Mentorship and partnerships"
            description="Explore learning, collaboration and market-access opportunities with relevant partners."
            to="/mentorship"
          />
        </div>
      </section>

      <section className="bg-lavender-soft">
        <div className="site-container grid gap-10 section-space lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="eyebrow">A shared model</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">
              Independent businesses. A connected place to grow.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              Practitioners using the Hub operate independently under their own business names. The
              shared environment is designed to make professional facilities, peer connection and
              selected development support more accessible — while each practitioner remains
              responsible for their own services and clients.
            </p>
            <Button asChild variant="link" className="mt-4 h-auto px-0">
              <Link to="/about">
                Learn about the Hub <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ValuePoint
              icon={<Scissors aria-hidden="true" />}
              title="Work"
              text="A professional setting for your craft and your clients."
            />
            <ValuePoint
              icon={<BookOpen aria-hidden="true" />}
              title="Learn"
              text="Practical skills, shared knowledge and business learning."
            />
            <ValuePoint
              icon={<Users aria-hidden="true" />}
              title="Grow"
              text="Connections and guidance for your next business step."
            />
          </div>
        </div>
      </section>

      <section className="site-container section-space">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="Work from the Hub"
            title="A workstation that fits your rhythm."
            text="Choose a rental period and ask us about availability. Capacity is 15 workstations."
          />
          <Button asChild variant="outline" className="shrink-0">
            <Link to="/workstations">
              View workstation details <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {workstationPrices.map((option) => (
            <article key={option.period} className="hub-price-card">
              <p className="eyebrow">{option.period} rental</p>
              <p className="mt-3 font-display text-4xl text-primary">
                R{option.price.toLocaleString("en-ZA")}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{option.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-pink-soft">
        <div className="site-container grid gap-8 section-space md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">For organisations and collaborators</p>
            <h2 className="mt-3 max-w-3xl text-3xl text-foreground md:text-4xl">
              Bring skills, resources and opportunity into the same room.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              Training institutions, product brands, businesses and development organisations are
              welcome to discuss practical ways to collaborate.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/partnerships">
              Explore partnerships <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="site-container section-space">
        <div className="hub-contact-band">
          <div>
            <p className="eyebrow">Find us in Belgravia</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">
              Start with a conversation.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{hubContact.address}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {hubContact.hours} · {hubContact.hoursNote}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Button asChild size="lg">
              <Link to="/contact">
                Contact the Hub <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={hubContact.mapHref} target="_blank" rel="noreferrer">
                Get directions <MapPin aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatPoint({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-4 sm:justify-center">
      <span className="font-display text-3xl text-primary">{value}</span>
      <span className="max-w-32 text-xs font-medium leading-5 text-muted-foreground">{label}</span>
    </div>
  );
}

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight text-foreground md:text-4xl">{title}</h2>
      <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}

function HomeOffering({
  image,
  alt,
  icon,
  title,
  description,
  to,
}: {
  image: string;
  alt: string;
  icon: ReactNode;
  title: string;
  description: string;
  to:
    "/services" | "/workstations" | "/training" | "/business-support" | "/branding" | "/mentorship";
}) {
  return (
    <Link to={to} className="hub-offering-card group">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="p-5 sm:p-6">
        <span className="grid size-10 place-items-center rounded-xl bg-pink-soft text-primary">
          {icon}
        </span>
        <h3 className="mt-4 text-xl text-foreground">{title}</h3>
        <p className="mt-2 min-h-14 text-sm leading-6 text-muted-foreground">{description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Explore{" "}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

function ValuePoint({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="hub-value-point">
      <span className="text-primary">{icon}</span>
      <h3 className="mt-3 text-xl text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}

export function HubPage({ pageKey }: { pageKey: PageKey }) {
  const page = hubPages[pageKey];

  return (
    <main id="main-content">
      <section className="hub-page-hero">
        <div className="site-container grid items-center gap-9 py-10 md:grid-cols-[1fr_0.9fr] md:py-14 lg:gap-16 lg:py-16">
          <div className="max-w-2xl">
            <nav
              className="flex items-center gap-2 text-xs font-medium text-muted-foreground"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-foreground">
                {page.navLabel}
              </span>
            </nav>
            <p className="eyebrow mt-8">{page.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl leading-[1.08] tracking-tight text-primary md:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              {page.description}
            </p>
          </div>
          <figure className="hub-page-visual">
            <img
              src={page.image ?? "/images/hub-hero.webp"}
              alt={page.imageAlt ?? "Hair and beauty professionals at work"}
              className="aspect-[5/4] w-full object-cover"
              fetchPriority="high"
            />
            <figcaption className="flex items-center justify-between gap-3 border-t border-border bg-white px-4 py-3 text-xs text-muted-foreground">
              <span>Hair &amp; Beauty Creative Hub</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="size-3.5 text-primary" /> East London
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {page.layout === "pricing" ? <WorkstationContent page={page} /> : null}
      {page.layout === "faq" ? <FaqContent page={page} /> : null}
      {page.layout === "contact" ? <ContactContent page={page} /> : null}
      {page.layout === "gallery" && page.items ? <ItemGallery items={page.items} /> : null}
      {page.layout === "editorial" || page.layout === "grid" || page.layout === "list" ? (
        <>
          <EditorialSection page={page} />
          {page.items ? <ItemGrid items={page.items} list={page.layout === "list"} /> : null}
        </>
      ) : null}
      {page.notice ? <NoticePanel notice={page.notice} /> : null}
      {page.ctaLabel && page.ctaText ? (
        <PageCallToAction label={page.ctaLabel} text={page.ctaText} />
      ) : null}
    </main>
  );
}

function EditorialSection({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <section className="site-container section-space">
      <div className="hub-editorial-copy">
        <p className="eyebrow">{page.eyebrow}</p>
        <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
          {page.sectionText}
        </p>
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
      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        Services and practitioner availability may vary.{" "}
        <Link to="/contact" className="font-semibold text-primary hover:underline">
          Send an enquiry
        </Link>{" "}
        with your preferred date so that the next step can be discussed.
      </p>
    </section>
  );
}

function ImageCard({ item }: { item: HubItem }) {
  return (
    <article className="hub-image-card">
      {item.image ? (
        <img
          src={item.image}
          alt={item.imageAlt ?? item.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover"
        />
      ) : null}
      <div className="p-5 sm:p-6">
        <h2 className="text-xl text-foreground">{item.title}</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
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
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Need help understanding which option fits?
          </p>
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

function WorkstationContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <>
      <section className="site-container section-space">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">The shared workspace</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{page.sectionText}</p>
          </div>
          <div className="hub-capacity-card">
            <span className="font-display text-5xl text-primary">{workstationCapacity}</span>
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
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {workstationPrices.map((option) => (
              <article key={option.period} className="hub-price-card hub-price-card-large">
                <p className="eyebrow">{option.period}</p>
                <p className="mt-4 font-display text-4xl text-primary">
                  R{option.price.toLocaleString("en-ZA")}
                </p>
                <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">
                  {option.note}
                </p>
                <Button asChild variant="outline" className="mt-6 w-full">
                  <Link to="/contact">
                    Enquire about {option.period.toLowerCase()} rental{" "}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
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
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

function FaqContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <section className="site-container section-space">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">{page.sectionTitle}</p>
        <p className="mt-3 leading-7 text-muted-foreground">{page.sectionText}</p>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {(page.faqs ?? []).map((item) => (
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
        <p className="mt-8 text-sm text-muted-foreground">
          Still have a question?{" "}
          <Link to="/contact" className="font-semibold text-primary hover:underline">
            Contact the Hub.
          </Link>
        </p>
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
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{notice.body}</p>
        </div>
      </aside>
    </section>
  );
}

function PageCallToAction({ label, text }: { label: string; text: string }) {
  return (
    <section className="bg-pink-soft">
      <div className="site-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-14">
        <div className="max-w-3xl">
          <p className="eyebrow">Take the next step</p>
          <h2 className="mt-3 text-2xl text-foreground md:text-3xl">{label}</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link to="/contact">
            Contact the Hub <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function ContactContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = [
      "Name: " + String(formData.get("name") ?? ""),
      "Phone: " + String(formData.get("phone") ?? ""),
      "Email: " + String(formData.get("email") ?? ""),
      "Enquiry type: " + String(formData.get("topic") ?? ""),
      "Message: " + String(formData.get("message") ?? ""),
    ];
    const subject = encodeURIComponent("Hair & Beauty Creative Hub enquiry");
    const body = encodeURIComponent(fields.join("\n"));
    window.location.href = "mailto:" + hubContact.email + "?subject=" + subject + "&body=" + body;
  }

  return (
    <section className="site-container section-space">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">{page.sectionText}</p>

          <div className="mt-8 grid gap-5 border-t border-border pt-6">
            <ContactDetail
              icon={<BuildingMark />}
              label="Operated by"
              value={hubContact.operator}
            />
            <ContactDetail
              icon={<MapPin aria-hidden="true" />}
              label="Visit us"
              value={hubContact.address}
              href={hubContact.mapHref}
              external
            />
            <ContactDetail
              icon={<Mail aria-hidden="true" />}
              label="Email"
              value={hubContact.email}
              href={"mailto:" + hubContact.email}
            />
            <ContactDetail
              icon={<Phone aria-hidden="true" />}
              label="Telephone"
              value={hubContact.phone}
              href={hubContact.phoneHref}
            />
            <ContactDetail
              icon={<MessageCircle aria-hidden="true" />}
              label="WhatsApp"
              value={hubContact.whatsapp}
              href={hubContact.whatsappHref}
              external
            />
            <ContactDetail
              icon={<CalendarDays aria-hidden="true" />}
              label="Opening hours"
              value={hubContact.hours + " · " + hubContact.hoursNote}
            />
          </div>
          <a
            href={hubContact.mapHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View location on map <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="hub-contact-form">
          <div>
            <p className="eyebrow">General enquiry</p>
            <h3 className="mt-2 text-2xl text-foreground">How can we help?</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Complete the details below. Your email application will open with the enquiry prepared
              for you to review and send.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Full name" name="name" required autoComplete="name" />
            <FormField label="Phone number" name="phone" type="tel" autoComplete="tel" />
          </div>
          <FormField
            label="Email address"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
          <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="contact-topic">
            What is your enquiry about?
            <select
              id="contact-topic"
              name="topic"
              required
              defaultValue=""
              className="hub-form-control"
            >
              <option value="" disabled>
                Choose an enquiry type
              </option>
              <option value="Hair and beauty service">Hair and beauty service</option>
              <option value="Workstation rental">Workstation rental</option>
              <option value="Training">Training and skills development</option>
              <option value="Business support">Business support</option>
              <option value="Branding and content">Branding and content</option>
              <option value="Mentorship and market access">Mentorship and market access</option>
              <option value="Partnership">Partnership</option>
              <option value="Health and safety">Health and safety</option>
              <option value="General contact">Something else</option>
            </select>
          </label>
          <label
            className="grid gap-2 text-sm font-medium text-foreground"
            htmlFor="contact-message"
          >
            Message
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className="hub-form-control min-h-32 resize-y py-3"
              placeholder="Tell us what you need, the service or support you are interested in, and any useful dates."
            />
          </label>
          <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-5 text-muted-foreground">
              Nothing is sent automatically. Your email app opens so you can review and send the
              message.
            </p>
            <Button type="submit">
              Prepare email enquiry <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        </form>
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
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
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

function FormField({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor={"contact-" + name}>
      {label}
      <input
        id={"contact-" + name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="hub-form-control"
      />
    </label>
  );
}
