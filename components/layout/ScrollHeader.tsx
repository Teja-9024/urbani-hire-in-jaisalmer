"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sticky header shell. Starts tall (big logo) and eases down to a compact bar once the page is
 * scrolled. Children size themselves with the `group-data-[scrolled=true]/header:` variants.
 * Also publishes its live height as --header-h so the mobile menu can sit right below it.
 */
export function ScrollHeader({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const set = () => document.documentElement.style.setProperty("--header-h", `${node.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={ref}
      data-scrolled={scrolled}
      className="group/header sticky top-0 z-50 border-b bg-background/95 shadow-[0_4px_16px_-6px_rgba(0,0,0,0.18)] backdrop-blur transition-shadow duration-300 supports-[backdrop-filter]:bg-background/90 data-[scrolled=true]:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]"
    >
      {children}
    </header>
  );
}
