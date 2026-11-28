import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { EnquiryForm } from "@/components/enquiry-form";
import { useHubSettings } from "@/lib/hub-settings-context";
import { contactLinks } from "@/lib/hub-settings";

const routeCards = [
  { title: "About the Hub", description: "A shared space for independent beauty professionals.", to: "/about", image: "/images/carousel/pexels-mirrorimages-10897179.jpg" },
  { title: "Hair & Beauty Services", description: "Explore professional hair and beauty services.", to: "/services", image: "/images/carousel/pexels-mk_photoz-2149411980-33371306.jpg" },
  { title: "Workstations", description: "Build your beauty business in a professional shared salon.", to: "/workstations", image: "/images/carousel/pexels-oye-2152098681-33170458.jpg" },
  { title: "Make-up artistry", description: "Discover creative make-up and beauty inspiration.", to: "/services", image: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg" },
  { title: "Beauty creativity", description: "Explore the people and ideas shaping the beauty industry.", to: "/branding", image: "/images/carousel/pexels-savage-photography-155346698-30448810.jpg" },
];

function HubSplashScreen() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setVisible(false), 4500);
    const removeTimer = window.setTimeout(() => setMounted(false), 5700);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted) return null;
  return (
    <div className={`hub-splash-screen ${visible ? "is-visible" : "is-leaving"}`} aria-label="Hair & Beauty Creative Hub loading" role="status">
      <img src="/logo-with-background-icon.jpg" alt="Hair & Beauty Creative Hub" />
    </div>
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
        <h2 className="hub-route-carousel-title">Find the next step for your beauty business.</h2>
      </div>
      <div className="hub-route-carousel">
        <button type="button" className="hub-carousel-arrow hub-carousel-prev" onClick={previous} aria-label="Previous section"><ChevronLeft /></button>
        <Link key={left.to} to={left.to} className="hub-route-card hub-route-card-side hub-route-card-left" aria-label={`Previous: ${left.title}`}>
          <img src={left.image} alt="" className="object-cover" />
          <span className="hub-route-card-overlay" />
          <span className="hub-route-card-copy"><strong>{left.title}</strong><small>{left.description}</small></span>
        </Link>
        <Link key={center.to} to={center.to} className="hub-route-card hub-route-card-center">
          <img src={center.image} alt="" className="object-cover" />
          <span className="hub-route-card-overlay" />
          <span className="hub-route-card-copy"><strong>{center.title}</strong><small>{center.description}</small></span>
        </Link>
        <Link key={right.to} to={right.to} className="hub-route-card hub-route-card-side hub-route-card-right" aria-label={`Next: ${right.title}`}>
          <img src={right.image} alt="" className="object-cover" />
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

  return (
    <main id="main-content">
      <section className="hub-home-hero overflow-hidden">
        <div className="site-container grid items-center gap-8 py-10 md:grid-cols-[0.92fr_1.08fr] md:py-14 lg:gap-16 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <div className="hub-hero-actions">
              <Link to="/contact" className="hub-hero-action hub-hero-action-primary">Contact Us</Link>
              <a href={contact.mapHref} target="_blank" rel="noreferrer" className="hub-hero-action hub-hero-action-secondary">Visit Us</a>
            </div>
            <h1 className="display-title gradient-text max-w-2xl">
              A place to work, learn and grow your beauty business
            </h1>
          </div>
          <figure className="hub-hero-visual relative" aria-label="Hair and beauty product collection">
            <img
              src="/Elegant%20Pink%20and%20Gold%20Makeup%20Set-2.png"
              alt="Hair and beauty product collection"
              className="hub-hero-image hub-hero-image-pink"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <RouteCarousel />

      <section id="homepage-enquiry" className="site-container hub-home-enquiry-section">
        <div className="hub-map-heading">
          <h2>Tell us what you are looking for.</h2>
          <p>Choose the enquiry that best matches what you need. The Hub will follow up using your contact details.</p>
        </div>
        <EnquiryForm
          initialType="service"
          showTabs
          requireBothContact
        />
      </section>

      <section className="site-container hub-home-map-section">
        <div className="hub-map-heading">
          <h2>Find us in Belgravia, East London.</h2>
          <p>{contact.address}</p>
        </div>
        <div className="hub-map-frame">
          <iframe
            className="hub-map-desktop"
            title="Satellite map showing Hair & Beauty Creative Hub at 66 Belgravia Crescent, East London"
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed&t=k`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <iframe
            className="hub-map-mobile"
            title="Map showing Hair & Beauty Creative Hub at 66 Belgravia Crescent, East London"
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}

export function HubSplash() {
  return <HubSplashScreen />;
}
