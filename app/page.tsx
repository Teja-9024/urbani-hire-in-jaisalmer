import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { FriezeMarquee } from "@/components/home/FriezeMarquee";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FleetSection } from "@/components/home/FleetSection";
import { CoverageMapSection } from "@/components/home/CoverageMapSection";
import { TourPackagesGrid } from "@/components/home/TourPackagesGrid";
import { JourneyGallery } from "@/components/home/JourneyGallery";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { CTASection } from "@/components/shared/CTASection";
import { globalFaqs } from "@/data/faqs";

export const metadata: Metadata = createMetadata({
  title: "Urbania Hire in Jaisalmer | Sam Dunes & Outstation Trips",
  description:
    "Force Urbania on rent in Jaisalmer with driver: fort sightseeing, Sam dunes, station and airport pickup, and trips to Jodhpur or Bikaner.",
  path: "/",
  keywords: [
    "urbania hire in jaisalmer",
    "urbania on rent in jaisalmer",
    "force urbania rental jaisalmer",
    "urbania for sam sand dunes",
    "jaisalmer station pickup urbania",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FriezeMarquee />
      <FleetSection />
      <CoverageMapSection />
      <TourPackagesGrid />
      <JourneyGallery />
      <WhyChooseUs />
      <ServicesGrid />
      <Testimonials />
      <FAQAccordion faqs={globalFaqs} />
      <CTASection />
    </>
  );
}
