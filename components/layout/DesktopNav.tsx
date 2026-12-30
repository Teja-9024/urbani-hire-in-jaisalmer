"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { primaryNav } from "@/lib/nav";

const linkClass =
  "relative flex h-full items-center gap-1 whitespace-nowrap py-2 text-[12px] font-bold uppercase tracking-wide xl:text-[13px] transition-colors hover:text-primary focus-visible:text-primary";

// Gold-to-orange bar under the link: shown for the current page and on hover / open dropdown.
const bar =
  "pointer-events-none absolute inset-x-0 bottom-3 h-[3px] origin-left rounded-full bg-gradient-to-r from-[#d9770a] to-[#f2c46d] transition-transform duration-200";

export function DesktopNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const dropdowns = primaryNav.filter((i) => i.children);

  return (
    <nav className="hidden items-stretch gap-4 self-stretch lg:flex xl:gap-7" aria-label="Primary">
      {primaryNav.map((item) => {
        const active = isActive(item.href);
        const color = active ? "text-primary" : "text-secondary";
        const barState = active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100";

        if (!item.children) {
          return (
            <div key={item.href} className="group relative flex items-stretch">
              <Link href={item.href} className={`${linkClass} ${color}`} aria-current={active ? "page" : undefined}>
                {item.label}
                <span className={`${bar} ${barState}`} aria-hidden="true" />
              </Link>
            </div>
          );
        }

        const wide = item.children.length > 7;
        const alignRight = dropdowns.indexOf(item) >= dropdowns.length - 2;
        return (
          // A column menu is centred under the whole header, so it needs a static wrapper.
          <div key={item.href} className={`group flex items-stretch ${item.columns ? "" : "relative"}`}>
            <Link href={item.href} className={`relative ${linkClass} ${color}`} aria-current={active ? "page" : undefined}>
              {item.label}
              <ChevronDown
                className="h-4 w-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180"
                aria-hidden="true"
              />
              <span className={`${bar} ${barState}`} aria-hidden="true" />
            </Link>

            <div
              className={`invisible absolute top-full z-50 -translate-y-1 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
                item.columns
                  ? "left-1/2 w-[min(68rem,calc(100vw-2rem))] -translate-x-1/2"
                  : `${alignRight ? "right-0" : "left-0"} ${wide ? "w-[34rem]" : "w-72"}`
              }`}
            >
              <div className="overflow-hidden rounded-b-xl border border-t-[3px] border-t-primary bg-card shadow-xl">
                {item.menuTitle && (
                  <p className="bg-muted/70 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {item.menuTitle}
                  </p>
                )}
                {item.columns ? (
                  <div className="grid max-h-[calc(100vh-10rem)] grid-cols-5 gap-4 overflow-y-auto p-5">
                    {item.columns.map((column) => (
                      <div key={column.title}>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-primary">{column.title}</p>
                        <ul>
                          {column.links.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} className="flex items-center justify-between gap-2 py-2 text-[13px] font-semibold text-secondary transition-colors hover:text-primary">
                                {child.label}
                                <ChevronRight className="h-4 w-4 shrink-0 text-primary/50" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                <ul className={`p-2 ${wide ? "grid grid-cols-2 gap-x-1" : ""}`}>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="flex items-center justify-between rounded-md px-3 py-2.5 text-[13px] font-semibold text-secondary transition-colors hover:bg-muted hover:text-primary"
                      >
                        {child.label}
                        <ChevronRight className="h-4 w-4 text-primary/50" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
