"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  desktopSrcSet: string;
  mobileSrcSet: string;
  mobileSrc: string;
  alt: string;
}

const INTERVAL_MS = 5000;

/** Full-bleed background that cross-fades between slides. Desktop and mobile files are picked via <picture>. */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % count), INTERVAL_MS);
    return () => clearInterval(id);
  }, [count]);

  return (
    <>
      <div className="absolute inset-0 -z-20">
        {slides.map((s, i) => (
          <picture
            key={s.mobileSrc}
            className={cn("absolute inset-0 block transition-opacity duration-1000", i === active ? "opacity-100" : "opacity-0")}
            aria-hidden={i !== active}
          >
            <source media="(min-width: 768px)" srcSet={s.desktopSrcSet} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.mobileSrc}
              srcSet={s.mobileSrcSet}
              sizes="100vw"
              alt={i === 0 ? s.alt : ""}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_88%] md:object-[50%_60%]"
            />
          </picture>
        ))}
      </div>

      {count > 1 && (
        <div className="absolute bottom-2 left-0 right-0 z-10 flex justify-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.mobileSrc}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show hero image ${i + 1} of ${count}`}
              aria-current={i === active}
              className={cn(
                "h-2 rounded-full transition-all",
                i === active ? "w-6 bg-accent" : "w-2 bg-white/50 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </>
  );
}
