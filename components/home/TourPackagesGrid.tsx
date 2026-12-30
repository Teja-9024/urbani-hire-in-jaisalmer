import { HeadingDivider } from "@/components/shared/HeadingDivider";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tours } from "@/data/tours";
import { mainSite } from "@/lib/main-site";
import { CardCarousel } from "@/components/shared/CardCarousel";
import { TourCard } from "@/components/shared/TourCard";
import { GradientText } from "@/components/shared/GradientText";

// The first few tours carry the "Popular" badge.
const POPULAR_SLUGS = new Set(["jaipur-tour", "udaipur-tour", "jodhpur-tour", "jaisalmer-tour"]);

export function TourPackagesGrid() {
  return (
    <section id="tour-packages" className="section scroll-mt-20 overflow-x-clip">
      <div className="container">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            Where to Go <GradientText>Next</GradientText>
          </h2>
          <HeadingDivider />
          <p className="max-w-[820px] text-pretty md:text-balance text-sm leading-6 text-[#334155] md:text-base md:leading-7">
            Each card opens a tour plan on our main website.
          </p>
        </div>
        <div className="mt-7">
          <CardCarousel label="Rajasthan tour packages">
            {tours.map((tour) => (
              <TourCard
                key={tour.slug}
                href={mainSite(`/rajasthan-tours/${tour.slug}`)}
                image={tour.image}
                heading={tour.name}
                eyebrow={tour.duration}
                description={tour.description}
                popular={POPULAR_SLUGS.has(tour.slug)}
              />
            ))}
          </CardCarousel>
        </div>
        <div className="mt-7 text-center">
          <Link
            href={mainSite("/rajasthan-tours")}
            className="group inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View all tour packages
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
