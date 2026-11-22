import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Menu,
  Scissors,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  hubPages,
  pageHead,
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
  { label: "Branding & content", to: "/creative-studio" },
  { label: "Mentorship", to: "/mentorship" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "Health & safety", to: "/health-safety" },
  { label: "FAQs", to: "/faq" },
] as const;

const contactEmail = "info@cseh.co.za";

const productHeroImages: Record<PageKey, { src: string; alt: string }> = {
  about: { src: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png", alt: "Purple and gold hair and beauty product collection" },
  services: { src: "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png", alt: "Elegant pink and gold makeup product set" },
  workstations: { src: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png", alt: "Purple and gold hair and beauty product collection" },
  training: { src: "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png", alt: "Elegant pink and gold makeup product set" },
  businessSupport: { src: "/Luxury%20Purple%20and%20Gold%20Lipstick%20Duo-3.png", alt: "Luxury purple and gold lipstick duo" },
  creativeStudio: { src: "/Luxury%20Purple%20and%20Gold%20Lipstick%20Duo-3.png", alt: "Luxury purple and gold lipstick duo" },
  mentorship: { src: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png", alt: "Purple and gold hair and beauty product collection" },
  partnerships: { src: "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png", alt: "Elegant pink and gold makeup product set" },
  healthSafety: { src: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png", alt: "Purple and gold hair and beauty product collection" },
  faq: { src: "/Luxury%20Purple%20and%20Gold%20Lipstick%20Duo-3.png", alt: "Luxury purple and gold lipstick duo" },
  contact: { src: "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png", alt: "Elegant pink and gold makeup product set" },
};

export function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="site-container flex min-h-18 items-center justify-between gap-4">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Hair & Beauty Creative Hub home">
          <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
            <Scissors aria-hidden="true" className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold text-foreground">Hair & Beauty</span>
            <span className="block text-sm text-muted-foreground">Creative Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {primaryNav.map((item) => (
            <Link key={item.to} to={item.to} className="text-sm font-medium text-foreground transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary">
              More <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className="absolute right-0 z-40 mt-3 grid min-w-56 gap-1 rounded-md border border-border bg-popover p-2 shadow-lg">
              {moreNav.map((item) => (
                <Link key={item.to} to={item.to} className="rounded-sm px-3 py-2 text-sm text-foreground hover:bg-muted">
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
          <Button asChild size="sm">
            <Link to="/contact">Contact</Link>
          </Button>
        </nav>

        <Button
          className="xl:hidden"
          size="icon"
          variant="outline"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {menuOpen && (
        <nav className="site-container grid gap-1 border-t border-border py-3 xl:hidden" aria-label="Mobile navigation">
          {[...primaryNav, ...moreNav, { label: "Contact", to: "/contact" }].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="rounded-sm px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-hub-footer text-hub-footer-foreground">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-16">
        <div className="max-w-xs">
          <Link to="/" className="inline-flex items-center gap-3 font-semibold">
            <span className="grid size-10 place-items-center rounded-md bg-hub-footer-foreground/10 text-accent-pink">
              <Scissors aria-hidden="true" className="size-5" />
            </span>
            <span>Hair & Beauty<br />Creative Hub</span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-hub-footer-foreground/75">
            A shared place for beauty professionals to work, learn, and grow.
          </p>
        </div>
        <FooterLinks title="Explore" links={[
          { label: "About the Hub", to: "/about" },
          { label: "Hair & beauty services", to: "/services" },
          { label: "Workstations", to: "/workstations" },
        ]} />
        <FooterLinks title="Grow" links={[
          { label: "Training", to: "/training" },
          { label: "Business support", to: "/business-support" },
          { label: "Mentorship", to: "/mentorship" },
        ]} />
        <div>
          <h2 className="text-sm font-semibold">Get in touch</h2>
          <a className="mt-3 inline-block text-sm text-hub-footer-foreground/80 transition-colors hover:text-hub-footer-foreground" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <p className="mt-3 text-sm leading-6 text-hub-footer-foreground/75">66 Belgravia Crescent<br />Belgravia, East London (KuGompo)<br />Eastern Cape, South Africa</p><a className="mt-3 block text-sm text-hub-footer-foreground/80 hover:text-hub-footer-foreground" href="tel:+27825476265">082 547 6265</a><a className="mt-2 block text-sm text-hub-footer-foreground/80 hover:text-hub-footer-foreground" href="https://wa.me/27677872568">WhatsApp 067 787 2568</a><p className="mt-3 text-xs text-hub-footer-foreground/65">Daily 08:00–18:00 · Closed Sundays</p>
          <Button asChild variant="secondary" size="sm" className="mt-5">
            <Link to="/contact">Send an enquiry <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
      <div className="border-t border-hub-footer-foreground/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs text-hub-footer-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Hair & Beauty Creative Hub</span>
          <Link to="/faq" className="transition-colors hover:text-hub-footer-foreground">Frequently asked questions</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: readonly { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 grid gap-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm text-hub-footer-foreground/75 transition-colors hover:text-hub-footer-foreground">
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
    <main>
      <section className="site-container grid min-h-[620px] items-center gap-10 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-16 lg:min-h-[680px]">
        <div className="max-w-xl py-4">
          <p className="eyebrow">A shared space for beauty professionals</p>
          <h1 className="display-title mt-5 text-primary">A place to work, learn & grow your beauty business.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
            A shared salon and creative business hub for independent beauty professionals, practical learning and business growth.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/services">Find a Service <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/workstations">Rent a Workstation</Link>
            </Button>
          </div>
          <p className="mt-7 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-4 text-accent-pink" />
            Daily workstation rental from <span className="font-semibold text-foreground">R250</span>
          </p>
        </div>
        <figure className="relative">
          <img
            src="/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png"
            alt="Purple and gold hair and beauty product collection"
            className="aspect-[4/3] w-full bg-white object-contain md:aspect-[5/4]"
            fetchPriority="high"
          />
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
            <span>66 Belgravia Crescent · East London</span>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <span>01 / 03</span>
          </figcaption>
        </figure>
      </section>

      <section className="bg-lavender-soft">
        <div className="site-container section-space">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Find your place here</p>
              <h2 className="mt-3 text-3xl text-foreground md:text-4xl">A good place to begin.</h2>
            </div>
            <p className="max-w-md leading-7 text-muted-foreground">Discover independent hair and beauty professionals, flexible salon workspaces, practical training and business support.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <HomeOffering image="/images/braiding-session.webp" alt="Braiding in progress" title="Beauty services" description="Find hair and beauty care from professionals who take pride in their craft." to="/services" />
            <HomeOffering image="/images/shared-salon.webp" alt="Salon workstation" title="A place to work" description="Explore a professional salon workspace with flexible rental options." to="/workstations" />
            <HomeOffering image="/images/training-workshop.webp" alt="Practical salon workshop" title="Room to grow" description="Discover training, business support, mentorship, and more." to="/training" />
          </div>
        </div>
      </section>

      <section className="site-container section-space">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="eyebrow">The Hub</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">Work. Learn. Grow.</h2>
            <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
              The Hub brings workspace, practical skills development and business support together to help independent professionals access facilities, strengthen their businesses and reach new markets.
            </p>
            <Button asChild variant="link" className="mt-4 h-auto px-0">
              <Link to="/about">Meet the Hub <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ValuePoint icon={<Scissors aria-hidden="true" />} title="Work" text="A professional setting for your craft." />
            <ValuePoint icon={<BookOpen aria-hidden="true" />} title="Learn" text="Practical skills and shared knowledge." />
            <ValuePoint icon={<Users aria-hidden="true" />} title="Grow" text="Support and connection for your next step." />
          </div>
        </div>
      </section>

      <section className="bg-pink-soft">
        <div className="site-container flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="mt-3 text-3xl text-foreground">Your next step starts here.</h2>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">Get in touch <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </main>
  );
}

function HomeOffering({ image, alt, title, description, to }: { image: string; alt: string; title: string; description: string; to: "/services" | "/workstations" | "/training" }) {
  return (
    <Link to={to} className="group overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/40">
      <img src={image} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <div className="p-5">
        <h3 className="text-xl text-foreground">{title}</h3>
        <p className="mt-2 min-h-14 text-sm leading-6 text-muted-foreground">{description}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Explore <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function ValuePoint({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="border-t-2 border-accent-pink py-4">
      <span className="text-primary">{icon}</span>
      <h3 className="mt-3 text-xl text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}

export function HubPage({ pageKey }: { pageKey: PageKey }) {
  const page = hubPages[pageKey];

  return (
    <main>
      <section className="bg-background">
        <div className="site-container grid min-h-[520px] items-center gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="transition-colors hover:text-primary">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-foreground">{page.navLabel}</span>
            </div>
            <p className="eyebrow mt-8">{page.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-primary md:text-6xl">{page.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{page.description}</p>
          </div>
          <figure className="flex min-h-[300px] items-center justify-center bg-white md:min-h-[420px]">
            <img
              src={productHeroImages[pageKey].src}
              alt={productHeroImages[pageKey].alt}
              className="max-h-[440px] w-full object-contain"
              fetchPriority="high"
            />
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
    </main>
  );
}

function EditorialSection({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <section className="site-container section-space">
      <div className={`grid gap-9 lg:items-center ${page.image ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
        {page.image ? (
          <img src={page.image} alt={page.imageAlt ?? "Beauty professionals at work"} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover" />
        ) : null}
        <div className="max-w-2xl">
          <p className="eyebrow">{page.eyebrow}</p>
          <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
          <p className="mt-4 leading-7 text-muted-foreground">{page.sectionText}</p>
          {pageKeyForSection(page) ? (
            <Button asChild variant="link" className="mt-4 h-auto px-0">
              <Link to="/contact">Ask us about it <ArrowRight aria-hidden="true" /></Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function pageKeyForSection(page: (typeof hubPages)[PageKey]) {
  return page.layout !== "list";
}

function ItemGallery({ items }: { items: HubItem[] }) {
  return (
    <section className="site-container section-space pt-0">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => <ImageCard key={item.title} item={item} />)}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Services and availability may vary. <Link to="/contact" className="font-semibold text-primary hover:underline">Send an enquiry</Link> to find out more.</p>
    </section>
  );
}

function ImageCard({ item }: { item: HubItem }) {
  return (
    <article className="overflow-hidden rounded-md border border-border bg-card">
      {item.image ? <img src={item.image} alt={item.imageAlt ?? item.title} loading="lazy" className="aspect-[4/3] w-full object-cover" /> : null}
      <div className="p-5">
        <h2 className="text-xl text-foreground">{item.title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
      </div>
    </article>
  );
}

function ItemGrid({ items, list = false }: { items: HubItem[]; list?: boolean }) {
  return (
    <section className="bg-lavender-soft">
      <div className="site-container section-space">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className={`rounded-md border border-border bg-card p-5 ${list ? "flex gap-4" : ""}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-pink-soft text-primary">
                <Sparkles aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-xl text-foreground">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Have a question about these services?</p>
          <Button asChild variant="outline" size="sm"><Link to="/contact">Talk to the Hub <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </section>
  );
}

function WorkstationContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <>
      <section className="site-container section-space">
        <div className="grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <img src={page.image} alt={page.imageAlt} className="aspect-[4/3] w-full rounded-md object-cover" />
          <div>
            <p className="eyebrow">Flexible options</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{page.sectionText}</p>
            <div className="mt-6 inline-flex items-center gap-4 rounded-md border border-primary/20 bg-lavender-soft px-5 py-4">
              <span className="font-display text-4xl text-primary">{workstationCapacity}</span>
              <span className="text-sm font-medium leading-5 text-foreground">workstations<br />in the Hub</span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-lavender-soft">
        <div className="site-container section-space">
          <div className="mb-7">
            <p className="eyebrow">Choose your rhythm</p>
            <h2 className="mt-3 text-3xl text-foreground md:text-4xl">Simple rental options.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {workstationPrices.map((option) => (
              <article key={option.period} className="rounded-md border border-border bg-card p-6">
                <h3 className="text-xl text-foreground">{option.period}</h3>
                <p className="mt-5 font-display text-4xl text-primary">R{option.price.toLocaleString("en-ZA")}</p>
                <p className="mt-2 text-sm text-muted-foreground">{option.note}</p>
                <Button asChild variant="outline" className="mt-6 w-full">
                  <Link to="/contact">Enquire about {option.period.toLowerCase()} rental <ArrowRight aria-hidden="true" /></Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FaqContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  return (
    <section className="site-container section-space">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">{page.sectionTitle}</p>
        <p className="mt-3 text-muted-foreground">{page.sectionText}</p>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {(page.faqs ?? []).map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left text-lg font-semibold text-foreground marker:hidden">
                {item.question}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-pink-soft text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="max-w-2xl pt-3 pr-8 leading-7 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">Still have a question? <Link to="/contact" className="font-semibold text-primary hover:underline">Get in touch.</Link></p>
      </div>
    </section>
  );
}

function ContactContent({ page }: { page: (typeof hubPages)[PageKey] }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = ["Name", "Email", "I’m interested in", "Message"] as const;
    const values = fields.map((field) => `${field}: ${String(formData.get(field.toLowerCase().replaceAll(" ", "-")) ?? "")}`);
    const subject = encodeURIComponent("Hair & Beauty Creative Hub enquiry");
    const body = encodeURIComponent(values.join("\n"));
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="site-container section-space">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h2 className="mt-3 text-3xl text-foreground md:text-4xl">{page.sectionTitle}</h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">{page.sectionText}</p>
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-sm font-semibold text-foreground">Email</p>
            <a href={`mailto:${contactEmail}`} className="mt-2 inline-block break-all text-sm text-primary hover:underline">{contactEmail}</a>
            <p className="mt-6 text-sm font-semibold text-foreground">Location</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">66 Belgravia Crescent, Belgravia<br />East London (KuGompo), Eastern Cape</p><a href="tel:+27825476265" className="mt-3 inline-block text-sm text-primary hover:underline">082 547 6265</a><a href="https://wa.me/27677872568" className="mt-2 block text-sm text-primary hover:underline">WhatsApp 067 787 2568</a><p className="mt-3 text-xs text-muted-foreground">08:00–18:00 daily, except Sundays</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-5 rounded-md border border-border bg-card p-5 sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Name" name="name" required />
            <FormField label="Email" name="email" type="email" required />
          </div>
          <label className="grid gap-2 text-sm font-medium text-foreground">
            I’m interested in
            <select name="i’m-interested-in" required defaultValue="" className="h-11 rounded-md border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option value="" disabled>Choose a topic</option>
              <option>Beauty services</option>
              <option>Workstation rental</option>
              <option>Training & business support</option>
              <option>Partnerships</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-foreground">
            Message
            <textarea name="message" rows={5} required className="resize-y rounded-md border border-input bg-background px-3 py-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Tell us a little about what you need." />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit">Open email to send <ArrowUpRight aria-hidden="true" /></Button>
            <p className="text-xs leading-5 text-muted-foreground">Your email app will open with your enquiry ready.</p>
          </div>
        </form>
      </div>
    </section>
  );
}

function FormField({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-foreground">
      {label}
      <input name={name} type={type} required={required} className="h-11 rounded-md border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
    </label>
  );
}