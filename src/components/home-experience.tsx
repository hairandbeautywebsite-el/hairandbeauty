import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { useHubSettings } from "@/lib/hub-settings-context";
import { contactLinks } from "@/lib/hub-settings";
import type { EnquiryType } from "@/lib/enquiry-schema";

const heroImages = [
  { src: "/Hair%20%26%20Beauty%20Purple%20Gold%20Collection-1.png", alt: "Purple and gold Hair & Beauty product collection" },
  { src: "/Luxury%20Purple%20and%20Gold%20Lipstick%20Duo-3.png", alt: "Luxury purple and gold lipstick duo" },
  { src: "/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png", alt: "Elegant pink and gold makeup collection" },
  { src: "/IMG-20261123-WA0575.jpg", alt: "Hair and beauty work from the Hub" },
  { src: "/IMG-20261123-WA3158.jpg", alt: "Hair and beauty work from the Hub" },
  { src: "/IMG-20261123-WA4698.jpg", alt: "Hair and beauty work from the Hub" },
  { src: "/IMG-20261123-WA6292.jpg", alt: "Hair and beauty work from the Hub" },
  { src: "/IMG-20261123-WA8662.jpg", alt: "Hair and beauty work from the Hub" },
  { src: "/IMG-20261123-WA8701.jpg", alt: "Hair and beauty work from the Hub" },
];

const routeCards = [
  { title: "About the Hub", description: "A shared space for independent beauty professionals to work, learn and grow.", to: "/about", image: "/images/shared-salon.webp" },
  { title: "Hair & Beauty Services", description: "Explore styling, braids, loc care, treatments, nails and make-up.", to: "/services", image: "/IMG-20261123-WA0575.jpg" },
  { title: "Workstations", description: "Build your own beauty brand in a professional shared salon.", to: "/workstations", image: "/images/shared-salon.webp" },
  { title: "Training", description: "Develop practical skills and strengthen your professional practice.", to: "/training", image: "/images/training-workshop.webp" },
  { title: "Business Support", description: "Get practical guidance for the business behind your craft.", to: "/business-support", image: "/images/hub-hero.webp" },
  { title: "Branding & Content", description: "Present your work clearly and build a recognisable business identity.", to: "/branding", image: "/IMG-20261123-WA3158.jpg" },
  { title: "Mentorship", description: "Connect with experience, peer learning and market opportunities.", to: "/mentorship", image: "/images/training-workshop.webp" },
  { title: "Partnerships", description: "Bring skills, resources and opportunity into the same room.", to: "/partnerships", image: "/IMG-20261123-WA4698.jpg" },
  { title: "Health & Safety", description: "Make safer salon routines part of your professional standard.", to: "/health-safety", image: "/images/shared-salon.webp" },
  { title: "FAQs", description: "Find clear answers about services, workstation rental and the Hub.", to: "/faq", image: "/IMG-20261123-WA6292.jpg" },
  { title: "Contact", description: "Tell the Hub what you need and start a conversation.", to: "/contact", image: "/IMG-20261123-WA8662.jpg" },
];

function HubSplashScreen() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setVisible(false), 2000);
    const removeTimer = window.setTimeout(() => setMounted(false), 2550);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted) return null;
  return (
    <div className={`hub-splash-screen ${visible ? "is-visible" : "is-leaving"}`} aria-label="Hair & Beauty Creative Hub loading" role="status">
      <img src="/images/hair-beauty-logo.svg" alt="Hair & Beauty Creative Hub" />
    </div>
  );
}

function HeroImageRotator() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % heroImages.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <figure className="hub-hero-visual hub-hero-rotator relative" aria-label="Hair and beauty product gallery">
      {heroImages.map((item, index) => (
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className={`hub-hero-image hub-hero-slide ${index === active ? "is-active" : ""}`}
          fetchPriority={index === 0 ? "high" : "auto"}
          loading={index === 0 ? "eager" : "lazy"}
          aria-hidden={index !== active}
        />
      ))}
    </figure>
  );
}

function WorkstationFeature({ onChoose }: { onChoose: (period: "Daily" | "Weekly" | "Monthly") => void }) {
  return (
    <>
      <section className="hub-home-model-section">
        <div className="site-container">
          <div className="hub-home-model-wrap">
            <model-viewer
              src="/lipstick.glb"
              alt="Three-dimensional lipstick product model"
              className="hub-home-model"
              auto-rotate
              auto-rotate-delay="0"
              rotation-per-second="32deg"
              camera-controls
              disable-zoom
              interaction-prompt="none"
              shadow-intensity="0.65"
              exposure="1"
              loading="eager"
              reveal="auto"
            />
          </div>
        </div>
      </section>
      <section className="hub-workstation-banner">
        <div className="hub-workstation-banner-content site-container">
          <p className="eyebrow">Your space. Your clients. Your brand.</p>
          <h2>Run your own brand in a professional environment.</h2>
          <div className="hub-workstation-price-actions">
            <button type="button" onClick={() => onChoose("Daily")}><strong>R250</strong><span>Daily</span></button>
            <button type="button" onClick={() => onChoose("Weekly")}><strong>R1,200</strong><span>Weekly</span></button>
            <button type="button" onClick={() => onChoose("Monthly")}><strong>R4,500</strong><span>Monthly</span></button>
          </div>
        </div>
      </section>
    </>
  );
}

