import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { HubLayout } from "@/components/hub-site";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery | Hair & Beauty Creative Hub" },
    { name: "description", content: "Explore our hair, makeup, nail artistry, wellness treatments and creative workstations." },
  ] }),
  component: GalleryRoute,
});

const photos = [
  {
    "src": "/images/IMG-20261207-WA0003.jpg",
    "caption": "Salon styling stations"
  },
  {
    "src": "/images/IMG-20261207-WA0004.jpg",
    "caption": "Salon interior"
  },
  {
    "src": "/images/IMG-20261207-WA0005.jpg",
    "caption": "Hair wash stations"
  },
  {
    "src": "/images/IMG-20261207-WA0006.jpg",
    "caption": "Salon entrance detail"
  },
  {
    "src": "/images/IMG-20261207-WA0007.jpg",
    "caption": "Shared styling workstations"
  },
  {
    "src": "/images/IMG-20261207-WA0008.jpg",
    "caption": "Salon styling area"
  },
  {
    "src": "/images/IMG-20261207-WA0010.jpg",
    "caption": "Twin shampoo chairs"
  },
  {
    "src": "/images/IMG-20261207-WA0012.jpg",
    "caption": "Foot care treatment"
  },
  {
    "src": "/images/IMG-20261207-WA0013.jpg",
    "caption": "Beauty therapist portrait"
  },
  {
    "src": "/images/IMG-20261207-WA0014.jpg",
    "caption": "Leg massage"
  },
  {
    "src": "/images/IMG-20261207-WA0016.jpg",
    "caption": "Foot massage"
  },
  {
    "src": "/images/IMG-20261207-WA0017.jpg",
    "caption": "Foot massage technique"
  },
  {
    "src": "/images/IMG-20261207-WA0018.jpg",
    "caption": "Foot care close-up"
  },
  {
    "src": "/images/IMG-20261207-WA0020.jpg",
    "caption": "Facial mask application"
  },
  {
    "src": "/images/IMG-20261207-WA0021.jpg",
    "caption": "Client consultation"
  },
  {
    "src": "/images/IMG-20261207-WA0022.jpg",
    "caption": "Massage treatment"
  },
  {
    "src": "/images/IMG-20261207-WA0023.jpg",
    "caption": "Coral manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0024.jpg",
    "caption": "Relaxing body massage"
  },
  {
    "src": "/images/IMG-20261207-WA0025.jpg",
    "caption": "Facial treatment"
  },
  {
    "src": "/images/IMG-20261207-WA0026.jpg",
    "caption": "Glossy coral nails"
  },
  {
    "src": "/images/IMG-20261207-WA0027.jpg",
    "caption": "Treatment room consultation"
  },
  {
    "src": "/images/IMG-20261207-WA0028.jpg",
    "caption": "Manicure close-up"
  },
  {
    "src": "/images/IMG-20261207-WA0029.jpg",
    "caption": "Therapist and client"
  },
  {
    "src": "/images/IMG-20261207-WA0030.jpg",
    "caption": "Facial care"
  },
  {
    "src": "/images/IMG-20261207-WA0031.jpg",
    "caption": "Client and therapist"
  },
  {
    "src": "/images/IMG-20261207-WA0032.jpg",
    "caption": "A moment in the treatment room"
  },
  {
    "src": "/images/IMG-20261207-WA0033.jpg",
    "caption": "Facial mask detail"
  },
  {
    "src": "/images/IMG-20261207-WA0034.jpg",
    "caption": "Beauty treatment consultation"
  },
  {
    "src": "/images/IMG-20261207-WA0035.jpg",
    "caption": "Body massage session"
  },
  {
    "src": "/images/IMG-20261207-WA0036.jpg",
    "caption": "Massage room treatment"
  },
  {
    "src": "/images/IMG-20261207-WA0037.jpg",
    "caption": "Facial in progress"
  },
  {
    "src": "/images/IMG-20261207-WA0038.jpg",
    "caption": "Client consultation"
  },
  {
    "src": "/images/IMG-20261207-WA0039.jpg",
    "caption": "A shared smile"
  },
  {
    "src": "/images/IMG-20261207-WA0040.jpg",
    "caption": "Facial care session"
  },
  {
    "src": "/images/IMG-20261207-WA0041.jpg",
    "caption": "Beauty care products"
  },
  {
    "src": "/images/IMG-20261207-WA0042.jpg",
    "caption": "Facial therapist at work"
  },
  {
    "src": "/images/IMG-20261207-WA0043.jpg",
    "caption": "Pink manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0044.jpg",
    "caption": "Soft pink almond nails"
  },
  {
    "src": "/images/IMG-20261207-WA0045.jpg",
    "caption": "Pastel pink manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0046.jpg",
    "caption": "Pink French tips"
  },
  {
    "src": "/images/IMG-20261207-WA0047.jpg",
    "caption": "Lavender manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0048.jpg",
    "caption": "Red French tips"
  },
  {
    "src": "/images/IMG-20261207-WA0049.jpg",
    "caption": "Pink decorative nail art"
  },
  {
    "src": "/images/IMG-20261207-WA0050.jpg",
    "caption": "Pastel almond nails"
  },
  {
    "src": "/images/IMG-20261207-WA0051.jpg",
    "caption": "Red-tipped nail detail"
  },
  {
    "src": "/images/IMG-20261207-WA0052.jpg",
    "caption": "Sleek bob hairstyle"
  },
  {
    "src": "/images/IMG-20261207-WA0053.jpg",
    "caption": "Bright pink nails"
  },
  {
    "src": "/images/IMG-20261207-WA0054.jpg",
    "caption": "Colourful French manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0055.jpg",
    "caption": "Peach-toned nails"
  },
  {
    "src": "/images/IMG-20261207-WA0056.jpg",
    "caption": "Pale pink manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0057.jpg",
    "caption": "Deep burgundy nails"
  },
  {
    "src": "/images/IMG-20261207-WA0058.jpg",
    "caption": "Pink and red nail art"
  },
  {
    "src": "/images/IMG-20261207-WA0059.jpg",
    "caption": "Makeup and sleek bob"
  },
  {
    "src": "/images/IMG-20261207-WA0060.jpg",
    "caption": "Decorative manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0061.jpg",
    "caption": "Pink nail art"
  },
  {
    "src": "/images/IMG-20261207-WA0062.jpg",
    "caption": "Natural-toned manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0063.jpg",
    "caption": "Vivid pink nails"
  },
  {
    "src": "/images/IMG-20261207-WA0064.jpg",
    "caption": "Long French tips"
  },
  {
    "src": "/images/IMG-20261207-WA0065.jpg",
    "caption": "Bold magenta manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0066.jpg",
    "caption": "Pink and aqua nail detail"
  },
  {
    "src": "/images/IMG-20261207-WA0067.jpg",
    "caption": "Colourful nail designs"
  },
  {
    "src": "/images/IMG-20261207-WA0068.jpg",
    "caption": "Glam makeup portrait"
  },
  {
    "src": "/images/IMG-20261207-WA0069.jpg",
    "caption": "Sleek makeup look"
  },
  {
    "src": "/images/IMG-20261207-WA0070.jpg",
    "caption": "LB beauty brand mark"
  },
  {
    "src": "/images/IMG-20261207-WA0071.jpg",
    "caption": "Colourful French tips"
  },
  {
    "src": "/images/IMG-20261207-WA0072.jpg",
    "caption": "Red and patterned nails"
  },
  {
    "src": "/images/IMG-20261207-WA0073.jpg",
    "caption": "Red and spotted nail art"
  },
  {
    "src": "/images/IMG-20261207-WA0074.jpg",
    "caption": "Soft pink nail finish"
  },
  {
    "src": "/images/IMG-20261207-WA0075.jpg",
    "caption": "Evening makeup look"
  },
  {
    "src": "/images/IMG-20261207-WA0077.jpg",
    "caption": "Pink patterned nail art"
  },
  {
    "src": "/images/IMG-20261207-WA0079.jpg",
    "caption": "Glamour portrait with flowers"
  },
  {
    "src": "/images/IMG-20261207-WA0081.jpg",
    "caption": "Red and pink manicure"
  },
  {
    "src": "/images/IMG-20261207-WA0082.jpg",
    "caption": "Decorative pink nails"
  },
  {
    "src": "/images/IMG-20261207-WA0083.jpg",
    "caption": "Glossy pale pink nails"
  },
  {
    "src": "/images/IMG-20261207-WA0084.jpg",
    "caption": "Magenta nail art"
  },
  {
    "src": "/images/IMG-20261207-WA0085.jpg",
    "caption": "Braided updo"
  },
  {
    "src": "/images/IMG-20261207-WA0086.jpg",
    "caption": "Beauty portrait"
  },
  {
    "src": "/images/IMG-20261207-WA0088.jpg",
    "caption": "Glamour portrait"
  },
  {
    "src": "/images/IMG-20261207-WA0093.jpg",
    "caption": "Long black braids"
  },
  {
    "src": "/images/IMG-20261207-WA0094.jpg",
    "caption": "Braided ponytail"
  },
  {
    "src": "/images/IMG-20261207-WA0095.jpg",
    "caption": "Two braided hairstyles"
  },
  {
    "src": "/images/IMG-20261207-WA0096.jpg",
    "caption": "Long brown braids"
  },
  {
    "src": "/images/IMG-20261207-WA0097.jpg",
    "caption": "Cornrow styling"
  },
  {
    "src": "/images/IMG-20261207-WA0098.jpg",
    "caption": "Long braids outdoors"
  },
  {
    "src": "/images/IMG-20261207-WA0099.jpg",
    "caption": "Braided hairstyle from behind"
  },
  {
    "src": "/images/IMG-20261207-WA0100.jpg",
    "caption": "Long dark braids"
  },
  {
    "src": "/images/IMG-20261207-WA0101.jpg",
    "caption": "Braided hair detail"
  },
  {
    "src": "/images/IMG-20261207-WA0102.jpg",
    "caption": "Braided hairstyle portraits"
  },
  {
    "src": "/images/IMG-20261207-WA0103.jpg",
    "caption": "Braided ponytail portrait"
  }
];
const PAGE_SIZE = 16;

