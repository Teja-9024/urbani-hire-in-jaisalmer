import { getImageProps } from "next/image";
import { Clock, ShieldCheck, Tag } from "lucide-react";
import { CallButton } from "@/components/shared/CallButton";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { HeroSlider, type HeroSlide } from "./HeroSlider";

const trustBadges = [
  { label: "Verified Drivers", icon: ShieldCheck },
  { label: "Transparent Pricing", icon: Tag },
  { label: "24×7 Support", icon: Clock },
];

// Shared look for the two hero CTAs: pill shape, soft shadow and a lift on hover.
const ctaClass =
  "rounded-full px-7 font-semibold shadow-lg shadow-black/30 ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:shadow-xl";

const HERO_ALT = "Force Urbania in Jaisalmer for group travel";

// To add a slide, drop `desktop4.png` and `mobile4.png` in /public/images/hero and add "4" here.
const HERO_SLIDE_IDS = ["1", "3", "4"];

// Content hash of /public/images/hero, computed in next.config.ts. Replacing an image
// changes it automatically, so stale cached copies are never served.
const HERO_IMAGE_VERSION = process.env.NEXT_PUBLIC_HERO_IMAGE_VERSION;

export function Hero() {
  // Art direction: a wide photo for desktop and a tall crop for phones, served
  // through a <picture> per slide so only the matching file is downloaded.
  const common = { alt: HERO_ALT, fill: true, sizes: "100vw", quality: 80 } as const;
  const slides: HeroSlide[] = HERO_SLIDE_IDS.map((id, i) => {
    const desktop = getImageProps({ ...common, src: `/images/hero/desktop${id}.png?v=${HERO_IMAGE_VERSION}` });
    const mobile = getImageProps({ ...common, src: `/images/hero/mobile${id}.png?v=${HERO_IMAGE_VERSION}`, priority: i === 0 });
    return {
      desktopSrcSet: desktop.props.srcSet ?? "",
      mobileSrcSet: mobile.props.srcSet ?? "",
      mobileSrc: mobile.props.src,
      alt: HERO_ALT,
    };
  });

  return (
    <section className="relative isolate flex h-[78svh] min-h-[600px] max-h-[760px] flex-col justify-between overflow-hidden border-b bg-secondary text-white md:h-[clamp(560px,52vw,860px)] md:max-h-none">
      <HeroSlider slides={slides} />

      {/* Darkens only the sky (behind the headline) and the ground (behind the buttons)
          so the van and travellers in the middle of the photo stay fully visible. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.4)_28%,rgba(0,0,0,0)_48%,rgba(0,0,0,0)_72%,rgba(0,0,0,0.6)_100%)]"
      />

      <div className="container pt-8 text-center md:pt-12">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide shadow-sm backdrop-blur-sm">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          CKP Tour &amp; Travels
        </p>
        <h1 className="mt-3 font-serif text-[2rem] font-bold leading-[1.1] [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
          <span className="block text-gold sm:text-5xl lg:text-6xl">Urbania Hire in Jaisalmer</span>
          <span className="mt-3 block font-display text-lg font-semibold leading-snug tracking-tight sm:text-xl lg:text-2xl">
            Force Urbania for Forts &amp; Dunes
          </span>
        </h1>
        <p className="mt-2 font-serif text-lg italic font-semibold text-pretty md:text-balance text-gold [text-shadow:0_2px_10px_rgba(0,0,0,0.7)] sm:text-2xl">
          Golden City days and desert evenings
        </p>
        <p className="mx-auto mt-3 hidden max-w-2xl text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.7)] xl:block">
          Get picked up at your hotel, the station or the airport and travel as one group, with a driver for the whole trip.
        </p>
      </div>

      <div className="container pb-7 text-center md:pb-10">
        <div className="flex flex-wrap justify-center gap-3">
          <CallButton
            size="lg"
            variant="default"
            className={`${ctaClass} bg-gradient-to-r from-[#FFD98A] to-[#F59E0B] text-secondary hover:from-[#FFE2A3] hover:to-[#FBAF2C]`}
          />
          <WhatsAppButton
            size="lg"
            label="WhatsApp"
            className={`${ctaClass} bg-gradient-to-r from-[#2EE07A] to-[#12A150] hover:from-[#3BEB86] hover:to-[#16B85B]`}
          />
        </div>
        <ul className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold">
          {trustBadges.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
