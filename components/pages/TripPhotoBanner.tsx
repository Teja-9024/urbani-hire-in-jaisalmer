import { MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { PhotoSlider } from "./PhotoSlider";

// The 16:9 `desktop<id>.png` trip photos in /public/images/hero.
export const TRIP_PHOTOS = [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((id) => `/images/hero/desktop${id}.png`);

interface TripPhotoBannerProps {
  title: string;
  /** Small line above the title. */
  eyebrow?: string;
  alt: string;
  /** Picks the first photo. */
  startAt?: number;
  /** Use "p" on pages that already have their own h1. */
  as?: "h1" | "p";
}

/** Banner for the vehicle and hire pages: the trip photo slider with a title and a booking button on top. */
export function TripPhotoBanner({ title, eyebrow = "CKP Tour & Travels", alt, startAt = 0, as: Title = "h1" }: TripPhotoBannerProps) {
  const start = Math.max(0, startAt) % TRIP_PHOTOS.length;
  return (
    <div className="relative">
      <PhotoSlider images={[...TRIP_PHOTOS.slice(start), ...TRIP_PHOTOS.slice(0, start)]} alt={alt} />
      {/* pointer-events-none so that swiping still reaches the slider; only the button takes clicks */}
      <div className="pointer-events-none absolute inset-0 flex items-center bg-gradient-to-r from-black/75 via-black/40 to-transparent">
        <div className="container">
          <div className="max-w-[80%] md:max-w-md">
            <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold md:text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {eyebrow}
            </p>
            <Title className="mt-1.5 text-xl font-semibold leading-tight text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.7)] sm:text-2xl md:mt-2 md:text-4xl">
              {title}
            </Title>
            <a
              href={buildWhatsAppLink(`Hello, I am interested in "${title}". Please share availability and details.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b] px-5 py-2 text-xs font-semibold shadow-md transition-colors md:mt-5 md:px-7 md:py-2.5 md:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
              Book Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
