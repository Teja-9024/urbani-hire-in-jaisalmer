import { HeadingDivider } from "@/components/shared/HeadingDivider";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/site";
import { TestimonialsCarousel } from "./TestimonialsCarousel";
import { GradientText } from "@/components/shared/GradientText";

export function Testimonials() {
  return (
    <section className="section bg-muted/40">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            What Our <GradientText>Customers Say</GradientText>
          </h2>
          <HeadingDivider />
          <p className="max-w-[820px] text-pretty md:text-balance text-sm leading-6 text-[#334155] md:text-base md:leading-7">Real reviews from our customers on Google.</p>
        </div>
        <div className="mt-7">
          <TestimonialsCarousel items={testimonials} reviewUrl={siteConfig.googleReviewUrl} />
        </div>
      </div>
    </section>
  );
}
