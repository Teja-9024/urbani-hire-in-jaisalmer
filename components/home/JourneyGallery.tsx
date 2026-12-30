"use client";

import { HeadingDivider } from "@/components/shared/HeadingDivider";
import Image from "next/image";
import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GradientText } from "@/components/shared/GradientText";
import { TRIP_PHOTOS } from "@/components/pages/TripPhotoBanner";
import { cn } from "@/lib/utils";

const half = Math.ceil(TRIP_PHOTOS.length / 2);
const ROWS = [TRIP_PHOTOS.slice(0, half), TRIP_PHOTOS.slice(half)];
const count = TRIP_PHOTOS.length;
const roundButton = "flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85";

/**
 * "Our Journey": two strips of trip photos drifting in opposite directions. Each strip is two
 * identical groups and slides by exactly one (-50%), so the loop has no visible jump.
 * Clicking a photo opens it large, with all the others one swipe or arrow away.
 */
export function JourneyGallery() {
  /** Index of the photo open in the viewer, or null when it is closed. */
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef(0);
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + count) % count));

  return (
    // A light beige, one step deeper than the sections around it, with thin lines at both edges.
    <section className="section border-y bg-muted">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            Our <GradientText>Journey</GradientText>
          </h2>
          <HeadingDivider />
          <p className="max-w-[820px] text-pretty md:text-balance text-sm leading-6 text-[#334155] md:text-base md:leading-7">
            A look at travellers who have been on the road with us.
          </p>
        </div>

        <div className="mt-7 space-y-3 overflow-hidden rounded-2xl md:space-y-4">
        {ROWS.map((photos, row) => (
          <div
            key={row}
            className={cn("flex w-max animate-marquee [@media(hover:hover)]:hover:[animation-play-state:paused]", row === 1 && "[animation-direction:reverse]")}
          >
            {[0, 1].map((group) => (
              <div key={group} aria-hidden={group === 1} className="flex shrink-0 gap-3 pr-3 md:gap-4 md:pr-4">
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setOpen(row * half + i)}
                    tabIndex={group === 1 ? -1 : 0}
                    className="relative aspect-video w-64 shrink-0 cursor-zoom-in overflow-hidden rounded-2xl bg-card shadow-md md:w-96"
                  >
                    <Image
                      src={src}
                      alt={group === 0 ? `CKP Tour & Travels trip photo ${row * half + i + 1}` : ""}
                      fill
                      sizes="(min-width: 768px) 384px, 256px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
        </div>
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/90" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") step(-1);
              if (e.key === "ArrowRight") step(1);
            }}
            className="fixed inset-0 z-[101] flex flex-col items-center justify-center gap-4 p-3 md:p-8"
          >
            <Dialog.Title className="text-sm font-semibold text-white">
              Our Journey · {(open ?? 0) + 1} / {count}
            </Dialog.Title>
            <Dialog.Close aria-label="Close" className={cn(roundButton, "absolute right-3 top-3 bg-white/15")}>
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>

            {open !== null && (
              <div
                className="relative aspect-video w-full max-w-[min(52rem,120vh)]"
                onTouchStart={(e) => (touchX.current = e.touches[0]!.clientX)}
                onTouchEnd={(e) => {
                  const moved = e.changedTouches[0]!.clientX - touchX.current;
                  if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
                }}
              >
                <Image
                  key={TRIP_PHOTOS[open]}
                  src={TRIP_PHOTOS[open]!}
                  alt={`CKP Tour & Travels trip photo ${open + 1}`}
                  fill
                  sizes="(min-width: 832px) 832px, 100vw"
                  quality={90}
                  className="rounded-lg object-contain"
                />
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={cn(roundButton, "absolute left-2 top-1/2 -translate-y-1/2")}>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className={cn(roundButton, "absolute right-2 top-1/2 -translate-y-1/2")}>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
              {TRIP_PHOTOS.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  ref={(el) => {
                    if (i === open) el?.scrollIntoView({ block: "nearest", inline: "nearest" });
                  }}
                  onClick={() => setOpen(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === open}
                  className={cn(
                    "relative aspect-video w-20 shrink-0 overflow-hidden rounded-md border-2 transition-opacity",
                    i === open ? "border-accent" : "border-transparent opacity-50 hover:opacity-100",
                  )}
                >
                  <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
