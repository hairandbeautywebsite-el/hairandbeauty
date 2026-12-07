import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const storageKey = "hair-beauty-hub:community-reviews:v1";
const maxImageBytes = 5 * 1024 * 1024;
const maxReviews = 20;

type Review = { id: string; name: string; comment: string; image: string };

function readReviews(): Review[] {
  const stored: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
  if (!Array.isArray(stored)) return [];
  return stored.filter((item): item is Review =>
    !!item &&
    typeof item.id === "string" &&
    typeof item.name === "string" && item.name.length <= 100 &&
    typeof item.comment === "string" && item.comment.length <= 1000 &&
    typeof item.image === "string" && item.image.length <= 350000 &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(item.image)
  ).slice(0, maxReviews);
}

async function prepareImage(file: File): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > maxImageBytes) {
    throw new Error("Choose a JPEG, PNG or WebP image up to 5 MB.");
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) throw new Error("Invalid image.");
    const scale = Math.min(1, 480 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image processing is unavailable.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const encoded = canvas.toDataURL("image/jpeg", 0.8);
    if (!encoded.startsWith("data:image/jpeg;base64,") || encoded.length > 350000) {
      throw new Error("Choose a smaller image.");
    }
    return encoded;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function CommunityReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      setReviews(readReviews());
    } catch {
      setError("Saved reviews could not be loaded in this browser.");
    }
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const comment = String(data.get("comment") ?? "").trim();
    const file = data.get("image");
    setMessage("");
    setError("");
    if (!name || name.length > 100 || !comment || comment.length > 1000 || !(file instanceof File) || !file.size) {
      setError("Please enter your full name, a comment and an image.");
      return;
    }
    setBusy(true);
    try {
      const image = await prepareImage(file);
      const current = readReviews();
      if (current.length >= maxReviews) {
        setError("This browser already has the maximum of 20 saved reviews.");
        return;
      }
      const next = [{ id: crypto.randomUUID(), name, comment, image }, ...current];
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        setError("Your review could not be saved. Browser storage may be full or disabled.");
        return;
      }
      setReviews(next);
      setMessage("Your review has been added and saved in this browser.");
      form.reset();
    } catch {
      setError("Your review could not be saved. Choose a valid JPEG, PNG or WebP image up to 5 MB and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto mt-12 w-full max-w-2xl rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-8" aria-labelledby="community-review-title">
      <h3 id="community-review-title" className="text-2xl font-semibold">Add a comment</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Share your experience. Reviews and photos are saved on this device in your browser only; they are not published for other visitors.</p>
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <div>
          <label htmlFor="community-review-name" className="mb-2 block text-sm font-semibold">Full name</label>
          <input id="community-review-name" name="name" autoComplete="name" required maxLength={100} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="community-review-image" className="mb-2 block text-sm font-semibold">Your image</label>
          <input id="community-review-image" name="image" type="file" accept="image/jpeg,image/png,image/webp" required aria-describedby="community-review-image-help" className="block w-full min-w-0 rounded-lg border border-input bg-background p-2 text-sm" />
          <p id="community-review-image-help" className="mt-1 text-xs text-muted-foreground">JPEG, PNG or WebP, up to 5 MB.</p>
        </div>
        <div>
          <label htmlFor="community-review-comment" className="mb-2 block text-sm font-semibold">Comment</label>
          <textarea id="community-review-comment" name="comment" required maxLength={1000} rows={5} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" placeholder="Tell us about your experience..." />
        </div>
        <Button type="submit" disabled={busy}>{busy ? "Saving..." : "Add comment"}</Button>
        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
        {message ? <p role="status" className="text-sm text-muted-foreground">{message}</p> : null}
      </form>
      {reviews.length > 0 ? (
        <div className="mt-8 border-t border-border pt-6">
          <h4 className="text-lg font-semibold">Reviews saved on this device</h4>
          <div className="mt-4 grid gap-4">
            {reviews.map((review) => (
              <article key={review.id} className="flex items-start gap-4 rounded-xl border border-border p-4">
                <img src={review.image} alt="" className="size-16 shrink-0 rounded-full object-cover" />
                <div className="min-w-0">
                  <h5 className="break-words font-semibold">{review.name}</h5>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground">{review.comment}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
