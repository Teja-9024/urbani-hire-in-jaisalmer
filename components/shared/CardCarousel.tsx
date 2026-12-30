"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CardCarouselProps {
  children: ReactNode;
  /** Accessible name for the carousel region. */
  label: string;
  /** Milliseconds between automatic slides; 0 turns autoplay off. */
  autoplayMs?: number;
  /** Width classes for each slide; the default suits small cards. */
  itemClassName?: string;
}

/**
 * Infinite scroll-snap carousel: always slides forward and wraps seamlessly from the last card
 * back to the first. Swipe on touch, arrows + dots on desktop, autoplay
 * that pauses on hover/focus/touch and is off for reduced-motion users.
 *
 * The cards are rendered three times (clone | real | clone) and the viewport is silently moved
 * back into the middle copy whenever scrolling settles, so the loop never shows an edge.
 */
export function CardCarousel({ children, label, autoplayMs = 4500, itemClassName = "w-[78%] sm:w-[calc((100%-2.5rem)/2.5)] lg:w-[calc((100%-3.75rem)/3.5)] xl:w-[calc((100%-5rem)/4.5)]" }: CardCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);
  const idleRef = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);
  const count = items.length;

  // Width of one full set of cards (card-to-its-copy distance, gaps included).
  const setWidth = useCallback(() => {
    const el = trackRef.current;
    const a = el?.children[0] as HTMLElement | undefined;
    const b = el?.children[count] as HTMLElement | undefined;
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  }, [count]);

  const update = useCallback(() => {
    const el = trackRef.current;
    const w = setWidth();
    if (!el || !w) return;
    setActive(Math.round((((el.scrollLeft % w) + w) % w) / (w / count)) % count);
  }, [setWidth, count]);

  // Move instantly by whole sets (visually identical) without fighting snap / smooth-scroll.
  const jump = useCallback((to: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.scrollSnapType = "none";
    el.style.scrollBehavior = "auto";
    el.scrollLeft = to;
    requestAnimationFrame(() => {
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    });
  }, []);

  const normalise = useCallback(() => {
    const el = trackRef.current;
    const w = setWidth();
    if (!el || !w) return;
    if (el.scrollLeft < w) jump(el.scrollLeft + w);
    else if (el.scrollLeft >= 2 * w) jump(el.scrollLeft - w);
  }, [setWidth, jump]);

  const onScroll = () => {
    update();
    window.clearTimeout(idleRef.current);
    idleRef.current = window.setTimeout(normalise, 120);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    jump(setWidth());
    update();
    const ro = new ResizeObserver(() => {
      normalise();
      update();
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(idleRef.current);
    };
  }, [update, normalise, jump, setWidth]);

  const step = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const card = first ? first.offsetWidth + gap : el.clientWidth;
    el.scrollBy({ left: dir * card * Math.max(1, Math.floor(el.clientWidth / card)), behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!autoplayMs || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) step(1);
    }, autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplayMs, step]);

  // Jump to card i inside the middle set; normalise() keeps the loop seamless afterwards.
  const goTo = (i: number) => {
    const el = trackRef.current;
    const w = setWidth();
    if (!el || !w) return;
    el.scrollTo({ left: w + i * (w / count), behavior: "smooth" });
  };

  const pause = () => (pausedRef.current = true);
  const resume = () => (pausedRef.current = false);

  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-primary/20 bg-background text-primary shadow-lg transition hover:bg-primary hover:text-primary-foreground md:flex";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={() => window.setTimeout(resume, 4000)}
    >
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="-mx-1 -my-3 flex snap-x snap-mandatory gap-3 sm:gap-5 overflow-x-auto scroll-smooth px-1 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[0, 1, 2].flatMap((copy) =>
          items.map((item, i) => {
            const clone = copy !== 1;
            return (
              <li
                key={`${copy}-${i}`}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={clone || undefined}
                inert={clone}
                className={`shrink-0 snap-start ${itemClassName}`}
              >
                {item}
              </li>
            );
          }),
        )}
      </ul>

      <button type="button" aria-label="Previous" onClick={() => step(-1)} className={`${arrow} left-2 xl:-left-5`}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label="Next" onClick={() => step(1)} className={`${arrow} right-2 xl:-right-5`}>
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="mt-6 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? "w-7 bg-primary" : "w-2 bg-primary/30 hover:bg-primary/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
