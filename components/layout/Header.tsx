import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { defaultWhatsAppLink, telHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { MobileMenu } from "./MobileMenu";
import { DesktopNav } from "./DesktopNav";
import { ScrollHeader } from "./ScrollHeader";
import { siteConfig } from "@/data/site";

function TopBar() {
  const linkClass = "flex items-center gap-2 transition-colors hover:text-gold";
  return (
    <div className="hidden bg-gradient-to-r from-[#E8590C] via-[#7a3416] to-[#1c1917] text-[13px] font-semibold text-white md:block">
      <div className="container flex h-9 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={defaultWhatsAppLink()} className={linkClass} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a href={telHref()} className={linkClass}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a href={`mailto:${siteConfig.email}`} className={linkClass}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.social.instagram.url}
            aria-label={`Instagram @${siteConfig.social.instagram.username}`}
            className="transition-colors hover:text-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.social.facebook.url}
            aria-label={siteConfig.social.facebook.name}
            className="transition-colors hover:text-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${siteConfig.name} home`}>
      <Image src="/images/logo.png" alt={siteConfig.name} width={209} height={85} priority className="h-14 w-auto transition-[height] duration-300 ease-out group-data-[scrolled=true]/header:h-12" />
    </Link>
  );
}

export function Header() {
  return (
    <>
      <TopBar />
      <ScrollHeader>
        <div className="container flex h-16 items-center justify-between gap-4">
          <Logo />

          <DesktopNav />

          <MobileMenu />
        </div>
      </ScrollHeader>
    </>
  );
}
