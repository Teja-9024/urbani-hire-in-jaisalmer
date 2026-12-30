import { HeadingDivider } from "@/components/shared/HeadingDivider";
import Image from "next/image";
import { GradientText } from "@/components/shared/GradientText";
import { CoverageStops } from "@/components/home/CoverageStops";

export function CoverageMapSection() {
  return (
    <section className="section bg-muted/40">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            Road Trips Out of <GradientText>Jaisalmer</GradientText>
          </h2>
          <HeadingDivider />
          <p className="max-w-[820px] text-pretty md:text-balance text-sm leading-6 text-[#334155] md:text-base md:leading-7">
            Carry on from the desert to Bikaner, Jodhpur, Udaipur or Jaipur in the same vehicle. Share your route for a quote.
          </p>
        </div>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
          <Image
            src="/images/maprajcity.png"
            alt="Map of Rajasthan showing Urbania trips across Jaisalmer, Bikaner, Jodhpur, Jaipur and Udaipur"
            width={612}
            height={408}
            className="mx-auto h-auto w-full"
          />
          <CoverageStops />
        </div>
      </div>
    </section>
  );
}