function GalleryRoute() {
  const [count, setCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const hasMore = count < photos.length;
  const loadMore = () => setCount((n) => Math.min(n + PAGE_SIZE, photos.length));
  useEffect(() => {
    if (!hasMore || !sentinel.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setCount((n) => Math.min(n + PAGE_SIZE, photos.length));
    }, { rootMargin: "250px" });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [count, hasMore]);

  const move = (direction: number) => setSelected((n) => n === null ? null : (n + direction + photos.length) % photos.length);
  const active = selected === null ? null : photos[selected];

  return (
    <HubLayout>
      <main id="main-content" className="site-container py-12 sm:py-16 lg:py-20">
        <header className="mb-9 max-w-2xl sm:mb-12">
          <p className="eyebrow">The Creative Hub</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Gallery</h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore our space, treatments and artistry — a closer look at hair, beauty and creativity.
          </p>
        </header>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {photos.slice(0, count).map((photo, index) => (
            <button key={photo.src} type="button" onClick={(event) => { trigger.current = event.currentTarget; setSelected(index); }}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-muted text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              aria-label={`View ${photo.caption}`}>
              <img src={photo.src} alt={photo.caption} loading={index < 4 ? "eager" : "lazy"} decoding="async"
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-xs font-medium leading-snug text-white sm:p-4 sm:text-sm">
                {photo.caption}<Expand className="size-4 shrink-0" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
        <div ref={sentinel} className="flex flex-col items-center gap-3 pt-8">
          <p className="text-sm text-muted-foreground" aria-live="polite">Showing {Math.min(count, photos.length)} of {photos.length} images</p>
          {hasMore && <button type="button" onClick={loadMore} className="rounded-full border px-5 py-2 text-sm font-medium hover:bg-muted">Load more</button>}
        </div>
        <Dialog.Root open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm" />
            <Dialog.Content className="fixed inset-0 z-[101] flex items-center justify-center p-4 outline-none sm:p-8"
              onCloseAutoFocus={(event) => { event.preventDefault(); trigger.current?.focus(); }}
              onKeyDown={(event) => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }}
              onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
              <Dialog.Title className="sr-only">{active?.caption ?? "Gallery image"}</Dialog.Title>
              <Dialog.Description className="sr-only">Use the left and right arrow keys to browse. Press Escape to close.</Dialog.Description>
              <Dialog.Close aria-label="Close image" className="absolute right-4 top-4 rounded-full bg-black/70 p-3 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"><X /></Dialog.Close>
              {active && <figure className="flex max-h-full max-w-full flex-col items-center gap-3">
                <img src={active.src} alt={active.caption} className="max-h-[75dvh] max-w-full rounded-lg object-contain" />
                <figcaption className="text-center text-sm text-white">{active.caption} · {(selected ?? 0) + 1} / {photos.length}</figcaption>
                <div className="flex gap-4">
                  <button type="button" aria-label="Previous image" onClick={() => move(-1)} className="rounded-full border border-white/40 p-2 text-white hover:bg-white/20"><ChevronLeft /></button>
                  <button type="button" aria-label="Next image" onClick={() => move(1)} className="rounded-full border border-white/40 p-2 text-white hover:bg-white/20"><ChevronRight /></button>
                </div>
              </figure>}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </main>
    </HubLayout>
  );
}
