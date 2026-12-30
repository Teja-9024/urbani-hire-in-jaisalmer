import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { telHref, defaultWhatsAppLink } from "@/lib/whatsapp";

/** Fixed WhatsApp + call shortcuts, visible over the page content on every screen. */
export function FloatingContactButtons() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <Link
        href={defaultWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5b]"
      >
        {/* Blinking ring to draw the eye; skipped for reduced-motion users. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-ping"
        />
        <WhatsAppIcon className="relative h-5 w-5 motion-safe:animate-pulse" aria-hidden="true" />
      </Link>
      <Link
        href={telHref()}
        aria-label={`Call ${siteConfig.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-105 hover:bg-primary/90"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </Link>
    </div>
  );
}
