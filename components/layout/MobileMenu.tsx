"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/lib/nav";
import { CallButton } from "@/components/shared/CallButton";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  // Full-screen menu: lock page scroll behind it and allow Escape to close.
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setExpanded(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11 hover:bg-transparent"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <span className="relative block h-5 w-6" aria-hidden="true">
          <span
            className={cn(
              "absolute left-0 h-[2.5px] rounded-full bg-current transition-all duration-300",
              open ? "top-[9px] w-6 rotate-45" : "top-0 w-6",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-[9px] h-[2.5px] rounded-full bg-current transition-all duration-300",
              open ? "w-0 opacity-0" : "w-4",
            )}
          />
          <span
            className={cn(
              "absolute left-0 h-[2.5px] rounded-full bg-current transition-all duration-300",
              open ? "top-[9px] w-6 -rotate-45" : "top-[18px] w-5",
            )}
          />
        </span>
      </Button>

      {open &&
        createPortal(
        <div className="fixed inset-x-0 bottom-0 top-[calc(var(--header-h,65px)+1px)] z-40 overflow-y-auto bg-background">
          <nav className="container flex min-h-full flex-col py-4 pb-6" aria-label="Mobile">
            {primaryNav.map((item) => {
              const isExpanded = expanded === item.label;
              const rowClass =
                "flex w-full items-center justify-between rounded-md px-3 py-3 text-sm font-bold uppercase tracking-wide text-secondary hover:bg-muted";

              if (!item.children) {
                return (
                  <Link key={item.href} href={item.href} className={rowClass} onClick={close}>
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.href}>
                  <button
                    type="button"
                    className={cn(rowClass, isExpanded && "text-primary")}
                    aria-expanded={isExpanded}
                    onClick={() => setExpanded(isExpanded ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <ul className="mb-2 ml-3 border-l-2 border-primary/30 pl-2">
                      {(
                        item.columns?.flatMap((column) => column.links.map((link, i) => ({ ...link, title: i === 0 ? column.title : null }))) ??
                        item.children.map((link) => ({ ...link, title: null }))
                      ).map((child) => (
                        <li key={child.href}>
                          {child.title && (
                            <p className="px-3 pt-2 text-[10px] font-bold uppercase tracking-widest text-primary">{child.title}</p>
                          )}
                          <Link
                            href={child.href}
                            className="flex items-center justify-between rounded-md px-3 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-secondary/80 hover:bg-muted hover:text-primary"
                            onClick={close}
                          >
                            {child.label}
                            <ChevronRight className="h-4 w-4 shrink-0 text-primary/60" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <CallButton className="w-full" />
              <WhatsAppButton className="w-full" />
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </div>
  );
}
