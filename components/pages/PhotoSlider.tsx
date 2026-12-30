"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 3500;
/**
 * Auto-sliding photo strip: one photo on phones, two side by side from md up.
 * Every tile is 16:9, the same ratio as the photos, so nothing is cropped or stretched.
 */
export function PhotoSlider({ images, alt }: { images: string[]; alt: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const count = images.length;
  // The first two photos are repeated at the end, so the strip can keep moving forward.
  const tiles = [...images, ...images.slice(0, 2)];

  const tileWidth = () => track.current?.firstElementChild?.getBoundingClientRect().width ?? 0;

  const goTo = useCallback((index: number) => {
    track.current?.scrollTo({ left: index * tileWidth(), behavior: "smooth" });
  }, []);

  /** Keeps the dots in step, and jumps from the repeated photos back to the real first one. */
  const onScroll = () => {
    const el = track.current;
    const width = tileWidth();
    if (!el || !width) return;
    if (el.scrollLeft >= count * width - 1) el.scrollLeft -= count * width;
    setActive(Math.round(el.scrollLeft / width) % count);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      const width = tileWidth();
      if (track.current && width) goTo(Math.round(track.current.scrollLeft / width) + 1);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, goTo]);

  return (
    <div
      className="relative"
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      <div ref={track} onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tiles.map((src, i) => (
          <div key={i} aria-hidden={i >= count} className="relative aspect-video w-full shrink-0 snap-start md:w-1/2 md:border-r-4 md:border-background">
            <Image
              src={src}
              alt={i < count ? `${alt} - photo ${i + 1}` : ""}
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === active}
            className={cn(
              "h-2 rounded-full shadow shadow-black/50 transition-all",
              i === active ? "w-6 bg-accent" : "w-2 bg-white/70 hover:bg-white",
            )}
          />
        ))}
      </div>
    </div>
  );
}
