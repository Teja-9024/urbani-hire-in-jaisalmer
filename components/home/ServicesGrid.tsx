import { HeadingDivider } from "@/components/shared/HeadingDivider";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { GradientText } from "@/components/shared/GradientText";

export function ServicesGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            Occasions We <GradientText>Drive For</GradientText>
          </h2>
          <HeadingDivider />
          <p className="max-w-[820px] text-pretty md:text-balance text-sm leading-6 text-[#334155] md:text-base md:leading-7">
            Desert weddings, company outings, arrivals, long transfers and family holidays.
          </p>
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
