"use client";

import { mainSite } from "@/lib/main-site";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Expand, Users, X } from "lucide-react";
import { Vehicle } from "@/types";
import { Card } from "@/components/ui/card";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppLink } from "@/lib/whatsapp";


function Modal({ children, onClose, label, dark = false }: { children: ReactNode; onClose: () => void; label: string; dark?: boolean }) {
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`fixed inset-0 z-[100] flex ${dark ? "flex-col bg-black/90 p-4" : "items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"}`}
      onClick={onClose}
    >
      {children}
    </div>,
    document.body,
  );
}

export function FleetCard({ vehicle }: { vehicle: Vehicle }) {
  const images = [vehicle.image, ...vehicle.gallery, ...(vehicle.moreImages ?? [])];
  const [active, setActive] = useState<number | null>(null);

  const closePhoto = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );

  const open = active !== null;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePhoto();
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, active, closePhoto, prev, next]);

  const bookHref = buildWhatsAppLink(`Hello, I want to book the ${vehicle.name}. Please share availability and details.`);
  const bookBtn = `inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#25D366] text-white hover:bg-[#1ebe5b] px-2 py-2.5 text-[13px] sm:text-sm font-semibold shadow-md transition-colors`;

  return (
    <Card className="flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl">
      <button
        type="button"
        onClick={() => setActive(0)}
        aria-label={`View ${vehicle.name} photos`}
        className="group relative aspect-[4/3] w-full cursor-zoom-in bg-muted"
      >
        <Image
          src={vehicle.image}
          alt={`${vehicle.name} exterior`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition: vehicle.imagePosition }}
        />
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-foreground shadow-md">
          <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          {vehicle.seatingCapacity} Seats
        </span>
        {vehicle.pricePerKm && (
          <span className="absolute right-0 top-4 flex items-baseline gap-0.5 bg-gradient-to-r from-[#f59e0b] to-[#ea580c] py-1.5 pl-5 pr-3 text-white [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,10px_50%)]">
            <span className="text-base font-extrabold">₹{vehicle.pricePerKm}</span>
            <span className="text-xs font-semibold">/km</span>
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>

      {/* Two small seat photos under the main one; each opens the viewer on that photo. */}
      {vehicle.gallery.length > 0 && (
        <div className="grid grid-cols-2 gap-1 pt-1">
          {vehicle.gallery.slice(0, 2).map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i + 1)}
              aria-label={`View ${vehicle.name} seat photo ${i + 1}`}
              className="group relative aspect-video cursor-zoom-in overflow-hidden bg-muted"
            >
              <Image
                src={src}
                alt={`${vehicle.name} seats`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 17vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <h3 className="text-lg font-bold leading-snug text-foreground">{vehicle.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-[3rem] text-sm leading-6 text-muted-foreground">{vehicle.description}</p>

        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-dashed pt-3">
          {vehicle.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-start gap-1.5 text-xs font-semibold leading-snug text-foreground/80">
              <Check className="mt-px h-3.5 w-3.5 shrink-0 rounded-full bg-primary p-0.5 text-white" aria-hidden="true" />
              <span className="line-clamp-2">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <a href={bookHref} target="_blank" rel="noopener noreferrer" className={bookBtn}>
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
            Book Now
          </a>
          <Link
            href={mainSite(`/fleet/${vehicle.slug}`)}
            className="group/details relative isolate inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-primary whitespace-nowrap px-2 py-2.5 text-[13px] sm:text-sm font-semibold text-primary transition duration-300 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-gradient-to-r before:from-[#f59e0b] before:to-[#ea580c] before:transition-transform before:duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-lg hover:border-transparent hover:shadow-primary/30 hover:before:scale-x-100 focus-visible:text-white focus-visible:before:scale-x-100"
          >
            Details
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/details:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {active !== null && (
        <Modal dark label={`${vehicle.name} photos`} onClose={closePhoto}>
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <span className="text-sm font-medium">
              {vehicle.name} · {active + 1}/{images.length}
            </span>
            <button type="button" onClick={closePhoto} aria-label="Close" className="rounded-full bg-white/10 p-2 hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative my-3 flex-1">
            <Image
              src={images[active]!}
              alt={`${vehicle.name} photo ${active + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
              onClick={(e) => e.stopPropagation()}
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next photo"
                  className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          <div className="flex justify-center gap-2" onClick={(e) => e.stopPropagation()}>
            {images.map((src, i) => (
              <button
                type="button"
                key={src}
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`relative h-14 w-20 overflow-hidden rounded-md border-2 ${
                  i === active ? "border-white" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </Modal>
      )}
    </Card>
  );
}