function RouteCarousel() {
  const [active, setActive] = useState(0);
  const previous = () => setActive((current) => (current - 1 + routeCards.length) % routeCards.length);
  const next = () => setActive((current) => (current + 1) % routeCards.length);
  const left = routeCards[(active - 1 + routeCards.length) % routeCards.length];
  const center = routeCards[active];
  const right = routeCards[(active + 1) % routeCards.length];

  return (
    <section className="site-container hub-route-carousel-section" aria-label="Explore website sections">
      <div className="hub-route-carousel-heading">
        <p className="eyebrow">Explore the Hub</p>
        <h2>Find the next step for your beauty business.</h2>
      </div>
      <div className="hub-route-carousel">
        <button type="button" className="hub-carousel-arrow hub-carousel-prev" onClick={previous} aria-label="Previous section"><ChevronLeft /></button>
        <Link to={left.to} className="hub-route-card hub-route-card-side hub-route-card-left" aria-label={`Previous: ${left.title}`}>
          <img src={left.image} alt="" />
          <span className="hub-route-card-overlay" />
          <span className="hub-route-card-copy"><strong>{left.title}</strong><small>{left.description}</small></span>
        </Link>
        <Link to={center.to} className="hub-route-card hub-route-card-center">
          <img src={center.image} alt="" />
          <span className="hub-route-card-overlay" />
          <span className="hub-route-card-copy"><strong>{center.title}</strong><small>{center.description}</small><em>Explore section</em></span>
        </Link>
        <Link to={right.to} className="hub-route-card hub-route-card-side hub-route-card-right" aria-label={`Next: ${right.title}`}>
          <img src={right.image} alt="" />
          <span className="hub-route-card-overlay" />
          <span className="hub-route-card-copy"><strong>{right.title}</strong><small>{right.description}</small></span>
        </Link>
        <button type="button" className="hub-carousel-arrow hub-carousel-next" onClick={next} aria-label="Next section"><ChevronRight /></button>
      </div>
      <div className="hub-carousel-pagination" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(routeCards.length).padStart(2, "0")}</div>
    </section>
  );
}

export function HomeExperience() {
  const settings = useHubSettings();
  const contact = contactLinks(settings);
  const [formType, setFormType] = useState<EnquiryType>("general_contact");
  const [rentalPeriod, setRentalPeriod] = useState<"Daily" | "Weekly" | "Monthly" | "">("");

  useEffect(() => {
    const selector = "script[data-beauty-model-viewer]";
    if (!document.querySelector(selector)) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.1.0/model-viewer.min.js";
      script.dataset.beautyModelViewer = "true";
      document.head.appendChild(script);
    }
  }, []);

  function chooseRental(period: "Daily" | "Weekly" | "Monthly") {
    setFormType("workstation_rental");
    setRentalPeriod(period);
    document.getElementById("homepage-enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main id="main-content">
      <section className="hub-home-hero overflow-hidden">
        <div className="site-container grid items-center gap-8 py-10 md:grid-cols-[0.92fr_1.08fr] md:py-14 lg:gap-16 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <h1 className="display-title gradient-text max-w-2xl">
              A place to work, learn and grow your beauty business
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/services">Find a Service</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/workstations">Rent a Workstation</Link></Button>
            </div>
          </div>
          <HeroImageRotator />
        </div>
      </section>

      <WorkstationFeature onChoose={chooseRental} />

      <RouteCarousel />

      <section className="site-container hub-home-map-section">
        <div className="hub-map-heading">
          <p className="eyebrow">Visit the Hub</p>
          <h2>Find us in Belgravia, East London.</h2>
          <p>{contact.address}</p>
        </div>
        <div className="hub-map-frame">
          <iframe
            title="Google Map showing Hair & Beauty Creative Hub at 66 Belgravia Crescent, East London"
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <section id="homepage-enquiry" className="site-container hub-home-enquiry-section">
        <div className="hub-map-heading">
          <p className="eyebrow">Start a conversation</p>
          <h2>Tell us what you are looking for.</h2>
          <p>Choose the enquiry that best matches what you need. The Hub will follow up using your contact details.</p>
        </div>
        <EnquiryForm
          key={`${formType}-${rentalPeriod}`}
          initialType={formType}
          initialRentalPeriod={rentalPeriod}
          showTabs
          requireBothContact
        />
      </section>
    </main>
  );
}

export function HubSplash() {
  return <HubSplashScreen />;
}
