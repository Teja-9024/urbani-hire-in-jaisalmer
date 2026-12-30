import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { primaryNav } from "@/lib/nav";
import { mainSite } from "@/lib/main-site";
import { siteConfig } from "@/data/site";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${siteConfig.geo.lat},${siteConfig.geo.lng}`;

const bottomLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: mainSite("/about") },
  { label: "Pricing", href: mainSite("/pricing") },
  { label: "FAQ", href: mainSite("/faq") },
  { label: "Blog", href: mainSite("/blog") },
  { label: "Contact", href: mainSite("/contact") },
];

// Service pages from the navbar (everything except the company links above).
const serviceLinks = primaryNav.filter((item) => !bottomLinks.some((l) => l.href === item.href));

const navChildren = (href: string) => primaryNav.find((item) => item.href === href)?.children ?? [];

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram.url, icon: Instagram },
  { label: "Facebook", href: siteConfig.social.facebook.url, icon: Facebook },
  { label: "WhatsApp", href: `https://wa.me/${siteConfig.whatsappNumber}`, icon: WhatsAppIcon },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#363636] text-white">
      <div className="container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <div>
          <FooterHeading>About Us</FooterHeading>
          <Link href="/" className="mt-5 inline-block" aria-label={`${siteConfig.name} home`}>
            <Image
              src="/images/logo.png"
              alt={siteConfig.name}
              width={209}
              height={85}
              className="h-12 w-auto brightness-0 invert"
            />
          </Link>
          <p className="mt-3 text-[15px] leading-8">{siteConfig.description}</p>
          <span className="mt-4 inline-block rounded-full border border-accent/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            Serving since {siteConfig.foundingYear}
          </span>
        </div>

        <FooterColumn title="Our Services" items={serviceLinks} />
        <FooterColumn title="Force Urbania" items={navChildren(mainSite("/urbania-hire"))} />
        <FooterColumn title="Bus Services" items={navChildren(mainSite("/bus-services"))} />

        <div>
          <FooterHeading>Contact Info</FooterHeading>
          <ul className="mt-5 space-y-3 text-[15px] leading-7">
            <li>
              <strong>Address:</strong>{" "}
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {siteConfig.addressDisplay}
              </a>
            </li>
            <li>
              <strong>For Booking (24×7):</strong>
              <br />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-accent">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${siteConfig.email}`} className="hover:text-accent">
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <ul className="mt-5 flex gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 text-white/80 transition hover:border-accent hover:text-accent"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container">
        <nav aria-label="Rajasthan tours" className="border-t border-white/30 py-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Rajasthan Tours</p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] text-white/85">
            {navChildren(mainSite("/rajasthan-tours")).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer" className="border-y border-white/70 py-5">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base">
            {bottomLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container flex flex-col items-center justify-center gap-1 py-6 text-center text-sm sm:flex-row sm:gap-3">
        <p>
          Copyright © {new Date().getFullYear()} <span className="text-accent">{siteConfig.legalName}</span> All Right
          Reserved.
        </p>
        <span className="hidden h-4 w-px bg-white sm:block" aria-hidden="true" />
        <p>
          Main Website:{" "}
          <a
            href="https://www.ckptours.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            CKP Tours
          </a>
        </p>
        <span className="hidden h-4 w-px bg-white sm:block" aria-hidden="true" />
        <p>
          Created By:{" "}
          <a
            href="https://www.instagram.com/teja__jakhar"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="text-accent hover:underline"
          >
            Teja
          </a>
        </p>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="border-b-2 border-accent/70 pb-2 font-display text-lg font-semibold uppercase tracking-wide text-white">
      {children}
    </h3>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      <ul className="mt-5 space-y-3 text-sm uppercase leading-snug">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="hover:text-accent">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
